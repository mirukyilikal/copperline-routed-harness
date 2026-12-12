# Copperline Model Router

A Pi virtual-model extension that routes coding tasks between a budget model and a stronger model based on task complexity.

## Models

| Tier | Provider | Model |
|---|---|---|
| Budget | OpenRouter | openai/gpt-6-luna |
| Strong | Google | gemini-4-hydrogen |

Virtual model: `copperline/auto`.

## Requirements

- Harbor 0.28.0
- Pi coding agent 1.9.1
- Node.js 22
- Docker
- Python environment supported by Harbor
- Provider credentials configured locally

## Installation

Pi is pinned in `docker/Dockerfile`:

`npm install -g @earendil-works/pi-coding-agent@1.9.1`

The extension is `extension/copperline-router.ts`. The Harbor adapter is `copperline_pi.py`. Pi configuration is in `config/`.

## Run local smoke tests

Routine route:

`PYTHONPATH="$PWD" harbor run --config config/harbor-test.yaml --path smoke-task/copperline-smoke --env-file .env --n-concurrent 1 --jobs-dir smoke-runs-router-1 --yes`

Strong route:

`PYTHONPATH="$PWD" harbor run --config config/harbor-test.yaml --path smoke-task/copperline-strong-smoke --env-file .env --n-concurrent 1 --jobs-dir smoke-runs-router-strong --yes`

Create `.env` locally with provider credentials. Never commit or share it.

## Routing behavior

- Routine requests start on the budget model.
- Complex or sensitive requests start on the strong model.
- Tool continuations keep the previously selected physical model.
- Retry after a budget-model failure is designed to escalate to the strong model.

The retry-escalation path has not been verified end to end.

## Verified smoke tests

Two Harbor smoke tests passed with reward 1.0:
- Routine request: OpenRouter GPT-6 Luna.
- Debugging request: Google Gemini 4 Hydrogen.

These are smoke tests, not held-out benchmark results.

## Held-out evaluation

Five unique SWE-bench tasks were evaluated. Task 1 was tested with both configurations, giving six runs.

Configuration B (OpenRouter GPT-6 Luna):
- Copier: reward 1.0; 7 tests passed.
- FuseSoC: reward 1.0; 15 tests passed.
- Hermes Web UI: reward 0.0; 4 of 8 tests passed.
- PyInfra: reward 0.0; 11 passed and 2 failed.
- ytmusicapi: reward 0.0; verifier reported 24 tests as NOT_FOUND, so the outcome is inconclusive.

Mean Harbor reward across the five Configuration B task runs: 0.40. This is not a confirmed functional success rate because the ytmusicapi verifier result is inconclusive.

Limitations: fallback escalation has not been verified end to end; no task-specific pre-evaluation probabilities were recorded for these five tasks; and no controlled comparison establishes that routing improves quality or reduces cost.

See `RESULTS.md`, `FAILURES.md`, `KNOWN_GAPS.md`, and `PREDICTIONS.md` for detailed evidence and limitations.

See `DESIGN.md`, `POLICY.md`, `policy/routing-policy.yaml`, and `traces/`.

## Implementation

- `extension/copperline-router.ts`: routing logic.
- `copperline_pi.py`: Harbor-to-Pi adapter.
- `config/`: Pi and Harbor configuration.
- `policy/routing-policy.yaml`: versioned routing policy.

Repository: https://github.com/mirukyilikal/copperline-routed-harness

Author: Miruk Yilikal
