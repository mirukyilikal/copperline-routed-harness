# Copperline Router — Design

## 1. Architecture

Copperline is implemented as a Pi virtual-model extension. It exposes one selectable model, `copperline/auto`, while routing each request to one of two physical models:

- **Budget:** OpenRouter — `openai/gpt-6-luna`
- **Strong:** Google — `gemini-4-hydrogen`

Both models use Pi's common request and response interface. The extension selects a physical model through Pi's virtual-model routing API. Pi handles provider communication, tool execution, session history, and usage reporting.

## 2. Routing Levels

The router uses two model tiers:

- **Tier 1 — Budget:** Routine questions, small edits, and simple coding tasks.
- **Tier 2 — Strong:** Complex debugging, architecture, refactoring, security-sensitive work, and tasks identified by the current complexity rules.

The current implementation checks the latest user message for complexity keywords and message length. A matching task is routed to the strong model; otherwise, it starts with the budget model.

The policy requires human approval before destructive or security-sensitive execution. Model selection alone does not authorize an operation.

## 3. Continuation and Switching

The router prefers to keep the same physical model during tool follow-ups. When Pi requests a continuation and provides a previous successful model, the extension returns that model again.

This reduces unnecessary switching and helps preserve provider-specific prompt caches and reasoning context.

When Pi requests a retry after a budget-model failure, the extension selects the strong model. If the strong model itself fails, the current implementation keeps that failed model for the retry.

**Switch-cost model:** Switching is not free. It can lose provider-specific cache reuse and model-specific reasoning context, add latency, and increase cost. The router therefore avoids switching during normal tool continuations. It steps up after a retryable budget-model failure or when a new task appears complex. The retry-escalation path is implemented but has not yet been successfully verified end to end.

## 4. Context and Compaction

Pi manages conversation history and context compaction. The extension does not implement its own summarization or compaction system.

The extension uses Pi's continuation and retry metadata to decide which physical model should handle the next request. Pi's virtual-model state can record the selected tier and routing reason. The router does not currently use that state to make later routing decisions.

After compaction, Pi may issue a retry. The router's retry rule can then move a failed budget request to the strong model. This behavior still requires a successful end-to-end test.

## 5. When a Model Change Takes Effect

The virtual model is selected as `copperline/auto`. The extension chooses the physical model when Pi routes a request.

A new user request can be routed independently. Tool continuations normally remain on the previous physical model. A retry after a budget-model failure can select the strong model.

## 6. Testing and Evidence

Initial tests have verified:

- A routine request reached OpenRouter GPT-6 Luna.
- A complex architecture request reached Google Gemini 4 Hydrogen.
- A multi-step tool interaction stayed on the budget model across continuations.
- Pi session traces recorded the selected virtual model, physical provider/model, usage, latency, and outcomes.

A test using an invalid OpenRouter key returned an authentication error. It did not trigger a retry, so it does not prove budget-to-strong escalation. The retry-escalation path remains an open test requirement.

The recorded traces are in `traces/`. No held-out benchmark results are claimed in this design document.
