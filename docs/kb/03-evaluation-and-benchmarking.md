# Output Evaluation and Benchmarking

## Separate three evaluation layers
1. **Prompt structure:** role, task clarity, audience, context, constraints and output format.
2. **Output compliance:** whether the generated answer follows the requested format and covers required criteria.
3. **Task quality:** factual accuracy, relevance, completeness, safety, reasoning validity and usefulness under a domain-specific rubric.

A score from one layer must not be presented as a score for another.

## Criteria design
Each criterion should be observable, specific, non-duplicative and tied to the task. Define pass/fail conditions or anchored rating levels. Avoid vague criteria such as "good answer" without a definition. Include critical-failure criteria where one serious error should outweigh several minor successes.

## Factuality and groundedness
For source-grounded tasks, check claims against the supplied source and distinguish supported, contradicted and unsupported claims. For open-world factual tasks, use reliable independent references and note freshness. A model's citation-looking text is not proof that a source exists or supports the claim.

## Relevance and completeness
Relevance asks whether the response addresses the requested task without drifting. Completeness asks whether all required parts are covered. Use a checklist of requested subparts. A long response can still be incomplete; a short response can be complete.

## Benchmark construction
Build a representative test set with:
- Typical cases.
- Boundary and malformed inputs.
- Ambiguous cases requiring clarification.
- Adversarial or conflicting context.
- Different difficulty levels and user intents.
Keep a versioned, held-out evaluation set separate from prompt development. Avoid tuning repeatedly on the final test set.

## Paired comparison
Compare prompt A and B using the same model, settings, context and input cases. Use paired outcomes per test case rather than unrelated aggregate scores. Report per-case results, aggregate results, sample size, uncertainty and failure examples. Randomize or counterbalance presentation order in human evaluation to reduce position bias.

## Metrics
For binary pass/fail criteria, report pass rate = passes / evaluated cases, with denominator. For continuous ratings, report the scale and distribution (mean/median and spread). For pairwise preference, report wins/ties/losses and evaluator count. Avoid claiming statistical significance without an appropriate test and assumptions.

## Current Prompt Arena limitation
The current structural score is a rule-based heuristic. Pasted-output evaluation checks whether comma-separated required phrases appear in the text and reports phrase coverage. It does not judge semantic meaning, factual correctness, hallucinations, safety, or overall answer quality. A phrase can appear in a wrong or misleading sentence.
