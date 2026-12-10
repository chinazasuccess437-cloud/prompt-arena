# Prompt Arena Knowledge Index

| Topic / question | Document |
|---|---|
| Role, task, audience, constraints, examples | [Prompt design](01-prompt-design-and-context.md) |
| Zero-shot, few-shot, context windows, retrieval | [Prompt design](01-prompt-design-and-context.md) |
| Structured outputs, JSON schemas, refusals, ambiguity | [Output contracts](02-output-contracts-and-robustness.md) |
| Robustness, consistency, sensitivity tests | [Output contracts](02-output-contracts-and-robustness.md) |
| Hallucination, relevance, completeness, factuality | [Evaluation](03-evaluation-and-benchmarking.md) |
| A/B comparisons, benchmark sets, paired tests, scoring | [Evaluation](03-evaluation-and-benchmarking.md) |
| Prompt injection, untrusted content, jailbreak testing | [Security](04-security-and-adversarial-testing.md) |
| Human rubrics, evaluator bias, reporting | [Human review](05-human-review-and-reporting.md) |

## Evaluation boundary
Structural prompt scoring evaluates observable prompt properties. Output evaluation evaluates actual responses. Model quality evaluation requires a valid task-specific rubric and evidence; keyword presence alone cannot establish truth, reasoning quality or completeness.
