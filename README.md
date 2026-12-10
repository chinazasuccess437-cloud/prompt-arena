# Prompt Arena

A browser-based prompt-engineering evaluation workspace. It compares prompt structure and lets users inspect real model outputs against explicit criteria.

## Prompt analysis
- Compares two editable prompts using the same topic input.
- Scores role clarity, task specificity, audience, output structure, constraints and context/example signals.
- Reports word count, sentence count and directive-term count, with transparent length and directive-density penalties.
- Benchmarks both prompts across saved test topics and reports mean structural scores.

## Generated-output checks
- Accepts pasted responses generated externally for Prompt A and Prompt B.
- Measures word and sentence counts and phrase coverage against user-defined required criteria.
- Shows matched and missing criteria and includes the results in JSON exports.

## Evaluation limits
The prompt score is a structural heuristic. Output criteria coverage checks phrase presence only; it does not establish factual accuracy, reasoning quality, relevance or semantic satisfaction. The application does not call an LLM or run prompts. Model-based judging should only be added with a documented rubric, benchmark set, human review and clear model/version provenance.

## Development
`npm install` · `npm run dev` · `npm run build`

## Knowledge base
The modular technical reference is maintained in [`docs/kb/`](docs/kb/README.md). Start with [`docs/kb/00-index.md`](docs/kb/00-index.md).
