# KinkedIn

The professional network that's honest about it. Paste your last 3 LinkedIn-style posts and get diagnosed with your **corporate kink** — a satirical archetype based on the workplace jargon and energy in your writing (Hustle Dominant, Synergy Fetishist, Humble-Brag Submissive, and more).

Everything runs client-side: posts are analyzed in the browser with a keyword-scoring heuristic and never sent anywhere.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Stack

React + TypeScript + Vite, no UI framework — hand-rolled dark theme in `src/styles.css`. Archetype data lives in `src/lib/archetypes.ts`, scoring logic in `src/lib/diagnose.ts`.
