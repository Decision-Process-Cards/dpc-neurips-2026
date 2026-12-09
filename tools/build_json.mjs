#!/usr/bin/env node
// Build assets/cards/cards.json from the worked-example data files (assets/cards/*.js).
// The JSON follows assets/dpc.schema.json. Usage: node tools/build_json.mjs
import { readdirSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dir = join(root, 'assets', 'cards');
const require = createRequire(import.meta.url);
globalThis.window = {};
for (const f of readdirSync(dir)) if (f.endsWith('.js')) require(join(dir, f));
const cards = window.DPC_CARDS.sort((a, b) => (a.order || 0) - (b.order || 0));

// Row label -> Appendix B item key. First match wins.
const RULES = [
  [/^claim tier/, 'claim_and_tier'],
  [/policy and evaluation/, 'policy_and_evaluation_scope'],
  [/state or belief/, 'state_or_belief'],
  [/^action/, 'action_granularity_and_horizon'],
  [/search|memory|evaluator used|weight update|inference/, 'search_or_memory_mechanism'],
  [/rlvr|entropy|length dynamics/, 'rlvr_dynamics'],
  [/data provenance|reference policy/, 'data_provenance_and_reference_policy'],
  [/prompt/, 'prompt_task_support'],
  [/response|trajectory|reachab|pass@|base-policy|support/, 'response_trajectory_support'],
  [/environment|side effect/, 'environment_and_side_effects'],
  [/model interface/, 'model_interface'],
  [/constraint/, 'constraint_semantics'],
  [/adaptation|rollback/, 'adaptation_surface'],
  [/reward|judge|verifier|checker|cost/, 'reward_preference_verifier_or_cost'],
  [/value|uncertainty/, 'value_and_uncertainty'],
];
const STATUS = { reported: 'reported', filled: 'reported_elsewhere', missing: 'not_reported' };
const unmapped = [];

function toCard(c) {
  const fields = {};
  for (const f of c.after?.fields || []) {
    const label = String(f.field || '');
    const rule = RULES.find(([re]) => re.test(label.toLowerCase()));
    if (!rule) unmapped.push(`${c.id}: ${label}`);
    const key = rule ? rule[1] : label.toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const part = { aspect: label, status: STATUS[f.status] || f.status, value: f.entry, evidence: f.source, consequence: f.consequence };
    (fields[key] ||= []).push(part);
  }
  for (const [key, parts] of Object.entries(fields)) {
    if (parts.length === 1) {
      const { aspect, ...rest } = parts[0];
      fields[key] = rest;
    } else {
      const all = new Set(parts.map((p) => p.status));
      fields[key] = { status: all.size === 1 ? [...all][0] : 'partial', parts };
    }
  }
  return {
    dpc_version: '0.1',
    id: c.id,
    paper: { title: c.paper, authors: c.cite, url: c.arxiv ? `https://arxiv.org/abs/${c.arxiv}` : undefined },
    card_author: 'Decision-Process Cards project (audit card; not written or endorsed by the paper authors)',
    method: c.method,
    claim_as_reported: (c.before?.claims || []).map((q) => ({ quote: q.quote, where: q.where, page: q.page })),
    claim: c.after?.bounded,
    tier: c.tier,
    tier_label: c.tierLabel,
    stage_type: c.stage,
    fields,
    claim_ceiling: c.after?.ceiling,
    overreads_blocked: c.after?.blocked || [],
    notes: c.notes || [],
    sources: c.sources || [],
  };
}

const out = {
  about: 'Worked Decision-Process Cards from https://decision-process-cards.github.io/dpc-neurips-2026/ in the machine-readable form described by assets/dpc.schema.json. These are audit cards written from the cited primary sources by the Decision-Process Cards project; the original papers\' authors have not reviewed or endorsed them. A field that is not_reported caps what the claim supports; it is not a criticism of the method.',
  schema: 'assets/dpc.schema.json',
  cards: cards.map(toCard),
};
writeFileSync(join(dir, 'cards.json'), JSON.stringify(out, null, 2) + '\n');
console.log(`wrote assets/cards/cards.json: ${out.cards.length} cards`);
for (const c of out.cards) console.log(' ', c.id, Object.entries(c.fields).map(([k, v]) => `${k}:${v.status}`).join(' '));
if (unmapped.length) console.log('UNMAPPED ROW LABELS:\n  ' + unmapped.join('\n  '));
