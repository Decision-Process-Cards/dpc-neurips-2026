window.DPC_CARDS = window.DPC_CARDS || [];
window.DPC_CARDS.push({
  id: "deepseekmath",
  order: 3,
  method: "GRPO",
  paper: "DeepSeekMath",
  cite: "Shao et al., 2024",
  arxiv: "2402.03300",
  tier: "V",
  tierLabel: "RL with verifiable rewards (reward model trained on rule labels)",
  stage: "Reward-driven policy/control optimization",
  summary: "After supervised fine-tuning, a 7B math model is trained with Group Relative Policy Optimization: for each question it samples 64 solutions, scores them with a learned reward model, and uses the group's mean and standard deviation in place of a critic.",
  before: {
    headline: "GRPO improves mathematical reasoning",
    claims: [
      { quote: "we introduce Group Relative Policy Optimization (GRPO), a variant of Proximal Policy Optimization (PPO), that enhances mathematical reasoning abilities while concurrently optimizing the memory usage of PPO", where: "Abstract", page: 1 },
      { quote: "We introduce Group Relative Policy Optimization (GRPO), an efficient and effective reinforcement learning algorithm. GRPO foregoes the critic model, instead estimating the baseline from group scores, significantly reducing training resources compared to Proximal Policy Optimization (PPO).", where: "Section 1.1, contributions", page: 3 },
      { quote: "We demonstrate that GRPO significantly enhances the performance of our instruction-tuned model DeepSeekMath-Instruct, by solely using the instruction-tuning data. Furthermore, we observe enhancements in the out-of-domain performance during the reinforcement learning process.", where: "Section 1.1, contributions", page: 3 },
      { quote: "the resulting DeepSeekMath-Instruct and DeepSeekMath-RL demonstrate strong performance, obtaining an accuracy of over 50% on the competition-level MATH dataset for the first time within the open-source community", where: "Section 1.2, summary of evaluations", page: 4 }
    ],
    reported: "The paper gives the objective in equations, the hyperparameters in one paragraph of Section 4.2, and results in Table 5. The reward source is described in two places: a reward model in Section 4.2, and its rule-judgment training labels in Section 5.2.1. The authors' own limit on the claim, that RL raises Maj@K but not Pass@K, comes late, in Section 5.2.2. Clip range, training temperature, reward-model accuracy, and entropy and length curves are not given."
  },
  after: {
    fields: [
      { field: "Claim tier", short: "Reward-driven RL, between learned-reward and verifiable-reward RL", entry: "An RL stage after supervised fine-tuning, described as a variant of PPO. The reward is a learned model whose training labels come from rule-based answer judgment, so the stage sits between learned-reward optimization and RL with verifiable rewards.", status: "reported", source: "Abstract; Section 4.2; Section 5.2.1; Table 10", consequence: "Supports reward-model-driven improvement on math questions. It is not a pure programmatic-verifier claim, preference alignment or agentic control." },
      { field: "Policy and evaluation scope", short: "One 7B policy, four math benchmarks, top-1 accuracy", entry: "DeepSeekMath-Instruct 7B is updated to DeepSeekMath-RL 7B. Top-1 chain-of-thought accuracy: GSM8K 82.9 to 88.2, MATH 46.8 to 51.7, MGSM-zh 73.2 to 79.6, CMATH 84.6 to 88.8. Tool-integrated results are also given. One run; no variance is reported.", status: "reported", source: "Table 5; Section 4.2", consequence: "The gain is claimed for this policy on these benchmarks. Without variance, small differences between systems cannot be ranked." },
      { field: "State or belief", short: "Question plus the text generated so far", entry: "Question plus generated prefix. The RL data is chain-of-thought format only, with no tool calls, user turns or memory inside an episode.", status: "reported", source: "Equation 3; Section 4.2", consequence: "The completion-level view holds, so no claim about hidden state or interactive control follows." },
      { field: "Action granularity and horizon", short: "Token-level update, one score per solution or per step", entry: "Per-token probability ratios with one advantage per sampled solution (outcome supervision) or per reasoning step (process supervision, better in a 1.3B ablation). Reward arrives at the end of the output or step. No discount is stated, nor which variant trained the 7B model.", status: "reported", source: "Sections 4.1.2 and 4.1.3; Figure 5", consequence: "Step-level credit is claimed only for the process-supervised variant, and only as far as the process reward model is valid." },
      { field: "Reward and cost", short: "Learned reward model, trained on rule-checked answers", entry: "A reward model initialised from DeepSeekMath-Base 7B (learning rate 2e-5), with training labels from rule judgment of answer correctness. Rewards are normalised by the group's mean and standard deviation. There is no cost channel.", status: "reported", source: "Sections 4.1.2, 4.2 and 5.2.1; Table 10", consequence: "The reward is a learned proxy for answer correctness, one step removed from a checker." },
      { field: "Reward-model error rates", short: "Not reported: how often the reward model is wrong", entry: "Not reported: the reward model's accuracy, its false-positive and false-negative rates, its calibration, and the exact rule used to judge answers when building its training labels.", status: "missing", source: "Not in the paper", consequence: "Caps the claim: gains are bounded by a reward model whose error rate is unmeasured." },
      { field: "Data provenance and reference policy", short: "144K questions; KL to a reference that can move", entry: "About 144K chain-of-thought questions related to GSM8K and MATH, taken from the fine-tuning data. KL coefficient 0.04 against a reference model, usually the initial fine-tuned model. In the iterative variant the reference is reset to the current policy each iteration and the reward model is retrained with 10% replay.", status: "reported", source: "Sections 4.1.1, 4.1.4 and 4.2; Algorithm 1", consequence: "In the iterative variant the KL term limits drift per iteration, not total drift from the starting model." },
      { field: "Prompt/task support", short: "Math only; \"out-of-domain\" means other math benchmarks", entry: "In-domain is GSM8K and MATH chain-of-thought questions; every other benchmark is treated as out-of-domain, but all are mathematics. Difficulty or topic strata of the RL prompts are not given.", status: "reported", source: "Section 4.2", consequence: "No transfer beyond mathematics is supported." },
      { field: "Response/trajectory support", short: "RL raised Maj@K but not Pass@K", entry: "Pass@K and Maj@K for K from 1 to 64 at temperature 0.7, before and after RL, on GSM8K and MATH. RL raises Maj@K but not Pass@K. These curves are on test benchmarks, not the RL prompts.", status: "reported", source: "Figure 7; Section 5.2.2", consequence: "The authors' own reading: the gain comes from boosting correct responses already in the top K, not from new capability." },
      { field: "RLVR dynamics", short: "No entropy or length curves; collapse seen elsewhere", entry: "The paper shows accuracy curves only. Evidence from another paper, on another model: rerunning naive GRPO on Qwen2.5-32B with a rule-based reward, DAPO's authors observed that policy entropy decreases quickly as training progresses.", status: "filled", source: "DAPO, arXiv:2503.14476, Section 3.1 and Figure 2b", consequence: "Entropy collapse is a known risk of this objective that the original run neither shows nor rules out." },
      { field: "Value and uncertainty", short: "No critic; group mean is the baseline", entry: "No critic: the baseline is the group's mean reward. The paper names reward-model uncertainty as future work and says it sampled outputs with naive nucleus sampling.", status: "reported", source: "Section 1; Section 5.2.3", consequence: "No claim about calibrated risk or uncertainty-driven exploration follows." },
      { field: "Model interface", short: "Not applicable: no world model or planner", entry: "Not applicable. No transition model, simulator or planner is learned or used.", status: "reported", source: "Section 4.1", consequence: "Model-based control claims are out of scope." },
      { field: "Adaptation surface", short: "Policy weights, and the reward model when iterated", entry: "A persistent update of policy weights; in the iterative variant the reward model is updated too. No memory, tool or deployment-time surface. The number of RL steps and how the reported checkpoint was chosen are not stated.", status: "reported", source: "Section 4.1.4; Algorithm 1", consequence: "Rollback means restoring a policy checkpoint and, when iterated, the matching reward model." }
    ],
    bounded: "GRPO raised a 7B math model's top-1 accuracy on four math benchmarks, using a learned reward model trained on rule labels; the authors attribute the gain to making already-reachable correct answers more likely.",
    ceiling: "Reward-model-driven improvement in top-1 accuracy on covered math benchmarks, with Maj@K raised and Pass@K not improved.",
    blocked: [
      "New or broader reasoning capability (the paper attributes the gain to boosting responses already in the top K)",
      "Robustness when the reward model is wrong or shifted (its error rates are not reported)",
      "Transfer outside mathematics",
      "A measured memory saving over PPO (described, not benchmarked, in this paper)"
    ]
  },
  recipe: [
    ["Base policy", "DeepSeekMath-Instruct 7B"],
    ["Group size", "64 sampled outputs per question"],
    ["KL coefficient", "0.04"],
    ["Policy learning rate", "1e-6"],
    ["Batch size, max length", "1024, 1024 tokens"],
    ["RL data", "about 144K GSM8K- and MATH-related chain-of-thought questions"],
    ["Reward", "learned reward model, trained on rule-judgment labels"],
    ["Headline result", "MATH 46.8 to 51.7, GSM8K 82.9 to 88.2 (top-1)"],
    ["Not stated", "clip range, training temperature, reward-model accuracy"]
  ],
  notes: [
    "The reward here is a learned model, not a programmatic checker: DeepSeekMath's Table 10 lists the GRPO reward function as \"Model\", and Section 5.2.1 says the reward model's training data is based on rule judgment. The rule-based verifier version of GRPO is on the DeepSeek-R1 card.",
    "The RLVR dynamics row is filled from a different model, reward and codebase. It shows what the field should contain, not what happened in this run.",
    "The paper gives base-policy Pass@K on two test benchmarks (Figure 7), which is the support evidence the card asks for; it does not give Pass@K on the RL prompts themselves."
  ],
  sources: [
    { label: "DeepSeekMath (Shao et al., 2024), arXiv:2402.03300", url: "https://arxiv.org/abs/2402.03300" },
    { label: "DAPO (Yu et al., 2025), arXiv:2503.14476", url: "https://arxiv.org/abs/2503.14476" }
  ]
});
