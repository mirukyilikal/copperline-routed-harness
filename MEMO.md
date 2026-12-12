# Engineering Memo: Copperline Model Router

**To:** VP of Engineering
**From:** Miruk Yilikal
**Date:** December 12, 2026
**Subject:** Week 1 routing prototype and evaluation status

## Summary

The Copperline routing prototype is implemented as a Pi virtual-model extension integrated with Harbor. It routes routine requests to OpenRouter GPT-6 Luna and more complex requests to Google Gemini 4 Hydrogen.

## What works

Two local Harbor smoke tests passed with reward 1.0 and zero errors:

- Routine request routed to the budget model at a reported cost of $0.000178835.
- Debugging request routed to the strong model at a reported cost of $0.0123195.

Session traces record the selected model and routing reason.

## Risks and limitations

The fallback path from a failed budget model to the strong model has not been verified end to end. Routing classification currently relies on message length and keyword heuristics. Human approval for destructive operations is a policy requirement but is not automatically enforced by the implementation.

## Evaluation status

The two smoke tests validate the normal routing paths only. The five held-out tasks have not yet been evaluated. No comparative benchmark, cost-saving, or production-reliability claim is made.

## Recommended next steps

1. Complete a controlled fallback-escalation test.
2. Run the prescribed A/B/Best evaluation on all five held-out tasks.
3. Record costs, latency, provider usage, and routing decisions.
4. Review routing heuristics and add enforceable approval controls before production use.

## Recommendation

Continue as a research prototype. Do not use the current results alone to approve production deployment. The next decision should be based on held-out evaluation and verified failure recovery.
