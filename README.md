# Quote Router

Quote Router is an open agentic website for the Open Agentic Web Challenge. It demonstrates a browser based front agent that turns one plain language service request into comparable offers from independent provider agents.

## What it demonstrates

- A public `agent-manifest.json` and `quote_router.network.json` network description.
- A self contained browser runtime copied from the challenge's agentify-website runtime.
- Grounded page actions for reading the request state, requesting quotes, comparing offers, and preparing a booking.
- A confirmation boundary for the irreversible booking action.
- Visitor controlled model credentials: the site does not ship or proxy an API key.

## Local run

```sh
node serve.mjs
```

Open `http://127.0.0.1:8092/`.

The direct quote board works without a model key. To use the front agent, open **AI model settings** in the assistant panel and configure an OpenAI compatible, OpenRouter or Otari provider key in the browser.

## Public files

- `agent-manifest.json` identifies the public network and the front agent.
- `quote_router.network.json` describes the agents and their tools.
- `runtime/` is the browser runtime used to execute the network.
- `site-actions.js` exposes the page's grounded operations.

The current provider records are intentionally demo data. No payment, real booking or personal data storage is implemented.
