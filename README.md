# Prompt Arena

A browser-based workspace for comparing prompt structure with a transparent, rule-based checklist.

## Evaluation
- Compares two editable prompts against the same topic input.
- Scores role clarity, task specificity, audience, output structure, constraints and context/example signals.
- Reports word count, sentence count and directive-term count.
- Applies simple length and directive-density penalties.
- Benchmarks both prompts across the saved test-topic set and reports mean structural scores.
- Supports session comparisons and JSON export.

## Important limitation
The score is a structural heuristic. It does not call an AI model, run prompts, assess generated answers, or prove that one prompt produces better outputs. Model-based evaluation and benchmark datasets are future extensions.

## Development
`npm install` · `npm run dev` · `npm run build`

## Knowledge base
The modular technical reference is maintained in [`docs/kb/`](docs/kb/README.md). Start with the index at [`docs/kb/00-index.md`](docs/kb/00-index.md).
