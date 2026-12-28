# Open Agentic Web Challenge Submission

## Title

Agentic Quote Router

## Tagline

One service request, multiple provider quotes, and a user controlled booking boundary.

## Demo

https://yuanqi2026.github.io/agentic-quote-router/

## Repository

https://github.com/yuanqi2026/agentic-quote-router

## Description

Agentic Quote Router is a static, browser-first agent network for service quotes. A visitor enters one plain-language request for cleaning, HVAC, or plumbing. The front agent normalizes the request, asks three provider agents for offers, and presents comparable price, timing, and service details in one interface.

The site exposes a public `agent-manifest.json`, a network JSON description, a self-contained browser runtime, and four grounded website actions: `get_quote_state`, `request_quotes`, `compare_quotes`, and `book_provider`. Quote retrieval and comparison are reversible reads. Booking is marked irreversible and is held behind an explicit user confirmation boundary.

The demo provider records are intentionally local and synthetic. The site does not process payment, create a real booking, or store personal data. Model credentials are visitor controlled through the in-browser BYOK settings panel; no API key is shipped with the project.

## What is novel

- Provider agents are represented as discoverable network nodes rather than a single hard-coded result list.
- The website actions are grounded in the live page state and visible to the assistant runtime.
- The runtime keeps the irreversible booking boundary in the UI instead of silently executing it.
- The project is deployable as a static site with public protocol files and no agent server.

## Video

Record a two-minute maximum, real-person walkthrough showing one cleaning request, three quote cards, the connected website actions, the confirmation boundary, and the public manifest/network files. Use `VIDEO_SCRIPT_CN.md` as the Chinese script.

