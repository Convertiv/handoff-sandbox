---
title: 'Try the loop'
description: Compose a page from approved blocks, check it, fix it.
weight: 2
menuTitle: 'Try the loop'
metaDescription: 'Ask an agent to compose a landing page from the Acme blocks and check it against their contracts.'
enabled: true
---

Handoff keeps a design system as a set of approved blocks, each with a contract: its props, their types and the allowed values. An agent should build from those blocks and check its work against the contracts before it writes code.

Connect your agent first. See [Connect your agent](/connect-your-agent/). Then give it this prompt:

```text
Using the handoff-sandbox MCP server, plan a landing page for a note-taking app
from the Acme blocks. Search the components, read each one you use, then check
the page with handoff_check_composition. Fix every issue it reports and check
again until it passes. Show me the final blocks and args.
```

## What a check returns

For each block, `handoff_check_composition` returns:

- `ok`: the block passes its contract.
- `issues`: an unknown component or preview, a missing required prop, a prop the component does not have, or a wrong type or value. Each issue names the path, for example `items.2.title`.
- `args`: the props as the component renders them, with the preview's values and your overrides.

A check calls no model and saves nothing, so you can run it as often as you like.

## Try a failing check

Ask the agent to check a `features` block with `columns: 5`. The contract allows 2, 3 or 4, so the check fails and says so. That is the loop: the contract catches the mistake before it reaches a page.
