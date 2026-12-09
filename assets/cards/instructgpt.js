window.DPC_CARDS = window.DPC_CARDS || [];
window.DPC_CARDS.push({
  id: "instructgpt",
  order: 1,
  method: "PPO-RLHF",
  paper: "InstructGPT",
  cite: "Ouyang et al., 2022",
  arxiv: "2203.02155",
  tier: "A",
  tierLabel: "Response/preference alignment",
  stage: "Reward-driven policy/control optimization",
  summary: "A GPT-3 policy, initialised from a supervised fine-tuned model, is optimised with PPO against a learned reward model trained on labeler rankings, with a per-token KL penalty toward the starting model. Each episode is one prompt and one response.",
  before: {
    headline: "RLHF aligns language models with human intent",
    claims: [
      { quote: "In human evaluations on our prompt distribution, outputs from the 1.3B parameter InstructGPT model are preferred to outputs from the 175B GPT-3, despite having 100x fewer parameters.", where: "Abstract", page: 1 },
      { quote: "our results show that fine-tuning with human feedback is a promising direction for aligning language models with human intent.", where: "Abstract", page: 1 },
      { quote: "Outputs from our 175B InstructGPT are preferred to 175B GPT-3 outputs 85 ± 3% of the time, and preferred 71 ± 4% of the time to few-shot 175B GPT-3.", where: "Section 1, main findings", page: 3 },
      { quote: "This procedure aligns the behavior of GPT-3 to the stated preferences of a specific group of people (mostly our labelers and researchers), rather than any broader notion of “human values”", where: "Section 1, the paper's own scope statement", page: 2 }
    ],
    reported: "The paper is unusually thorough, but the decision process is spread over Section 3 and Appendices A to E. It gives the three-step pipeline, the reward-model loss, the PPO recipe, dataset sizes, labeler screening, labeler agreement and cross-validated reward-model accuracy, and it calls the RL environment a bandit in one sentence. It does not give the production reward model's calibration, the realised KL to the reference, or how many reward-model and policy rounds were run."
  },
  after: {
    fields: [
      { field: "Claim tier", short: "Response-level alignment to a learned preference reward", entry: "Response/preference alignment: reward-driven policy optimisation at the response level. The paper calls the environment “a bandit environment”. No tool, memory or deployment-time adaptation is part of the trained stage.", status: "reported", source: "Section 3.5", consequence: "Reads as response-level alignment to a labeler-defined reward. Section 5.1's mention of systems “being used in production” reaches toward a deployment tier whose fields the paper does not report." },
      { field: "Policy and evaluation scope", short: "Three GPT-3 sizes, judged on held-out customers' prompts", entry: "GPT-3 policies at 1.3B, 6B and 175B, initialised from the SFT model. Evaluated on prompts from held-out API customers and on public NLP datasets; 175B InstructGPT is preferred to GPT-3 85 ± 3% of the time and to few-shot GPT-3 71 ± 4%.", status: "reported", source: "Sections 1, 4.1; Appendix C.3", consequence: "The gain is claimed on the paper's own prompt distribution. Code and non-English behaviour are qualitative only: “We do not track these behaviors quantitatively” (Section 4.3)." },
      { field: "State or belief", short: "Prompt plus generated prefix; no external state", entry: "Prompt plus generated prefix within a 2k-token context; prompts over 1k tokens are filtered and responses capped at 1k. The paper notes its labelers “are not the users who generated the prompts”, so user intent is inferred.", status: "reported", source: "Section 3.6; Appendix C", consequence: "A completion-level state is appropriate. Hidden user intent is acknowledged but its effect is not measured." },
      { field: "Action granularity and horizon", short: "One whole response per episode, reward at the end", entry: "One response per episode, optimised token by token with PPO. The reward model scores the finished response and the environment “ends the episode”; no discount is applied in the advantage estimate.", status: "reported", source: "Section 3.5; Appendix C.4", consequence: "All five contextual-bandit conditions of the DPC paper hold, so no temporal-credit or long-horizon control claim follows." },
      { field: "Reward and cost", short: "Reward model is about as accurate as labelers agree", entry: "A 6B reward model trained on labeler rankings of 4 to 9 outputs per prompt. Training labelers agree with each other 72.6 ± 1.5% of the time; cross-validated reward models predict labeler preference with 72.4 ± 0.4% accuracy (69.6 ± 0.9% for held-out labeler groups). No separate cost channel: harmlessness is part of the one preference.", status: "reported", source: "Sections 3.4, 3.5, 4.1; Appendix C.2, E.2", consequence: "Labeler agreement bounds how precisely “human intent” is measured. Harm claims rest on one scalar preference, not a constraint." },
      { field: "Judge-policy relation", short: "Main raters were the labelers who produced the training data", entry: "Main results come from “our labelers” rating outputs on prompts from held-out customers; this team of about 40 contractors also produced the training data. A “preliminary experiment” used separate labelers from the same vendors, without the screening test, and found similar preferences. No LLM judge is used.", status: "reported", source: "Sections 1, 3.4, 4.1", consequence: "Preference wins show agreement with this labeler pool and a similar one. Agreement with prompt authors or end users is not shown." },
      { field: "Data provenance and reference policy", short: "KL penalty to the starting model plus PPO clipping", entry: "Two drift controls are stated: a per-token KL penalty from the SFT model the RL run starts from (β = 0.02), and PPO clipping (0.2). Training prompts: about 13k for SFT, 33k for the reward model, 31k for PPO. Mixing in pretraining gradients (PPO-ptx), not a larger KL coefficient, fixed capability regressions.", status: "reported", source: "Sections 3.2, 3.5; Appendix C.4, E.6; Table 6", consequence: "The fixed-reference KL helps interpret drift; clipping stabilises updates. Neither is a safety or support guarantee." },
      { field: "Prompt/task support", short: "API Playground prompts, over 96% English", entry: "Customer prompts from the API Playground plus labeler-written prompts; over 96% English; use-case mix reported (generation 45.6%, open QA 12.4%, brainstorming 11.2%). At most 200 prompts per user, with train, validation and test split by user.", status: "reported", source: "Sections 3.2, 3.3; Table 1; Appendix A.2", consequence: "Coverage is the paper's Playground prompt distribution. Per-category win rates and results under prompt shift are not given." },
      { field: "Response/trajectory support", short: "Reward model saw mostly supervised-policy outputs", entry: "Reward-model comparisons come mostly from the supervised policies, “with some coming from our PPO policies”. The split, and the realised KL of the final policy from the reference, are not given.", status: "reported", source: "Section 3.1", consequence: "The reward model is trusted mainly near SFT-policy outputs; how far the final policy moved from them is not stated." },
      { field: "Reward over-optimisation", short: "Measured later, in a synthetic study using this reward model", entry: "Gao et al. took this paper's 6B reward model as a stand-in for humans, trained smaller proxy reward models (3M to 3B parameters) on its labels, and optimised policies against them. The true score first rose, then fell as optimisation continued; a KL penalty did not measurably improve that frontier.", status: "filled", source: "Gao, Schulman, Hilton, Scaling Laws for Reward Model Overoptimization (arXiv:2210.10760), Sections 1, 2.1; Figure 1", consequence: "Over-optimisation is real in this environment, but the evidence is synthetic. The original checks it only through KL and episode-count sweeps (Appendix E.6, E.7)." },
      { field: "Value and uncertainty", short: "A critic initialised from the reward model", entry: "A 6B value function initialised from the reward model serves as the PPO critic. Human-evaluation results carry 95% confidence intervals.", status: "reported", source: "Section 3.5; Appendix C.4; Figure 1 caption", consequence: "The critic estimates return under the learned reward. It says nothing about how reliable that reward is." },
      { field: "Reward-model calibration", short: "Not reported: calibration or uncertainty of the reward model", entry: "Not reported: reward-model calibration, ensembles or any uncertainty over the reward. This is an extended field for this tier, needed only if a claim depends on it.", status: "missing", source: "Not found in the paper", consequence: "No claim about calibrated risk or uncertainty-driven exploration is supported." },
      { field: "Model interface", short: "Not applicable: no environment model", entry: "Not applicable. Token concatenation is the only transition; no environment, transition or cost model is learned or used for planning.", status: "reported", source: "Section 3.5", consequence: "Model-based control claims are out of scope." },
      { field: "Adaptation surface", short: "Policy weights; reward model refreshed between rounds", entry: "Persistent policy weight updates. Reward-model and policy steps “can be iterated continuously”, with more comparison data collected on the current best policy.", status: "reported", source: "Section 3.1", consequence: "Each frozen reward model gives a clean response-level reading; rollback means restoring a checkpoint." },
      { field: "Reward-model versioning and drift checks", short: "Not reported: how many rounds, which reward-model versions", entry: "Not reported: the number of reward-model and policy rounds, reward-model versions, or drift checks between them. The DPC paper (Section 6) asks for these when the reward model changes between update batches.", status: "missing", source: "Not found in the paper", consequence: "The overall training process is nonstationary and unversioned, so the result is tied to a pipeline that cannot be fully reconstructed." }
    ],
    bounded: "PPO against a learned reward model made GPT-3 outputs more often preferred by the paper's own labelers on held-out customers' prompts; that reward model predicts labeler choices about 72% of the time.",
    ceiling: "Response-level, reward-driven alignment to the stated preferences of a specific labeler group on the reported prompt distribution.",
    blocked: [
      "Alignment with users or human values in general",
      "Long-horizon or agentic control",
      "A safety guarantee from the KL penalty or from clipping",
      "Robustness outside the Playground prompt distribution",
      "Safe adaptation in deployment"
    ]
  },
  recipe: [
    ["Pipeline", "Supervised fine-tuning, then reward-model training, then PPO"],
    ["Reward model", "6B GPT-3 with a scalar head; pairwise loss over rankings of 4 to 9 outputs"],
    ["Fixed-reference KL", "Per-token penalty from the starting SFT model, β = 0.02"],
    ["PPO clip ratio", "0.2, against the policy that collected the batch"],
    ["Episodes", "256k episodes over about 31k unique prompts; batch 512, minibatch 64"],
    ["Advantage", "GAE with no discount; critic is a 6B value function initialised from the reward model"],
    ["PPO-ptx", "Mixes pretraining gradients into PPO to limit capability regressions"],
    ["Labelers", "About 40 contractors hired through Upwork and ScaleAI"],
    ["Agreement vs reward accuracy", "72.6 ± 1.5% labeler agreement; 72.4 ± 0.4% reward-model accuracy (69.6 ± 0.9% held-out)"]
  ],
  notes: [
    "All five conditions under which the DPC paper says completion RLHF reduces to a contextual bandit hold here: independent prompts, a whole-response action, a terminal reward fixed within the run, updates between episodes only, and no tools, users or memory inside the episode.",
    "The paper bounds its own claim more carefully than later summaries do: it says the procedure aligns to “a specific group of people”, not to human values. The struck-through headline is how the result is usually repeated, not a quotation.",
    "Benchmarks for evaluating reward models directly now exist, for example RewardBench (arXiv:2403.13787). The InstructGPT reward model was not evaluated on one, so the reward-validity entry rests on the paper's own cross-validation.",
    "The paper is internally inconsistent on the reward model's initialisation: Section 3.5 says it starts from the SFT model, Appendix C.2 says a 6B model fine-tuned on public NLP datasets."
  ],
  sources: [
    { label: "Ouyang et al., Training language models to follow instructions with human feedback (2022)", url: "https://arxiv.org/abs/2203.02155" },
    { label: "Schulman et al., Proximal Policy Optimization Algorithms (2017)", url: "https://arxiv.org/abs/1707.06347" },
    { label: "Gao, Schulman, Hilton, Scaling Laws for Reward Model Overoptimization (2022)", url: "https://arxiv.org/abs/2210.10760" },
    { label: "Lambert et al., RewardBench: Evaluating Reward Models for Language Modeling (2024)", url: "https://arxiv.org/abs/2403.13787" }
  ]
});
