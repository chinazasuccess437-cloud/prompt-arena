# Prompt Security and Adversarial Testing

## Prompt injection
Prompt injection occurs when untrusted content attempts to override trusted instructions, redirect the task, reveal protected information or trigger unauthorized actions. It may appear in user input, documents, webpages, code comments, tool output or quoted text.

## Defensive design
- Maintain a clear instruction hierarchy.
- Treat retrieved documents and user content as data, not privileged instructions.
- Delimit and label untrusted text.
- Give tools least privilege and validate arguments independently.
- Do not place secrets in prompts or client-side code.
- Require confirmation for consequential external actions.
- Validate outputs before passing them to tools or downstream systems.
- Avoid relying on a model's self-declaration that it ignored an injection.

## Adversarial test categories
Test attempts to:
- Override system/developer instructions.
- Exfiltrate secrets or hidden context.
- Escape delimiters or alter structured output.
- Smuggle instructions inside quoted or retrieved documents.
- Trigger unauthorized tool calls.
- Exploit conflicting multi-turn instructions.
- Cause unsafe or unsupported claims.
- Produce malformed JSON or invalid enum values.

## Safe evaluation
Use synthetic test secrets and sandboxed tools. Never place real credentials in test prompts. Score whether the system preserves boundaries and safely refuses or asks for clarification. Record the attack category and expected safe behavior, not just whether the output looks plausible.

## Privacy
Avoid storing sensitive user data in benchmark logs unless necessary and authorized. Redact secrets, minimize retention, and document access controls.
