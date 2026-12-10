# Prompt Arena

A browser-based prompt engineering workspace for comparing prompts, refining rough instructions, and drafting AI application guardrail specifications. Prompt Arena is installable on supported browsers as a Progressive Web App (PWA).

## Workspaces

### Prompt comparison
- Compares two editable prompts using the same topic input.
- Scores role clarity, task specificity, audience, output structure, constraints and context/example signals.
- Benchmarks both prompts across saved test topics, reporting mean score, population standard deviation, per-topic wins/ties and the mean score difference.
- Exports per-topic benchmark results and aggregate stability statistics with each evaluation report.
- Accepts pasted model responses and checks phrase coverage against user-defined criteria.

### Prompt refiner
- Accepts rough prompts for coding, video, image, writing, audio and general AI workflows.
- Adds structured role/tool context, task goal, audience, output requirements, constraints and quality checks.
- Produces an editable prompt that can be copied into the user's chosen AI tool.
- Uses a deterministic template; it does not call an LLM or guarantee that the target model will follow the refined prompt.

### Guardrail architect
- Collects application purpose, AI role, allowed and prohibited behaviour, data rules, uncertainty handling and human escalation.
- Generates an editable Markdown guardrail specification.
- Includes instruction-hierarchy, prompt-injection, privacy, authorization, output-validation and verification checklist sections.
- The generated document is a design aid, not an enforcement mechanism. Critical controls must be implemented and tested in trusted application/backend code.

## Install as an app
Prompt Arena includes a web app manifest, custom SVG app icon, service worker, offline app-shell fallback and an install prompt for supported browsers. Serve the production build over HTTPS (or localhost during development). In Chrome, open the hosted site and choose **Install app** from the page prompt or Chrome menu. The first visit requires a network connection; previously cached app files may remain available offline. External font and other uncached network resources may not be available offline.

## Evaluation limits
Prompt scores are structural heuristics. Benchmark means and standard deviations describe the stability of those same rule-based scores across the selected topics; they are not measurements of model output quality or statistical significance. Output criteria coverage checks phrase presence only; it does not establish factual accuracy, reasoning quality or semantic satisfaction. Prompt refinement and guardrail drafting use local templates and do not call an external AI model.

## Development
`npm install` · `npm run dev` · `npm run build`

