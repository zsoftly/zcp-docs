# Vendored Scalar API Reference Bundle

This directory contains the self-hosted browser standalone build of `@scalar/api-reference` used to
render the ZSoftly Cloud API Reference at `/public-cloud/api/reference/` and
`/fr/public-cloud/api/reference/`.

- **Package**: `@scalar/api-reference`
- **Version**: `1.89.0`
- **Source file**: `dist/browser/standalone.js`
- **License**: MIT
- **SHA-256**: `022dce79c4b43771ac3cc1e2e258c6c6267eab683aaa00369e9a358aa7ba1ecd`

## Why This File Is Self-Hosted

The ZSoftly documentation portal enforces a strict Content Security Policy with no third-party
script, font, or CDN dependencies. Serving Scalar from `/vendor/scalar/scalar-standalone.js` keeps
the interactive API reference fully self-hosted, offline-capable, and pinned to a checksum-verified
release.

## Updating

1. Download the exact `@scalar/api-reference` tarball from the npm registry and verify its integrity
   hash.
2. Extract `package/dist/browser/standalone.js` to `public/vendor/scalar/scalar-standalone.js`.
3. Update the version and SHA-256 checksum in this README and in `public/third-party-notices.txt`.
4. Verify `/public-cloud/api/reference/` and `/fr/public-cloud/api/reference/` in light and dark
   themes with zero console or CSP errors.
