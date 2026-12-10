# Output Contracts and Robustness

## Structured output
For machine-consumed output, specify a schema rather than relying only on prose. Define required keys, types, allowed values, nullability, and whether extra keys are permitted. Parse the output and validate it programmatically. A syntactically valid JSON object may still contain incorrect or unsupported content.

## Ambiguity and clarification
A robust prompt identifies when multiple interpretations are plausible. It should ask a targeted clarification when a missing detail changes the answer materially, or state a bounded assumption when the ambiguity is low impact. Do not reward confident guessing when evidence is insufficient.

## Constraint adherence
Convert instructions into observable checks: required sections, prohibited content, word ranges, citation format, allowed categories, or schema validity. Distinguish hard constraints from preferences. Define how partial compliance is scored.

## Robustness testing
Test semantically equivalent paraphrases, reordered context, irrelevant distractors, typos, long inputs, empty inputs, conflicting user-provided data and edge cases. Measure whether outputs remain correct and satisfy the same requirements. Robustness is not identical to repeating the same wording.

## Consistency
Run the same test multiple times when the model is stochastic. Report variation rather than cherry-picking a favorable sample. If temperature or other generation settings are available, record them. Provider/model version changes can invalidate comparisons.

## Chain-of-thought evaluation boundary
Do not require private internal reasoning traces. Evaluate final answers, correctness, evidence use, observable intermediate artifacts explicitly required by the task, and consistency with verifiable constraints. A concise explanation or calculation trace may be requested where appropriate without demanding hidden internal reasoning.
