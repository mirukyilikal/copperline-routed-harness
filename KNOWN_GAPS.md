# Known Gaps

## 1. Held-out evaluation
All five unique tasks have been evaluated. Task 1 was tested with both A and B configurations. Configuration B achieved reward 1.0 on Copier and FuseSoC, reward 0.0 on Hermes and PyInfra, and an inconclusive verifier outcome on ytmusicapi. No Best-configuration evaluation has been completed.

## 2. Fallback verification
Retry escalation from the budget model to the strong model has not been verified end to end.

## 3. Safety enforcement
The policy requires human approval for destructive operations, but the current router does not automatically enforce an approval gate.

## 4. Routing classification
Routing uses message length and keyword patterns. It is a simple heuristic, not a validated task classifier. It may misclassify tasks.

## 5. Performance measurements
The smoke tests do not provide:
- Median latency per model call.
- Cached versus uncached input cost breakdown.
- Cache-hit rate.
- Controlled A/B comparison.
- Best-configuration results.

## 6. Production readiness
The current implementation is a research prototype. It has not been validated for production reliability, security, or large-scale workloads.

## 7. Continuation testing
Continuation logic is implemented, but a dedicated multi-step tool-continuation test has not been recorded.
