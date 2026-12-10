# Human Review, Scoring Rubrics and Reporting

## Anchored rubric
A 1–5 scale should define each level. Example for factual support:
- 1: major claims contradicted or unsupported.
- 2: multiple material errors or missing evidence.
- 3: mixed; some supported claims with material gaps.
- 4: mostly supported with minor omissions.
- 5: all material claims supported by the provided evidence or cited reliable sources.

Adapt anchors to the task; do not reuse this factuality rubric for style or completeness without modification.

## Evaluator calibration
Provide the same instructions and examples to evaluators. Double-score a sample, discuss disagreements, refine ambiguous criteria, and measure agreement when appropriate. Human ratings can be affected by order, verbosity, brand/model familiarity and presentation. Blind evaluators to prompt identity when feasible.

## Failure analysis
Classify errors (factual, instruction-following, omission, format, safety, robustness, latency/cost) and keep representative examples. Fixes should target a failure category, then be retested on both development and held-out cases.

## Report template
A credible report records:
- Task and evaluation question.
- Prompt versions and exact model/provider identifiers when used.
- Settings, context and dataset version.
- Test-case count and split.
- Rubric and scoring rules.
- Per-case outcomes and aggregate metrics.
- Representative failures and limitations.
- Date and evaluator process.

Never infer model performance from prompt word counts, a heuristic checklist, or a handful of cherry-picked outputs.
