window.DPC_CARDS = window.DPC_CARDS || [];
window.DPC_CARDS.push({
  id: "deepseek-r1",
  order: 4,
  method: "GRPO at scale",
  paper: "DeepSeek-R1",
  cite: "DeepSeek-AI, 2025",
  arxiv: "2501.12948",
  tier: "V",
  tierLabel: "RL with verifiable rewards (R1-Zero stage)",
  stage: "Reward-driven policy/control optimization",
  summary: "DeepSeek-R1-Zero applies GRPO directly to the DeepSeek-V3 base model with no supervised fine-tuning, using rule-based rewards for answer accuracy and output format. This card covers that stage; the released DeepSeek-R1 adds supervised and preference-reward stages.",
  before: {
    headline: "Pure RL makes models reason",
    claims: [
      { quote: "Here we show that the reasoning abilities of LLMs can be incentivized through pure reinforcement learning (RL), obviating the need for human-labeled reasoning trajectories.", where: "Abstract", page: 1 },
      { quote: "the trained model achieves superior performance on verifiable tasks such as mathematics, coding competitions, and STEM fields, surpassing its counterparts trained via conventional supervised learning on human demonstrations", where: "Abstract", page: 1 },
      { quote: "Although we do not explicitly teach the model how to reason, it successfully learns improved reasoning strategies through reinforcement learning.", where: "Section 1, introduction", page: 2 },
      { quote: "With the advent of pure RL methods like DeepSeek-R1, the future holds immense potential for solving any task that can be effectively evaluated by a verifier, regardless of its complexity for humans.", where: "Section 6, conclusion", page: 11 }
    ],
    reported: "The expanded arXiv version gives most of the recipe: hyperparameters in Section 2.1, reward rules and data composition in the supplement, training cost in a table, and negative results in a closing discussion. The decision-process facts are spread across the main text and about eight supplementary sections. Verifier error rates, policy entropy, and base-model pass@k are not reported."
  },
  after: {
    fields: [
      { field: "Claim tier", short: "Verifiable-reward RL for R1-Zero; R1 is a mixed pipeline", entry: "RL with verifiable rewards for R1-Zero: GRPO on a base model with rule-based rewards and no supervised fine-tuning. The released R1 mixes supervised fine-tuning, rule-reward RL and reward-model RL, and needs a card per stage.", status: "reported", source: "Section 2; Section 3; Figure 2", consequence: "Supports a verifier-reward claim for R1-Zero. Results for the full R1 cannot be attributed to rule-reward RL alone." },
      { field: "Policy and evaluation scope", short: "V3 base; AIME 2024 pass@1 from 15.6% to 77.9%", entry: "Policy is DeepSeek-V3-Base. Pass@1 is the mean over k samples at temperature 0.6 and top-p 0.95, with k = 64 for AIME. AIME 2024 pass@1 rises from 15.6% to 77.9%. AIME was also the primary validation set. Fresh sets (AIME 2025, AMC 12 2024) are reported for R1.", status: "reported", source: "Section 2.3; Supplementary D.1, E.2 (Table 13) and G.1", consequence: "The headline benchmark also guided development, so it is weaker evidence than the fresh-set results." },
      { field: "State or belief", short: "Prompt plus generated text; single turn, no tools", entry: "Prompt template plus generated prefix, single turn. The paper states that DeepSeek-R1 cannot leverage tools.", status: "reported", source: "Table 1; Section 6", consequence: "The completion-level view holds. No agentic or tool-control claim follows." },
      { field: "Action granularity and horizon", short: "Whole response, one reward at the end", entry: "A whole response with a terminal reward. Maximum length 32,768 tokens, raised to 65,536 after step 8.2k. No step-level credit.", status: "reported", source: "Section 2.1", consequence: "No claim about credit inside the reasoning trace. Length growth after step 8.2k is entangled with the cap change." },
      { field: "Reward and cost", short: "Rule-based: answer correct, plus required format", entry: "1 if the answer matches the reference (math), passes test cases (code) or matches the option (STEM), else 0, plus a format reward for the thinking tags, combined with the same weight. Proofs are excluded as hard to verify. R1's final stage adds a helpfulness reward model built from pairs judged by DeepSeek-V3.", status: "reported", source: "Section 2.2; Supplementary B.3.1; Section 3.1", consequence: "A checkable rule supports a verifier-reward reading for R1-Zero. The later-stage judge shares lineage with the policy, a caveat for the full R1." },
      { field: "Verifier error rates", short: "Not reported: how often the checking rules are wrong", entry: "Not reported: false-positive and false-negative rates of the answer-matching, test-case and option-matching rules, test-case coverage, and any estimate of verifier uncertainty.", status: "missing", source: "Not in the paper", consequence: "Caps the claim: gains are bounded by rule validity that is described but not measured, and nothing is shown about a shifted verifier." },
      { field: "Data provenance and reference policy", short: "Five prompt sets; weak KL to a moving reference", entry: "RL prompts: Math 26K, Code 17K, STEM 22K, Logic 15K, General 66K. Math prompts come only from pre-2023 competitions, with n-gram filtering against evaluation sets. KL coefficient 0.001; the reference model is replaced with the latest policy every 400 steps. For R1 the clip ratio is 10.", status: "reported", source: "Table 4; Supplementary D.1; Section 2.1; Section 3.2.1", consequence: "A moving reference, a small KL coefficient and a clip of 10 constrain drift from the base model only loosely." },
      { field: "Prompt/task support", short: "Tasks with checkable answers: math, code, STEM, logic", entry: "Five prompt categories with counts. STEM is multiple choice: 46.5% chemistry, 30.7% biology, 15.5% physics. Prompt sources by name and the difficulty distribution are not given.", status: "reported", source: "Table 4; Supplementary B.3.1; Section 6", consequence: "Coverage is verifiable-answer tasks. The paper says large-scale RL was not applied extensively to software engineering tasks." },
      { field: "Response/trajectory support", short: "Base model had already seen reasoning-style data", entry: "Starting AIME 2024 pass@1 is 15.6%. The paper says DeepSeek-V3-Base was exposed to a significant volume of reasoning-trace data, which lets it generate plausible solution candidates that RL can then identify and optimize.", status: "reported", source: "Section 2.3; Supplementary A.1", consequence: "By the authors' own account RL selects among candidates the base model can already produce; how many it can reach is unquantified." },
      { field: "Base-policy pass@k reachability", short: "Not measured here; evidence elsewhere is contested", entry: "Not in the paper. Yue et al. could not run pass@k on R1-Zero; on GRPO-trained Qwen2.5 (7B to 32B) and LLaMA-3.1-8B, base models overtake the RL models at large k on six math benchmarks. ProRL, training a 1.5B model for over 2,000 steps, reports pass@128 rising where the base was weak.", status: "filled", source: "Yue et al., arXiv:2504.13837, Sections 3.1 and 4.6; Liu et al. (ProRL), arXiv:2505.24864, Section 4.1", consequence: "Whether R1-Zero's gain is new capability or sharpening of reachable answers is open, and the wider evidence points both ways." },
      { field: "RLVR dynamics: length and behaviour", short: "Responses lengthen; reflective words rise 5- to 7-fold", entry: "Response length rises through training and the count of reflective words rises 5- to 7-fold. The paper warns that more training with the model-based preference reward may lead to reward hacking. No failure cases of the rule-based verifier are reported.", status: "reported", source: "Figure 1(b); Supplementary C.2 and B.5; Section 3.2.2", consequence: "Length and behaviour dynamics are visible, though length growth is not separated from the cap change." },
      { field: "RLVR dynamics: entropy", short: "No entropy curve; collapse seen in a reproduction", entry: "Not in the paper: policy entropy over training. Evidence from another paper, on another model: rerunning naive GRPO on Qwen2.5-32B, DAPO's authors observed policy entropy decreasing quickly as training progresses.", status: "filled", source: "DAPO, arXiv:2503.14476, Section 3.1 and Figure 2b", consequence: "Diversity dynamics of this run are unknown, so exploration claims are unsupported." },
      { field: "Value and uncertainty", short: "No critic; advantages come from group scores", entry: "No critic: advantages come from group rewards. A PPO comparison on a smaller model is included and found highly sensitive to the GAE lambda setting.", status: "reported", source: "Equation 3; Figure 4; Supplementary A.3", consequence: "No value object is learned, so no claim about calibrated risk or epistemic exploration follows." },
      { field: "Model interface", short: "Not applicable: no world model or planner", entry: "Not applicable. No transition, reward or cost model is used for planning in the RL stage.", status: "reported", source: "Section 2", consequence: "Model-based control claims are out of scope." },
      { field: "Adaptation surface", short: "Weights only; 10,400 steps, 101K GPU-hours", entry: "A persistent weight update over 10,400 steps (1.6 epochs), costing 101K H800 GPU-hours for R1-Zero. No deployment-time surface. No rollback or checkpoint-selection rule is stated.", status: "reported", source: "Section 2.1; Supplementary B.4.4 (Table 7)", consequence: "Rollback means restoring a checkpoint. The cost limits who can reproduce the claim." }
    ],
    bounded: "GRPO with rule-based accuracy and format rewards raised a base model's AIME 2024 pass@1 from 15.6% to 77.9%, training on checkable math, code, STEM and logic prompts with no supervised reasoning traces in the RL stage.",
    ceiling: "Verifier-reward improvement on covered, automatically checkable tasks, starting from a base model whose pre-training already contained reasoning-trace data.",
    blocked: [
      "Reasoning that emerged from RL alone (the base model had seen reasoning-trace data, and base pass@k is not reported)",
      "Any task that a verifier can evaluate (verifier error rates are unmeasured; software-engineering RL was not done at scale)",
      "Robustness to verifier shift",
      "Agentic or tool-using competence (the model cannot use tools)",
      "Generality across model sizes (a 7B dense and a 16B MoE base failed to yield meaningful improvements on AIME)"
    ]
  },
  recipe: [
    ["Base policy", "DeepSeek-V3-Base, no supervised fine-tuning before RL"],
    ["Group size", "16 outputs per question, 32 questions per step"],
    ["KL coefficient", "0.001, reference replaced every 400 steps"],
    ["Learning rate, temperature", "3e-6, rollout temperature 1"],
    ["Steps", "10,400 (1.6 epochs)"],
    ["Max length", "32,768 tokens, then 65,536 after step 8.2k"],
    ["Reward", "rule-based accuracy plus format, same weight"],
    ["Clip ratio (R1 stage 1)", "10"],
    ["Cost", "101K H800 GPU-hours for R1-Zero; 147K total"],
    ["Headline result", "AIME 2024 pass@1 15.6% to 77.9%"]
  ],
  notes: [
    "Numbers and section references follow arXiv version 2 of the paper, the expanded revision. Version 1 reported different R1-Zero figures and omitted most hyperparameters.",
    "The two filled rows cite studies of other models; they are not measurements of DeepSeek-R1-Zero. Yue et al. say pass@k evaluation of R1-Zero was impractical for them and test a different pure-RL frontier model instead.",
    "The paper states that some of R1's reasoning patterns primarily reflect engineered heuristics in its supervised data, a further reason to card R1-Zero and R1 separately."
  ],
  sources: [
    { label: "DeepSeek-R1 (DeepSeek-AI, 2025), arXiv:2501.12948", url: "https://arxiv.org/abs/2501.12948" },
    { label: "Yue et al., 2025, Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?, arXiv:2504.13837", url: "https://arxiv.org/abs/2504.13837" },
    { label: "Liu et al., 2025, ProRL, arXiv:2505.24864", url: "https://arxiv.org/abs/2505.24864" },
    { label: "DAPO (Yu et al., 2025), arXiv:2503.14476", url: "https://arxiv.org/abs/2503.14476" }
  ]
});
