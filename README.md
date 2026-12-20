# badge-style-registry

`badge-style-registry` is a static Vite app for maintaining approved marketing, compliance, feature, and system badge treatments.

## What v0.1.0 does

- Loads badge styles from a local JSON fixture
- Validates badge IDs, categories, statuses, colors, labels, usage notes, and do/don't guidance
- Shows a searchable registry with category filters
- Exports CSS color tokens for the visible badges
- Includes tests for validation, summary counts, filtering, and token output

## Project Layout

```text
src/badges.json       registry fixture
src/registry.ts       validation, filtering, summaries, token export
src/main.ts           Vite app rendering
tests/                Vitest coverage
examples/             expected token output fixture
```

## Usage

```bash
npm install
npm run dev
npm test
npm run build
```

The app can be deployed as static assets by running `npm run build` and serving `dist/` from Vercel or any static web server.

## Registry Shape

Each badge includes:

- `id`: lowercase kebab-case identifier
- `label`: display text
- `category`: `marketing`, `compliance`, `feature`, or `system`
- `status`: `approved`, `deprecated`, or `draft`
- `foreground`, `background`, `border`: six-digit hex colors
- `usage`: short usage guidance
- `do` and `dont`: approval guardrails

## Non-Goals

- No accounts, approvals, or database workflow in v0.1.0
- No badge image generation
- No brand governance system beyond a local registry fixture
