# Repro: Turbopack fails fatally on node-pre-gyp packages without `napi_versions`

Minimal reproduction for [vercel/next.js#97538](https://github.com/vercel/next.js/issues/97538)
(fix proposed in [vercel/next.js#97539](https://github.com/vercel/next.js/pull/97539)).

## Steps

```bash
npm install
npm run build   # or: npx next build
```

## Current behavior

`next build` (Turbopack) aborts with a fatal internal error while tracing `duckdb`'s
`package.json`:

```
FATAL: An unexpected Turbopack error occurred.
Error [TurbopackInternalError]: Failed to write app endpoint /page
- missing field `napi_versions` at line 17 column 3
    at binary
      13 |   "binary": {
      14 |     "module_name": "duckdb",
      15 |     "module_path": "./lib/binding/",
      16 |     "host": "https://npm.duckdb.org/duckdb"
```

Last reproduced with `next 16.3.1-canary.25` and `duckdb 1.4.4` (2026-08-20).

## Expected behavior

The build succeeds. `napi_versions` is an optional field in node-pre-gyp's `binary`
config — it only drives the `{napi_build_version}` substitution for N-API builds.
`duckdb`'s config is valid, and `next build --webpack` handles it fine.

## Notes

- The only relevant code is `app/api/duckdb/route.ts`, which imports `duckdb` from a
  server route so Turbopack traces the native module.
- Workaround: `next build --webpack`.
