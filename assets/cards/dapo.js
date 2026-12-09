window.DPC_CARDS = window.DPC_CARDS || [];
window.DPC_CARDS.push({
  id: "dapo",
  order: 5,
  method: "DAPO",
  paper: "DAPO",
  cite: "Yu et al., 2025",
  arxiv: "2503.14476",
  tier: "V",
  tierLabel: "RL with verifiable rewards",
  stage: "Reward-driven policy/control optimization",
  summary: "DAPO is a GRPO variant for long chain-of-thought math training. It removes the KL term, widens the upper clip bound, drops prompts the group gets all right or all wrong, normalises the loss over tokens, and adds a length penalty to the answer-match reward.",
  before: {
    headline: "DAPO reaches 50 on AIME 2024 with open RL",
    claims: [
      { quote: "We propose the Decoupled Clip and Dynamic sAmpling Policy Optimization (DAPO) algorithm, and fully open-source a state-of-the-art large-scale RL system that achieves 50 points on AIME 2024 using Qwen2.5-32B base model.", where: "Abstract", page: 1 },
      { quote: "A thorough analysis reveals that the naive GRPO baseline suffers from several key issues such as entropy collapse, reward noise, and training instability.", where: "Section 1, introduction", page: 2 },
      { quote: "we release an open-source state-of-the-art system for large-scale LLM RL, which achieves 50 points on AIME 2024 based on Qwen2.5-32B model, outperforming previous state-of-the-art results achieved by DeepSeek-R1-Zero-Qwen-32B", where: "Section 1, contributions", page: 2 },
      { quote: "the algorithm not only reinforces existing reasoning patterns that facilitate correct problem-solving but also gradually gives rise to entirely new modes of reasoning that were initially absent", where: "Section 4.4, case study", page: 10 }
    ],
    reported: "This paper reports more of its decision process than most: the full objective, every hyperparameter, an ablation table, and training curves for entropy, response length, reward and generation probability. What it leaves out is on the measurement side: the answer-equivalence check is never defined, the base model's pass@k is not given, and there is one benchmark with no variance across training runs."
  },
  after: {
    fields: [
      { field: "Claim tier", short: "Verifiable-reward RL on math", entry: "RL with verifiable rewards: a reward-driven weight update where final-answer accuracy on a checkable task is the outcome reward.", status: "reported", source: "Section 2.4", consequence: "Supports a verifier-reward claim on math. It is not preference alignment or agentic control." },
      { field: "Policy and evaluation scope", short: "One 32B policy, one benchmark: AIME 2024", entry: "Policy is Qwen2.5-32B base. Evaluated on AIME 2024 only, repeating the set 32 times and reporting the average (avg@32) at temperature 1.0 and top-p 0.7. No second benchmark and no variance across training runs. Section 4.3 mentions a validation set without defining it.", status: "reported", source: "Section 4.1; Table 1; Section 4.3", consequence: "The claim is one number on one small benchmark. The statement that the method transfers readily to other tasks has no supporting evaluation." },
      { field: "State or belief", short: "Question plus the text generated so far", entry: "Question plus generated prefix. No tools, memory or external state.", status: "reported", source: "Equations 8 and 9", consequence: "The completion-level view holds." },
      { field: "Action granularity and horizon", short: "Token-level loss, one score per whole response", entry: "Token-level ratios and token-level loss weighting, but one response-level advantage shared by all tokens. Terminal reward, no discount. Hard generation cap of 20,480 tokens (16,384 expected maximum plus a 4,096-token soft-punish cache).", status: "reported", source: "Equations 8 and 9; Section 3.3; Section 4.1", consequence: "Token-level here describes how the loss is weighted, not step-level credit." },
      { field: "Reward and cost", short: "Answer match (+1 or -1) plus a length penalty", entry: "Plus 1 if the answer is equivalent to the reference, otherwise minus 1, plus a penalty that falls linearly to minus 1 as a response approaches the length cap. Advantages use group reward normalisation.", status: "reported", source: "Equations 7 and 13; Section 3.4; Section 4.1", consequence: "The reward is not purely the verifier: length is part of it." },
      { field: "Verifier error rates", short: "Not reported: what the answer check is, or how often it errs", entry: "Not reported: a definition of the is_equivalent check, its false-positive and false-negative rates, and any audit of the language-model-rewritten integer answers beyond the remark that the rewriting works in most cases.", status: "missing", source: "Not in the paper", consequence: "Caps the claim: verifier validity cannot be assessed, so the result says nothing about a different or stricter checker." },
      { field: "Data provenance and reference policy", short: "17K rewritten math prompts; no reference policy at all", entry: "DAPO-Math-17K: 17K prompts gathered from the web and competition homepages, with answers rewritten by a language model into integers. There is no reference policy: the KL term is removed from the objective. Clip range is 0.2 below and 0.28 above.", status: "reported", source: "Section 3.5; Appendix A; Section 2.3; Section 4.1", consequence: "Nothing in the objective anchors the policy to the base model; drift is bounded only by clipping per update." },
      { field: "Prompt/task support", short: "Training shifts toward prompts of middling difficulty", entry: "Integer-answer math prompts. Dynamic sampling discards prompts whose sampled group is entirely correct or entirely wrong, so the effective training distribution shifts toward prompts of intermediate difficulty as training proceeds.", status: "reported", source: "Section 3.2; Section 3.5", consequence: "The trained distribution is not the dataset as released." },
      { field: "Prompt strata and discard rate", short: "Not reported: topic mix, difficulty, share discarded", entry: "Not reported: topic and difficulty strata of DAPO-Math-17K, the share of prompts that dynamic sampling discards over training, and any check of overlap between the training prompts and AIME 2024.", status: "missing", source: "Not in the paper", consequence: "Caps the claim: domain coverage is unknown, and the single benchmark's independence from the training data is not shown." },
      { field: "Response/trajectory support", short: "Share of fully solved prompts tracked during training", entry: "The paper plots the proportion of training prompts whose sampled responses are all correct, and avg@32, pass@32 and cons@32 on AIME 2024 for the trained policy.", status: "reported", source: "Figure 3b; Figure 1", consequence: "Shows how often a group stops carrying a learning signal, which is why dynamic sampling was added." },
      { field: "Base-policy pass@k reachability", short: "Measured later by others: base model catches up at large k", entry: "Not in the paper. Yue et al. compared the released DAPO-32B with Qwen2.5-32B base on AIME 2024 for k up to 1,024: the RL model leads clearly at small k and is eventually surpassed by the base model. ProRL reports the opposite for a 1.5B model under prolonged training.", status: "filled", source: "Yue et al., arXiv:2504.13837, Section 3.1 and Figure 11; Liu et al. (ProRL), arXiv:2505.24864, Section 4.1", consequence: "The \"new modes of reasoning\" reading rests on case examples; a direct pass@k test of this model points to sharpening of reachable answers." },
      { field: "RLVR dynamics", short: "Entropy, length, reward and probability curves all shown", entry: "Reported in full. Without the wider clip, entropy decreases quickly; with sample-level loss, entropy and length rise in a way the authors call unhealthy. Curves for the final system are shown. The authors say training reward often shows little correlation with validation accuracy. No verifier-failure cases are reported.", status: "reported", source: "Figures 2, 4, 5 and 7; Section 4.3", consequence: "The field most RLVR papers omit. It shows that reward gain and benchmark gain are different things in this run." },
      { field: "Value and uncertainty", short: "No critic; group-relative advantage", entry: "No critic: advantages are estimated group-relatively, as in GRPO. No uncertainty estimate is used in training.", status: "reported", source: "Section 2.2", consequence: "No claim about calibrated risk. The wider clip encourages diversity; it is not uncertainty-driven exploration." },
      { field: "Model interface", short: "Not applicable: reward is a fixed rule", entry: "Not applicable. The reward is a fixed rule, and no transition or reward model is learned.", status: "reported", source: "Equation 7; Algorithm 1", consequence: "Model-based control claims are out of scope." },
      { field: "Adaptation surface", short: "Weights only; checkpoint choice not stated", entry: "A persistent update of policy weights: 512 prompts with 16 responses each per rollout, 16 gradient updates per rollout, learning rate 1e-6. Which checkpoint scored 50, and how it was chosen, are not stated.", status: "reported", source: "Section 4.1; Algorithm 1", consequence: "Rollback means restoring a checkpoint. A reader cannot tell whether the reported checkpoint was selected on the test benchmark." }
    ],
    bounded: "A GRPO variant with no KL term raised Qwen2.5-32B to an average of 50 on AIME 2024 over 32 passes, after training on 17K integer-answer math prompts with an answer-match reward plus a length penalty.",
    ceiling: "Verifier-reward improvement on one math benchmark, with unusually complete training dynamics and an ablation showing which changes mattered.",
    blocked: [
      "New modes of reasoning absent from the base model (no base-model pass@k in the paper; a later study found the base model catches up at large k)",
      "Ready transfer to other tasks (mathematics only, one benchmark)",
      "A like-for-like win over DeepSeek-R1-Zero-Qwen-32B (the 47 is cited, not rerun, and step counts are not shown to be comparable)",
      "Verifier robustness (the equivalence check is undefined and unmeasured)"
    ]
  },
  recipe: [
    ["Base policy", "Qwen2.5-32B base"],
    ["Group size", "16 responses per prompt, 512 prompts per rollout"],
    ["KL term", "removed"],
    ["Clip range", "0.2 lower, 0.28 upper"],
    ["Learning rate", "1e-6, AdamW, warm-up over 20 rollout steps"],
    ["Length", "16,384 expected maximum, 4,096 soft-punish cache"],
    ["Training data", "DAPO-Math-17K, integer answers rewritten by a language model"],
    ["Evaluation", "AIME 2024, average over 32 passes"],
    ["Ablation (AIME 2024)", "30, 36, 38, 41, 42, then 50 as each technique is added"]
  ],
  notes: [
    "DAPO removes the KL term outright and has no entropy regulariser. Entropy is a monitored curve, affected indirectly by the clipping and loss changes.",
    "Dynamic sampling and the length penalty both change what the card must record: the first alters prompt support, the second alters the reward.",
    "The filled row reports a later, independent pass@k evaluation of the released DAPO-32B model by Yue et al.; it is not from the DAPO authors.",
    "Descriptions of training curves follow the paper's captions and prose."
  ],
  sources: [
    { label: "DAPO (Yu et al., 2025), arXiv:2503.14476", url: "https://arxiv.org/abs/2503.14476" },
    { label: "Yue et al., 2025, Does Reinforcement Learning Really Incentivize Reasoning Capacity in LLMs Beyond the Base Model?, arXiv:2504.13837", url: "https://arxiv.org/abs/2504.13837" },
    { label: "Liu et al., 2025, ProRL, arXiv:2505.24864", url: "https://arxiv.org/abs/2505.24864" }
  ]
});
