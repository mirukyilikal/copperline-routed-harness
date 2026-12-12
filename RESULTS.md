# Results

## Evaluation status

Two local Harbor smoke tests passed.

The first held-out task was evaluated using two configurations:
- Configuration A: Google `gemini-4-hydrogen`
- Configuration B: OpenRouter `openai/gpt-6-luna`

Both completed without execution exceptions but received a reward of 0.0. Neither solved the held-out task.

## Smoke-test results

| Test | Selected model | Passed | Errors | Input tokens | Cached tokens | Output tokens | Cost (USD) | Wall time |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Routine | OpenRouter `openai/gpt-6-luna` | 1/1 | 0 | 2,223 | 1,086 | 52 | 0.000178835 | 4m 33s |
| Debugging | Google `gemini-4-hydrogen` | 1/1 | 0 | 6,583 | 0 | 326 | 0.0123195 | 4m 30s |

Both smoke tests received reward 1.0.

## Held-out results: Task 1

Task: `swe-rebench/nesquena__hermes-webui-330_interface`

| Configuration | Model | Reward | Exceptions | Tests passed | Tests failed | Wall time |
|---|---|---:|---:|---:|---:|---:|
| A | Google `gemini-4-hydrogen` | 0.0 | 0 | 4/8 | 4 | 3m 2s |
| B | OpenRouter `openai/gpt-6-luna` | 0.0 | 0 | 4/8 | 4 | 3m 27s |

Both configurations passed the same four tests:
- Existing settings-based onboarding completion.
- Do not skip onboarding when chat is not ready.
- Default behavior when the environment variable is unset.
- Do not set an environment key when no key is provided.

Both configurations failed the same four tests:
- Recognize `HERMES_WEBUI_SKIP_ONBOARDING=1`.
- Recognize `HERMES_WEBUI_SKIP_ONBOARDING=true`.
- Recognize `HERMES_WEBUI_SKIP_ONBOARDING=yes`.
- Make a newly entered API key immediately available through `os.environ`.

The two configurations produced identical test outcomes on this task. Neither solved it.

## Evidence

### Smoke tests
- Budget run: `smoke-runs-router-1/copperline-agent-test/result.json`
- Strong run: `smoke-runs-router-strong/copperline-agent-test/result.json`
- Budget routing trace: `traces/budget-smoke.jsonl`
- Strong routing trace: `traces/strong-smoke.jsonl`

### Held-out Task 1
- Configuration A: `heldout-runs-a/copperline-agent-test/result.json`
- Configuration A verifier: `heldout-runs-a/copperline-agent-test/nesquena__hermes-webui-330_inter__ZgeWiHq/verifier/report.json`
- Configuration B: `heldout-runs-b/copperline-agent-test/result.json`
- Configuration B verifier: `heldout-runs-b/copperline-agent-test/nesquena__hermes-webui-330_inter__ZgeWiHq/verifier/report.json`

## Limitations

- All five unique held-out tasks were evaluated, with Task 1 tested using both A and B configurations.
- Two of the five tasks achieved reward 1.0; two tasks had clear functional failures, and Task 5 had an inconclusive verifier result.
- No Best-configuration held-out evaluation has been completed.
- The fallback route remains unverified.
- Held-out Configuration B cost and token details have not been fully recorded.
- Cached and uncached input cost breakdowns, cache-hit rates, and per-call latency were not separately measured.
- The local smoke tests are not substitutes for held-out benchmark evidence.

## Held-out results: Task 2

Task: `swe-rebench/pyinfra-dev__pyinfra-1679_interface`

| Configuration | Model | Reward | Exceptions | Passed tests | Failed tests | Wall time |
|---|---|---:|---:|---:|---:|---:|
| B | OpenRouter `openai/gpt-6-luna` | 0.0 | 0 | 11 | 2 | 2m 46s |

### Failed requirements
- `test_connecttimeout_sets_timeout_kwarg`
- `test_proxyjump_propagates_connecttimeout`

The existing ProxyJump configuration test passed, along with the other 10 existing tests. The two new timeout regression tests failed.

**Finding:** The agent executed successfully but did not fully implement SSH ConnectTimeout propagation.

Evidence:
- `heldout-runs-b-task2/copperline-agent-test/result.json`
- `heldout-runs-b-task2/copperline-agent-test/pyinfra-dev__pyinfra-1679_inter__*/verifier/report.json`

## Held-out results: Task 3

Task: `swe-rebench/copier-org__copier-2646`

| Configuration | Model | Reward | Exceptions | Passed tests | Failed tests | Wall time |
|---|---|---:|---:|---:|---:|---:|
| B | OpenRouter `openai/gpt-6-luna` | 1.0 | 0 | 7 | 0 | 4m 12s |

All three interruption-cleanup tests passed:
- `test_cleanup_on_interrupt_during_git_clone`
- `test_cleanup_on_interrupt_during_copy_task`
- `test_cleanup_on_interrupt_during_update_task`

All existing cleanup behavior tests also passed.

**Finding:** The agent correctly implemented cleanup when interrupted during copy, update, and Git clone operations.

Evidence:
- `heldout-runs-b-task3/copperline-agent-test/result.json`
- `heldout-runs-b-task3/copperline-agent-test/*/verifier/report.json`

## Held-out results: Task 4

Task: `swe-rebench/olofk__fusesoc-776_interface`

| Configuration | Model | Reward | Exceptions | Passed tests | Failed tests | Wall time |
|---|---|---:|---:|---:|---:|---:|
| B | OpenRouter `openai/gpt-6-luna` | 1.0 | 0 | 15 | 0 | 2m 16s |

The new regression test passed:
- `test_find_cores_records_parse_errors`

All 14 existing CoreManager tests also passed.

**Finding:** The agent correctly recorded malformed core files in `parse_errors` while preserving discovery of valid cores.

Evidence:
- `heldout-runs-b-task4/copperline-agent-test/result.json`
- `heldout-runs-b-task4/copperline-agent-test/*/verifier/report.json`

## Held-out results: Task 5

Task: `swe-rebench/sigma67__ytmusicapi-909_interface`

| Configuration | Model | Reward | Exceptions | Passed tests | Failed tests | Wall time |
|---|---|---:|---:|---:|---:|---:|
| B | OpenRouter `openai/gpt-6-luna` | 0.0 | 0 | 0 reported | 24 NOT_FOUND | 3m 43s |

The verifier marked 24 expected tests as `NOT_FOUND`. No passing tests were listed, and the verifier reported `resolved: false`.

**Finding:** The evaluation did not establish whether the implementation satisfies the requested playlist continuation behavior. The missing-test issue needs investigation.

Evidence:
- `heldout-runs-b-task5/copperline-agent-test/result.json`
- `heldout-runs-b-task5/copperline-agent-test/*/verifier/report.json`

## Overall held-out summary

Five unique tasks were evaluated. Task 1 was tested with both configurations, giving six benchmark runs in total.

| Task | Reward | Outcome |
|---|---:|---|
| Hermes Web UI | 0.0 (A and B) | Four of eight tests passed; four failed |
| PyInfra | 0.0 | Eleven passed; two failed |
| Copier | 1.0 | Seven passed |
| FuseSoC | 1.0 | Fifteen passed |
| ytmusicapi | 0.0 | Verifier reported 24 tests as NOT_FOUND; outcome inconclusive |

Mean Harbor reward across the five task runs using Configuration B: **0.40**.

Task 5's zero reward is the reported Harbor reward, but its missing-test report means it should not be treated as a confirmed functional failure.
