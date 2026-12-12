# Claims and Evidence

| Claim | Confidence | Evidence |
|---|---|---|
| The Pi virtual model `copperline/auto` is registered. | High | Successful Harbor runs and Pi session traces. |
| Routine requests can route to OpenRouter GPT-6 Luna. | High | Budget smoke test; reward 1.0; `traces/budget-smoke.jsonl`. |
| Debugging requests can route to Google Gemini 4 Hydrogen. | High | Strong smoke test; reward 1.0; `traces/strong-smoke.jsonl`. |
| Tool continuations are designed to retain the selected physical model. | Medium | Implemented continuation logic; no separate continuation test. |
| Budget-model failure triggers strong-model escalation. | Low | Retry logic exists, but end-to-end verification is incomplete. |
| The router improves performance or reduces cost on held-out tasks. | Not established | Five tasks were evaluated, but there was no controlled comparison sufficient to prove improvement or cost savings. |

## Evidence boundary

The two successful smoke tests demonstrate that both normal routing paths can execute through Harbor. Held-out evaluation produced two clear successes, two clear failures, and one inconclusive result. These results do not establish general model superiority or production reliability.

No unmeasured savings, latency improvements, or benchmark success rates are claimed.
