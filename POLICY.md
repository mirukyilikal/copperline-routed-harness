# Copperline Model Routing Policy

Version: 1.0.0

## 1. Purpose
Route coding tasks to the least expensive model that can complete them reliably and safely.

## 2. Allowed Models

| Tier | Provider | Model |
|---|---|---|
| Strong | Google | gemini-4-hydrogen |
| Budget | OpenRouter | openai/gpt-6-luna |

## 3. Cost and Latency Targets

Initial policy limits, subject to benchmark validation:

- Budget task cost ceiling: $0.05.
- Strong task cost ceiling: $0.25.
- Median LLM call latency target: 10 seconds.
- Do not exceed a task cost ceiling without authorization.

These are targets, not measured results.

## 4. Routing Tiers

- Tier 1: Routine edits, simple questions, and small code changes. Use GPT-6 Luna.
- Tier 2: Complex debugging, architecture, and multi-file changes. Use Gemini 4 Hydrogen.
- Tier 3: Security-sensitive or destructive operations. Use Gemini 4 Hydrogen and require human approval before execution.

## 5. Sensitive Paths

Use Tier 2 or higher for:
- Authentication and authorization.
- Secrets and credential handling.
- Payment or financial logic.
- Security configuration.
- Production deployment configuration.

Never expose secrets unnecessarily.

## 6. Switching Rules

Step up when:
- The current model fails repeatedly.
- The task requires deeper reasoning.
- The output is incomplete or incorrect.
- A safety-sensitive task requires a stronger tier.

Step down when:
- Complex work is complete.
- Remaining work is routine.
- No unresolved high-risk operation remains.

Do not switch:
- During an active tool operation.
- Merely because another model is available.
- When continuing the same task with sufficient context.
- When switching would lose important context without a recovery plan.

## 7. Safety

- Never expose API keys or credentials.
- Require human approval before destructive operations.
- Verify changes and tests before claiming success.
- Record every model switch and its reason.

## 8. Version
Policy version: 1.0.0
