window.DPC_CARDS = window.DPC_CARDS || [];
window.DPC_CARDS.push({
  id: "reflexion",
  order: 7,
  method: "Verbal reinforcement",
  paper: "Reflexion",
  cite: "Shinn et al., 2023",
  arxiv: "2303.11366",
  tier: "S",
  tierLabel: "Search, memory or in-context adaptation (no reward-driven weight update)",
  stage: "Search, memory, or sequence modeling without reward-driven policy updates",
  summary: "After a failed trial, an LLM writes a short reflection on the trajectory and its evaluator score; the reflection is stored in a small memory buffer and added to the agent's context on the next attempt at the same task. No model weights change.",
  before: {
    headline: "Reflexion agents learn by verbal reinforcement",
    claims: [
      { quote: "We propose Reflexion, a novel framework to reinforce language agents not by updating weights, but instead through linguistic feedback.", where: "Abstract", page: 1 },
      { quote: "Reflexion achieves a 91% pass@1 accuracy on the HumanEval coding benchmark, surpassing the previous state-of-the-art GPT-4 that achieves 80%.", where: "Abstract", page: 1 },
      { quote: "We propose Reflexion, a new paradigm for 'verbal' reinforcement that parameterizes a policy as an agent's memory encoding paired with a choice of LLM parameters.", where: "Section 1, contributions", page: 2 },
      { quote: "We show that Reflexion achieves improvements over strong baselines across several tasks, and achieves state-of-the-art results on various code generation benchmarks.", where: "Section 1, contributions", page: 2 }
    ],
    reported: "The paper describes the mechanism clearly in prose and one algorithm box (Section 3, Algorithm 1): Actor, Evaluator, Self-Reflection model and a bounded memory. It states in the abstract that no weights are updated. It frames the method in RL vocabulary: the policy is defined as the model plus memory, and the method is called policy optimization. The in-loop evaluator, memory size, retry budget and evaluated instances are spread across Sections 3 and 4 and the appendix; cost per trial and a comparison at equal inference budget are not reported."
  },
  after: {
    fields: [
      { field: "Claim tier", short: "In-context adaptation through memory; no weight update", entry: "Search, memory or in-context adaptation without a reward-driven weight update. The paper's own framing is verbal reinforcement; it states that weights are not updated.", status: "reported", source: "Abstract; Section 1", consequence: "Results are read as inference-time adaptation, not as learned policy improvement in the weights." },
      { field: "Policy and evaluation scope", short: "Only memory changes; tested on the same tasks being retried", entry: "Algorithm 1 defines the policy parameters as the Actor model plus memory, and only memory changes. Evaluation is on the task instances being retried: 134 AlfWorld environments over 12 trials, 100 HotPotQA questions, and code benchmarks (HumanEval, MBPP, a 40-problem LeetcodeHardGym).", status: "reported", source: "Algorithm 1; Sections 1, 4.1 to 4.3", consequence: "Gains hold for retried instances; nothing is shown about memory transferring to new tasks." },
      { field: "State or belief", short: "Task prompt, current trajectory and stored reflections", entry: "Task prompt, the current trajectory (ReAct or chain-of-thought) as short-term memory, and up to a few stored reflections as long-term memory. No learned belief state.", status: "reported", source: "Section 3", consequence: "A context-conditioning view is appropriate; no belief-tracking claim follows." },
      { field: "Action granularity and horizon", short: "One reflection per failed trial; retries are capped", entry: "Within a trial: environment actions, a reasoning answer or a code implementation. Across trials: one reflection per failed trial. Retries continue until success or a cap (12 trials in AlfWorld; until 3 consecutive failures in HotPotQA). No discount convention.", status: "reported", source: "Sections 4.1, 4.2", consequence: "No temporal-credit or option claim; the unit of improvement is the retry." },
      { field: "Search operator or context-update rule", short: "A written reflection is appended to memory", entry: "After a failed trial the Self-Reflection model turns the trajectory and its scalar reward into a text summary, which is appended to memory and conditions the next trial.", status: "reported", source: "Section 3; Algorithm 1", consequence: "The update is a context write. The evaluator's score decides when to reflect and when to stop, so the loop is reward-driven; the weights are not." },
      { field: "Evaluator used inside the loop", short: "Differs by task; exact-match grading on HotPotQA", entry: "AlfWorld: a hand-written heuristic (same action and response for more than 3 cycles, or more than 30 actions) or an LLM classifier. HotPotQA: exact-match grading from the environment, a binary success signal. Programming: self-generated unit tests, with hidden tests for the final check.", status: "reported", source: "Sections 4.1 to 4.3", consequence: "On HotPotQA the in-loop signal is the reported metric itself, on the questions being retried. On code, pass@1 is checked against tests the loop did not see." },
      { field: "Memory contents and lifetime", short: "One to three reflections, kept per task", entry: "Natural-language reflections, bounded by a maximum number of stored experiences (usually 1-3; 3 for AlfWorld and HotPotQA, 1 for programming), kept as a sliding window across trials of one task. Whether memory is cleared between tasks is not stated explicitly.", status: "reported", source: "Sections 3, 4.1 to 4.3, 5", consequence: "Memory is short-lived and per task; persistence across users or sessions is not claimed." },
      { field: "Statement on weight updates", short: "Explicit: no weights are updated", entry: "Explicit: agents are reinforced “not by updating weights, but instead through linguistic feedback”, and the method “doesn't require finetuning the LLM”.", status: "reported", source: "Abstract; Section 1", consequence: "No reward-driven weight update occurred, so the result should not be read as weight-level policy learning." },
      { field: "Prompt/task support", short: "Small sets per benchmark; WebShop reported as a failure", entry: "AlfWorld (134 environments, six task types), HotPotQA (100 questions), HumanEval, MBPP and LeetcodeHardGym (40 problems). WebShop is reported as a limitation: the method did not improve on it.", status: "reported", source: "Section 4; Appendix B.1", consequence: "Coverage is small per benchmark, and tasks needing diverse exploration are outside the supported region by the paper's own account." },
      { field: "Response/trajectory support", short: "Gain depends on a strong base model", entry: "Few-shot trajectories and reflection examples seed the Actor. On HotPotQA, baseline agents retried at temperature 0.7 did not improve. With the weaker starchat-beta model there is no gain (0.26 vs 0.26 on HumanEval Python).", status: "reported", source: "Section 4.2; Table 4 (appendix)", consequence: "The gain depends on a strong base model." },
      { field: "Inference budget and non-adaptive baselines", short: "Later re-run: plain retries matched it at lower cost", entry: "The original reports no cost per trial and no equal-budget baseline. Kapoor et al. re-ran Reflexion with GPT-4 on HumanEval five times: 87.8% accuracy for $3.90, against 92.0% for $2.51 when simply retrying GPT-4 up to five times, and 93.2% for $2.45 when retrying with rising temperature.", status: "filled", source: "Kapoor et al., AI Agents That Matter (arXiv:2407.01502), Sections 2.2, 2.3; Table A1", consequence: "On HumanEval, extra inference calls explain the gain as well as reflection does. The other tasks were not re-tested." },
      { field: "Value and uncertainty", short: "No critic; false-positive rate of self-written tests reported", entry: "No critic or value model. The evaluator emits a scalar or binary score. For self-generated tests the paper reports false-positive rates: 16.3% on MBPP Python and 1.4% on HumanEval Python.", status: "reported", source: "Section 4.3; Table 2", consequence: "Evaluator error is measured for code and explains the MBPP result; no calibrated-uncertainty claim follows elsewhere." },
      { field: "Model interface", short: "Not applicable: no learned environment model", entry: "Not applicable. No transition, observation, reward or cost model is learned; there is no planning over a model.", status: "reported", source: "Section 3", consequence: "Model-based control claims are out of scope." },
      { field: "Adaptation surface", short: "Context and a small memory; nothing else changes", entry: "Context and a bounded episodic memory only. No weights, adapters, tool policy or reward model change. Rollback is deleting or truncating memory entries. A privacy boundary for stored reflections is not discussed.", status: "reported", source: "Section 3; Algorithm 1", consequence: "Adaptation is reversible by clearing memory; nothing is shown about safe persistent adaptation." }
    ],
    bounded: "Storing one to three written reflections in memory helped a strong LLM agent succeed when retrying the same AlfWorld, HotPotQA and coding tasks, with no weight update.",
    ceiling: "In-context, memory-based adaptation improves behaviour on retried task instances under the stated evaluators, model strength and memory bound.",
    blocked: [
      "Reward-driven policy learning in the model's weights",
      "Generalisation of what was learned to unseen tasks (memory is per task)",
      "HotPotQA gains as unaided accuracy (the loop receives exact-match feedback on the same questions)",
      "Improvement independent of base-model strength or of inference budget",
      "Exploration in tasks that need diverse search (WebShop)"
    ]
  },
  recipe: [
    ["Components", "Actor, Evaluator, Self-Reflection model, bounded memory"],
    ["Memory bound", "Usually 1-3 reflections; 3 for AlfWorld and HotPotQA, 1 for programming"],
    ["Weights updated", "None"],
    ["AlfWorld", "130 of 134 tasks completed over 12 trials"],
    ["HotPotQA", "100 questions; exact-match signal between trials; retry until 3 consecutive failures"],
    ["HumanEval Python pass@1", "91.0 vs 80.1 for GPT-4"],
    ["MBPP Python pass@1", "77.1 vs 80.1 for GPT-4 (a negative result)"],
    ["LeetcodeHard Python pass@1", "15.0 vs 7.5 for GPT-4, on 40 problems"],
    ["Self-test false positives", "16.3% on MBPP Python, 1.4% on HumanEval Python"],
    ["Weaker model", "starchat-beta: 0.26 vs 0.26, no gain"]
  ],
  notes: [
    "Five-object stage test from the DPC paper: a changing controller (the memory-conditioned Actor), a reward functional (the Evaluator's score) and an evaluation distribution are present. The data-generating distribution is not stated in on-policy or off-policy terms (object 3), and the update is a memory append, not policy improvement or value learning in the weights (object 4). Objects 3 and 4 fail, which places Reflexion on the search and memory track.",
    "The paper defines its policy as model plus memory and calls the method policy optimization (Section 5). On those terms the memory write is a policy change. The precise statement, used by the DPC paper's Section 4, is that there is no reward-driven weight update.",
    "The MBPP result is reported by the authors as worse than the baseline and is attributed to false positives in the self-generated tests.",
    "The Kapoor et al. re-evaluation measured 87.8% for Reflexion on HumanEval where the original reports 91%; it used its own runs and reports that Reflexion evaluated on a version of HumanEval without the problems lacking example tests.",
    "A missing field caps the claim. It is not a criticism of the method."
  ],
  sources: [
    { label: "Reflexion (Shinn et al., 2023)", url: "https://arxiv.org/abs/2303.11366" },
    { label: "Kapoor et al., AI Agents That Matter (2024)", url: "https://arxiv.org/abs/2407.01502" }
  ]
});
