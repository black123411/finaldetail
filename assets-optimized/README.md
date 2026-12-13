# Optimized binary assets

Binary images that replace the oversized originals in `public/` are stored here as base64 text
(`<path-under-dist>.b64`) so they can travel through text-only tooling without corruption.

`scripts/apply-optimized-assets.mjs` runs as part of `npm run build` (postbuild) and decodes every file
into `dist/` at the same relative path, overwriting the larger original that Vite copied from `public/`.

To refresh an asset: `base64 -w0 new-file > assets-optimized/<path>.b64`.
