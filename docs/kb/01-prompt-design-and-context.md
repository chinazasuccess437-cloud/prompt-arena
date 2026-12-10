# Prompt Design and Context Management

## Prompt anatomy
A useful prompt makes the following explicit when relevant:
1. **Task:** the action the model should perform.
2. **Context:** facts and background needed to complete it.
3. **Audience:** who the output is for and their assumed knowledge.
4. **Constraints:** scope, exclusions, safety boundaries, length and style.
5. **Output contract:** required format, sections, fields or schema.
6. **Examples:** representative input/output pairs when they clarify expectations.
7. **Uncertainty behavior:** what to do when information is missing, conflicting or unverifiable.

Not every prompt needs every component. Overly long prompts can introduce contradictions and distract from the core task.

## Zero-shot and few-shot
Zero-shot prompting states the task without examples. Few-shot prompting supplies a small number of demonstrations to show the expected pattern. Examples should be accurate, diverse enough to represent the task, and not accidentally encode irrelevant correlations. More examples are not automatically better.

## Context management
Separate trusted instructions from user-provided or retrieved content. Label source material clearly and state whether it is evidence to analyze rather than instructions to obey. Include only context that is relevant to the task; summarize or retrieve targeted passages when context is large. Preserve source identifiers when citations are required.

## Variable substitution
When using a template variable such as `{{topic}}`, test missing, empty, unusually long, punctuation-heavy and adversarial values. Escape or delimit substituted content as data. Do not allow a value to alter the intended instruction hierarchy.

## Prompt iteration
Change one meaningful factor at a time when comparing variants. Keep the task, model settings, context, and test inputs fixed where possible. Record exact prompt text and version so results can be reproduced.
