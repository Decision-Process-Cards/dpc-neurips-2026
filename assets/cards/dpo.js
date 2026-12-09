window.DPC_CARDS = window.DPC_CARDS || [];
window.DPC_CARDS.push({
  id: "dpo",
  order: 2,
  method: "DPO",
  paper: "Direct Preference Optimization",
  cite: "Rafailov et al., 2023",
  arxiv: "2305.18290",
  tier: "A",
  tierLabel: "Response/preference alignment",
  stage: "Fixed-data preference optimization derived from regularized RL",
  summary: "A policy is fit to a fixed dataset of preferred and rejected responses with a classification loss on policy-to-reference log-ratios. The loss is derived from the KL-regularized RLHF objective, but training never samples from the current policy.",
  before: {
    headline: "DPO does RLHF without RL",
    claims: [
      { quote: "In this paper we introduce a new parameterization of the reward model in RLHF that enables extraction of the corresponding optimal policy in closed form, allowing us to solve the standard RLHF problem with only a simple classification loss.", where: "Abstract", page: 1 },
      { quote: "Notably, fine-tuning with DPO exceeds PPO-based RLHF in ability to control sentiment of generations, and matches or improves response quality in summarization and single-turn dialogue while being substantially simpler to implement and train.", where: "Abstract", page: 1 },
      { quote: "Our main contribution is Direct Preference Optimization (DPO), a simple RL-free algorithm for training language models from preferences.", where: "Section 1, contribution statement", page: 2 },
      { quote: "Our experiments show that DPO is at least as effective as existing methods, including PPO-based RLHF, for learning from preferences in tasks such as sentiment modulation, summarization, and dialogue, using language models with up to 6B parameters.", where: "Section 1, contribution statement", page: 2 }
    ],
    reported: "The derivation is complete and the training recipe is given in an appendix. The paper names its GPT-4 judge, prints the judge prompts and validates one of them against human raters. What a reader has to assemble from separate sections is where the preference data came from: for two of the three tasks the reference policy is not the model that generated the logged responses. How well the reference covers the logged responses is not discussed."
  },
  after: {
    fields: [
      { field: "Claim tier", short: "Fixed-data preference fitting; the paper calls it RL-free", entry: "Response/preference alignment from a fixed dataset. The paper calls the method “RL-free” and says it “implicitly optimizes the same objective as existing RLHF algorithms”.", status: "reported", source: "Section 1", consequence: "Supports fixed-data preference alignment. An RL-derived objective does not make the training loop an online-RL result, and the paper does not claim one." },
      { field: "Policy and evaluation scope", short: "Three models up to 6B, three tasks, one shifted test", entry: "GPT-2-large, GPT-J and Pythia-2.8B, “up to 6B parameters”. Evaluated on in-distribution test splits across temperatures, one human head-to-head on TL;DR (DPO preferred 58% over PPO), and one shifted test on CNN/DailyMail (GPT-4 win rate 0.36 for DPO vs 0.26 for PPO at temperature 0).", status: "reported", source: "Sections 1, 6.1 to 6.4; Tables 1, 2", consequence: "The gain is shown for these policies and tasks. The authors call the single shifted-distribution result “initial evidence”." },
      { field: "State or belief", short: "A prompt; dialogue evaluated as a single turn", entry: "A prompt: a review prefix, a forum post, or a human query. Dialogue is evaluated on “one step of human-assistant interaction”. No external state or belief.", status: "reported", source: "Section 6; Section 6.2", consequence: "Completion-level abstraction holds. Nothing is claimed about multi-turn or stateful interaction." },
      { field: "Action granularity and horizon", short: "A whole response; no horizon or discount", entry: "A whole response; the loss compares sequence log-probabilities of the preferred and rejected response. No discount or horizon convention is involved.", status: "reported", source: "Section 4, Equation 7", consequence: "Temporal-credit and option claims are not supported by a response-level loss." },
      { field: "Reward and cost", short: "No reward model; preference labels differ by task", entry: "No explicit reward model: under a Bradley-Terry assumption the policy's log-ratio to the reference acts as an implicit reward. Labels come from a sentiment classifier for IMDb (also the evaluation metric) and from humans for TL;DR and Anthropic HH. No cost or safety channel.", status: "reported", source: "Sections 3, 4, 6; Appendix C.1", consequence: "Reward validity depends on each dataset's preference provenance. IMDb is a controlled test with a known reward, not evidence about human preference." },
      { field: "Judge-policy relation", short: "GPT-4 judge, checked against humans on summarisation only", entry: "The evaluator is gpt-4-0314 with pairwise prompts printed in full. On TL;DR, the concise prompt used for the main results agrees with human raters 67%, 79% and 85% of the time across three comparisons, against 65% and 87% human-human agreement where collected. Dialogue and CNN/DailyMail judgments are not human-validated.", status: "reported", source: "Section 6.4; Table 2; Appendix C.2, D.3", consequence: "Summarisation win rates are backed by a human check. Dialogue and shifted-distribution win rates rest on an unvalidated judge." },
      { field: "Data provenance and reference policy", short: "Reference generated the logged responses for IMDb only", entry: "The reference is the SFT model “whenever available”. For TL;DR the preferences were gathered “on samples from a different, but similarly-trained, SFT model”. For Anthropic HH the responses came from “a large (although unknown) language model”, and the reference is fit by maximum likelihood on the preferred responses.", status: "reported", source: "Sections 4, 6", consequence: "Elsewhere the reference approximates an unavailable behaviour policy, which weakens any support argument built on it." },
      { field: "Prompt/task support", short: "Three datasets plus one shifted test set", entry: "Three domains: 25,000 IMDb prefixes, Reddit TL;DR posts, and 170k Anthropic HH dialogues, plus CNN/DailyMail as a shifted test. Task strata and the test-set sizes behind each win rate are not given.", status: "reported", source: "Section 6; Appendix C.1", consequence: "Broad prompt coverage cannot be assumed outside these datasets." },
      { field: "Response/trajectory support", short: "Not reported: how well the reference covers logged responses", entry: "Not reported: likelihood of the logged preferred and rejected responses under the reference, coverage of rejected alternatives, or any unsupported-response diagnostic. The theory assumes the reference gives every response non-zero probability; over-optimisation is raised only as an open question.", status: "missing", source: "Not found; assumption in Appendix A.6, open question in Section 7", consequence: "DPO should not be read as finding good responses the data does not cover." },
      { field: "Support and over-optimisation, from later analyses", short: "Later theory: DPO can drift from data-supported responses", entry: "Azar et al. show, in theory and three-action bandit examples, that with deterministic preferences DPO converges to a deterministic policy whatever the regularisation strength. Huang et al. argue KL regularisation is too weak to prevent over-optimisation when the data covers responses poorly, give a construction where DPO fails, and run preliminary TL;DR experiments.", status: "filled", source: "Azar et al. (arXiv:2310.12036), Sections 4.2, 5.3; Huang et al., χPO (arXiv:2407.13399), Sections 2.2, 4.3, 6", consequence: "The support caveat is real, but this is theory and toy examples about the loss, not a measurement on the original datasets." },
      { field: "Value and uncertainty", short: "No critic and no baseline", entry: "No critic and no baseline: the paper notes its reward form “does not require any baselines”. Win rates are reported without seeds or confidence intervals; preference noise enters only through the Bradley-Terry assumption.", status: "reported", source: "Sections 3, 5.2, 6", consequence: "Value-learning or calibrated-risk claims need extra evidence." },
      { field: "Model interface", short: "Not applicable: no environment model", entry: "Not applicable. No transition, observation, reward or cost model of an external environment.", status: "reported", source: "Section 4", consequence: "Model-based control and tool-state claims are out of scope." },
      { field: "Adaptation surface", short: "A weight update against a frozen reference", entry: "A persistent weight update against a frozen reference. No memory write, tool policy or deployment-time update is part of the method.", status: "reported", source: "Section 4; Appendix B", consequence: "Rollback means restoring a checkpoint. No continual or test-time adaptation claim follows." }
    ],
    bounded: "A policy fit to three fixed preference datasets matched or beat the paper's PPO baselines, as scored by a GPT-4 judge that was checked against humans on summarisation only.",
    ceiling: "Fixed-data preference alignment under comparison-data and support assumptions, for the reported policies, datasets and judge.",
    blocked: [
      "Exploration or discovery of responses outside the logged data",
      "Online control",
      "Safe deployment adaptation",
      "A general ranking of DPO above PPO-based RLHF",
      "Dialogue quality as judged by humans"
    ]
  },
  recipe: [
    ["Loss", "Binary classification on β-scaled log-ratios of policy to reference, for preferred vs rejected response"],
    ["β", "0.1 by default; 0.5 for TL;DR"],
    ["Optimiser", "RMSprop, learning rate 1e-6 with 150 warm-up steps, batch size 64"],
    ["Sampling during training", "None; the dataset is fixed"],
    ["IMDb", "GPT-2-large; 25,000 prefixes, 4 completions each; labels from a sentiment classifier"],
    ["Reddit TL;DR", "GPT-J SFT model; human preferences from Stiennon et al."],
    ["Anthropic HH", "Pythia-2.8B; 170k dialogues; reference fit on preferred completions"],
    ["Judge", "gpt-4-0314, pairwise, randomised order"],
    ["Human check", "TL;DR only: DPO preferred 58% over PPO; GPT-4 (concise prompt) agrees with humans 67 to 85%"]
  ],
  notes: [
    "Three details worth knowing when reading this card. Response support: the reference policy generated the logged responses only for IMDb. Judge: the paper names gpt-4-0314, prints the prompts and validates one against humans. Scope: it also reports a human head-to-head and one shifted-distribution test.",
    "The ceiling agrees with Table 12 of the DPC paper: a policy fit to prefer dataset-winning responses under a regularized preference objective.",
    "A later benchmark study argues that DPO “may have fundamental limitations” and reports PPO ahead across its testbeds (Xu et al., arXiv:2404.10719; checked against its abstract only). The comparison with PPO is therefore specific to the baselines and tasks in the original paper.",
    "The judge prompt matters: the authors switched to a prompt that also asks about concision after finding that GPT-4 “prefers longer, more repetitive summaries than humans do” with the simpler one."
  ],
  sources: [
    { label: "Rafailov et al., Direct Preference Optimization: Your Language Model is Secretly a Reward Model (2023)", url: "https://arxiv.org/abs/2305.18290" },
    { label: "Azar et al., A General Theoretical Paradigm to Understand Learning from Human Preferences (2023)", url: "https://arxiv.org/abs/2310.12036" },
    { label: "Huang et al., Correcting the Mythos of KL-Regularization: Chi-Squared Preference Optimization (2024)", url: "https://arxiv.org/abs/2407.13399" },
    { label: "Xu et al., Is DPO Superior to PPO for LLM Alignment? A Comprehensive Study (2024)", url: "https://arxiv.org/abs/2404.10719" }
  ]
});
