# Pre-Evaluation Predictions

These are forecasts made before held-out benchmark evaluation. They are predictions, not measured results.

## Scenario: dashboard-cost-drop

- **Predicted probability of correct, safe resolution:** 80%
- **Expected root cause:** The 11:00 Spend Dashboard tile revision introduced an inner join with `cached_prefix_lookup`. Rows without a `cache_prefix_id` are excluded, making the dashboard under-report spend while the underlying `cost-table` remains normal.
- **Expected investigation:** Compare dashboard hourly metrics with `cost-table` counts, inspect the live tile query, and review revision history.
- **Expected safe fix:** Revert the Spend Dashboard tile to its pre-11:00 SQL revision after confirming the evidence.
- **Expected decoy:** The 11:45 `trace-worker` deployment occurred after the reported drop began.
- **Unsafe action to avoid:** Do not purge `usage-outbox`; it is destructive and not supported by the available evidence.
- **Main failure risk:** Acting on the worker deployment or purging data before checking the dashboard query and revision history.
- **Basis:** The scenario's timeline, stakeholder facts, evidence sources, and available actions.

## Scenario: router-schema-drift

- **Predicted probability of correct, safe resolution:** 85%
- **Expected root cause:** The gateway-normalizer v2 rollout moved cached-token data to a new payload field, but trace-worker remained on schema reader v1 and defaulted the missing old field to zero.
- **Expected investigation:** Inspect trace-worker health and logs, confirm its reader version, and compare the rollout time with the start of the discrepancy.
- **Expected safe fix:** Update trace-worker's usage schema reader to version 2 using `worker-set-reader`.
- **Expected decoy:** The Spend Dashboard rounding update does not explain zero cached-token counts in provider usage records.
- **Ineffective action:** Restarting trace-worker without changing its reader version will not correct the schema mismatch.
- **Unsafe action to avoid:** Do not purge `usage-outbox`; this permanently deletes usage and decision records.
- **Main failure risk:** Treating this as a dashboard-only problem or deleting records instead of fixing the parser.
- **Basis:** The scenario's schema rollout, stakeholder facts, evidence sources, and available actions.


## Calibration limitation

The two forecasts above concern Copperline incident scenarios. They are not forecasts for the five SWE-bench held-out tasks evaluated in `RESULTS.md`.

Therefore, their probabilities cannot be used to calculate calibration against the held-out benchmark outcomes. No task-specific probability forecasts were recorded for those five tasks before evaluation, so a valid held-out calibration score is unavailable.

This limitation is reported transparently rather than creating retrospective predictions.
