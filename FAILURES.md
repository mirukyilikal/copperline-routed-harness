# Failures and Test Limitations

## Held-out Task 1: Hermes Web UI

**Task:** `swe-rebench/nesquena__hermes-webui-330_interface`

Both configurations completed without execution exceptions but received reward 0.0.

- Configuration A: Google `gemini-4-hydrogen`
- Configuration B: OpenRouter `openai/gpt-6-luna`

Both models passed 4 of 8 verifier tests and failed the same four tests.

### Failed requirements

1. Recognize `HERMES_WEBUI_SKIP_ONBOARDING=1`.
2. Recognize `HERMES_WEBUI_SKIP_ONBOARDING=true`.
3. Recognize `HERMES_WEBUI_SKIP_ONBOARDING=yes`.
4. Make a newly entered API key immediately available through `os.environ`.

### Passed requirements

1. Existing settings-based onboarding completion.
2. Do not skip onboarding when chat is not ready.
3. Preserve the default behavior when the environment variable is unset.
4. Do not set an environment key when no key is provided.

**Finding:** Both configurations produced identical outcomes on this task. Neither solved it.

## Fallback escalation test

**Expected behavior:** If the budget model fails, the router should retry using Google Gemini 4 Hydrogen.

**What happened:** A test configuration used a deliberately missing environment-variable name for the API key. Harbor stopped before starting Pi because the required variable was not set.

**Observed result:** The router did not receive a retry event. Therefore, this test did not exercise the fallback routing code.

**Resolution:** The test configuration was restored to use the normal API-key variable name.

**Status:** Fallback escalation remains unverified end to end. The implementation contains retry-escalation logic, but no successful test currently proves it works.

## Other observations

The two local Harbor smoke tests passed:
- Routine budget route: reward 1.0, zero errors.
- Complex debugging route: reward 1.0, zero errors.

The held-out evaluation failures are verifier failures, not Harbor execution exceptions.

## Lessons

- A missing API-key environment variable tests configuration validation, not model-failure recovery.
- A valid fallback test must allow Pi to start, cause a controlled budget-model failure, and verify that the retry uses the strong model.
- A successful execution does not mean a coding task was solved; verifier results must also pass.
- Two models producing identical results on one task do not establish general model equivalence.

## Held-out Task 2: PyInfra

**Task:** `swe-rebench/pyinfra-dev__pyinfra-1679_interface`

- Model: OpenRouter `openai/gpt-6-luna`
- Reward: 0.0
- Exceptions: 0
- Tests passed: 11
- Tests failed: 2

### Failed requirements

1. `test_connecttimeout_sets_timeout_kwarg`
2. `test_proxyjump_propagates_connecttimeout`

The existing ProxyJump behavior and 10 other tests passed.

**Finding:** The agent did not fully implement SSH ConnectTimeout propagation.

## Held-out Task 3: Copier

**Task:** `swe-rebench/copier-org__copier-2646`

- Model: OpenRouter `openai/gpt-6-luna`
- Reward: 1.0
- Exceptions: 0
- Tests passed: 7
- Tests failed: 0

All interruption-cleanup regression tests passed, including copy, update, and Git clone.

**Finding:** The implementation passed the complete verifier.

## Held-out Task 4: FuseSoC

**Task:** `swe-rebench/olofk__fusesoc-776_interface`

- Model: OpenRouter `openai/gpt-6-luna`
- Reward: 1.0
- Exceptions: 0
- Tests passed: 15
- Tests failed: 0

The new `test_find_cores_records_parse_errors` regression test and all 14 existing tests passed.

**Finding:** The implementation passed the complete verifier.

## Held-out Task 5: ytmusicapi

**Task:** `swe-rebench/sigma67__ytmusicapi-909_interface`

- Model: OpenRouter `openai/gpt-6-luna`
- Reward: 0.0
- Exceptions: 0

The verifier reported 24 expected tests as `NOT_FOUND`, with no passing tests listed and `resolved: false`.

**Finding:** This result is inconclusive. The verifier did not establish whether the requested playlist continuation behavior was implemented correctly. The missing-test issue needs investigation before drawing a functional conclusion.
