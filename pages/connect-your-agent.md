---
title: 'Connect your agent'
description: Point any MCP client at this registry. No account and no token.
weight: 1
menuTitle: 'Connect your agent'
metaDescription: 'Connect Claude Code, Cursor or VS Code to the public Handoff sandbox over MCP, with no sign-up.'
enabled: true
---

This is a public Handoff registry with a sample design system called Acme. Any MCP client can read it. You do not need an account or a token.

## The endpoint

```text
https://demo.handoff.com/api/mcp/
```

Keep the trailing slash. The endpoint uses Streamable HTTP over `POST`.

## Claude Code

```bash
claude mcp add --transport http handoff-sandbox https://demo.handoff.com/api/mcp/
```

## Cursor and VS Code

Add this server to `.cursor/mcp.json` or `.vscode/mcp.json`:

```json
{
  "servers": {
    "handoff-sandbox": { "type": "http", "url": "https://demo.handoff.com/api/mcp/" }
  }
}
```

The plug icon in the header also shows a ready-made config for each client.

## What the agent can do

- Find components with `handoff_search_components` and read one with `handoff_get_component`.
- Read a rendered state with `handoff_get_component_preview`, and the source with `handoff_get_component_source`.
- Read the tokens with `handoff_get_tokens`, and these pages with `handoff_search_pages` and `handoff_get_page`.
- Check a page before it writes the page, with `handoff_check_composition`.

All tools here are read-only. Nothing an agent does changes the registry.

## Limits

- 60 requests per minute from one address, and a daily cap for the whole sandbox.
- Over a limit, the server answers `429` with `Retry-After`.
- Writing (saving custom previews) needs an account. The sandbox does not offer sign-up.
