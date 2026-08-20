# noddle-vite-test

Minimal Vite SPA for exercising a Noddle git deploy.

Railpack detects `vite.config.js` and `vite build`, then serves `dist` with Caddy. There is **no** `start` script on purpose: a custom start command disables SPA mode.

## Noddle fields

| Field | Value |
| --- | --- |
| Repository URL | `https://github.com/lucien-loua/noddle-vite-test` |
| Branch | `main` |
| Build path | _(empty)_ |
| Publish directory | `dist` |
| Build method | Railpack |

Public repo — HTTPS clone works without a token.
