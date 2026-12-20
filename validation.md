# Validation

Validated locally on 2026-05-24 from the project folder.

## Commands Run

```bash
npm install
npm test
npm run lint
npm run build
node --experimental-strip-types --input-type=module -e "import badges from './src/badges.json' with { type: 'json' }; import { badgeToCssToken } from './src/registry.ts'; console.log(badges.map(badgeToCssToken).join('\n\n'));" > /tmp/badge-token-export.css
cmp -s /tmp/badge-token-export.css examples/expected-token-export.css && echo 'token export matches expected fixture'
```

## Evidence

- `npm install` completed with 44 audited packages and 0 vulnerabilities.
- `npm test` passed 1 test file and 5 tests.
- `npm run lint` completed `tsc --noEmit` with no TypeScript errors.
- `npm run build` completed `tsc && vite build` and produced static assets under `dist/`.
- The generated CSS token export matched `examples/expected-token-export.css`.

## Why This Demonstrates Correct Behavior

The tests validate the bundled registry fixture, summary counts, search/category filtering, failure messages, and token export. The build proves the Vite app can compile as static assets, and the fixture comparison proves the registry outputs the expected CSS token data for the sample badges.
