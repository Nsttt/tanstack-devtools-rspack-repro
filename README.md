# tanstack-devtools-rspack-repro

Minimal repro for Rspack warning from older TanStack Devtools build.

## Versions

- `@tanstack/react-devtools@0.6.10` (resolves `@tanstack/devtools@0.6.14`)
- `@rsbuild/core@1.7.3`
- `@rsbuild/plugin-react@1.4.2`

## Repro

```bash
npm install
npm run build
```

Expected warning in build output:

```text
Critical dependency: Accessing import.meta directly is unsupported
```

Module/location from output:

```text
./node_modules/@tanstack/devtools/dist/chunk/TIXSQHXK.js
const meta = typeof import.meta !== "undefined" ? import.meta : null;
```
