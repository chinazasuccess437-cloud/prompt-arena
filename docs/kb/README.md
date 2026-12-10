# Prompt Arena Knowledge Base

Structured reference material for prompt construction, controlled experiments, evaluation, security and reporting.

## Scope boundary
Prompt Arena currently compares prompt structure using a transparent heuristic, runs topic substitution and test cases, and can inspect pasted model outputs using required-phrase coverage. It does not call an LLM, execute prompts against a provider, verify factual claims automatically, or reveal model-internal reasoning. This knowledge base explains sound methods and prepares future development; it does not imply those features already exist.

## Retrieval contract
Use `00-index.md` to select relevant topics. Distinguish structural prompt checks from generated-output quality. A phrase match is not proof of semantic satisfaction. Never fabricate benchmark results, provider behavior, or factual correctness.

## Documents
- `00-index.md`
- `01-prompt-design-and-context.md`
- `02-output-contracts-and-robustness.md`
- `03-evaluation-and-benchmarking.md`
- `04-security-and-adversarial-testing.md`
- `05-human-review-and-reporting.md`
- `glossary.md`
- `references.md`
