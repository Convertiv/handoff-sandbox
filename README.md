# Handoff sandbox

The public Handoff registry at **https://demo.handoff.com**. It holds a sample design system, Acme: seven landing-page blocks in plain React and CSS. Anyone can browse it, and any MCP client can connect to it without an account or a token.

```bash
claude mcp add --transport http handoff-sandbox https://demo.handoff.com/api/mcp/
```

## Layout

```text
components/<id>/      the block (<Name>.tsx) and its declaration (<id>.handoff.ts)
styles/               base tokens and one stylesheet per block, loaded by main.scss
pages/                the docs pages: "Connect your agent" and "Try the loop"
handoff.config.ts     workspace config
handoff.config.registry.ts   registry profile: anonymous MCP reads, Neon database
vendor/               the handoff-app 2.3 build the sandbox runs (see below)
```

## Run it locally

```bash
npm install
npm run start        # http://localhost:3000
```

## Deploy

Vercel builds `main` with `npm run build:registry`. The host needs:

| Variable | Purpose |
| --- | --- |
| `SANDBOX_DATABASE_URL` | Postgres connection string |
| `AUTH_SECRET` | Session secret, 32 characters or more |
| `AUTH_URL` | `https://demo.handoff.com` |
| `HANDOFF_ANONYMOUS_DISABLED` | Set to `true` to pause anonymous MCP access |

Run `npm run db:migrate` against the database before a deploy that changes the handoff-app version. Publish content with `npm run publish:registry` and a registry token in `HANDOFF_REGISTRY_URL` and `HANDOFF_REGISTRY_ACCESS_TOKEN`.

## The vendored handoff-app

`vendor/handoff-app-2.3.0-1-sandbox.tgz` is handoff-app 2.3.0-1 with two pull requests that are not released yet: anonymous read-only MCP (Convertiv/handoff-app#277) and `handoff_check_composition` (Convertiv/handoff-app#278). When 2.3.0 ships with them, replace the `file:` dependency with `handoff-app@^2.3.0` and delete `vendor/`.

## License

MIT. The sample content is fictional.
