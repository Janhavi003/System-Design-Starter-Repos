# AI Integration Proof Slice — Severity Suggestion

This proof slice demonstrates a safe AI integration from end to end.

## Safety boundary

- `buildContext()` controls exactly what the model can see.
- Private fields such as `reporterEmail` and `internalToken` are never included.
- `isValid()` validates the model response before it is trusted.
- `fallback()` sends invalid or failed model responses to manual review.
- The AI suggestion is not applied automatically. `incident.currentSeverity` changes only at the explicit human approval step.

## Run

```bash
node index.js
```

No install and no API key are required.

## Test all paths

Change `MODE` near the top of `index.js`:

- `valid` — valid AI suggestion; human approval changes `MEDIUM` to `HIGH`.
- `badEnum` — invalid `URGENT` severity; validation rejects it and fallback keeps the real severity unchanged.
- `failed` — model returns `null`; fallback keeps the real severity unchanged.

## Assignment requirements covered

1. Clear model/app boundary.
2. Model output validation.
3. Fallback for failure or invalid output.
4. AI output kept separate from real data until explicit human approval.
