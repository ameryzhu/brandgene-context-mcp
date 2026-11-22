# BrandGene Context MCP

Bring your saved brand guidelines, products, campaigns, and linked assets into an AI conversation. The connector uses BrandGene's hosted service and requires a BrandGene account.

[Connect BrandGene to ChatGPT or Codex](https://brandgene.io/brandgene-mcp)

## Connect

**ChatGPT** — Install BrandGene Context from the public directory once listed, or add the remote MCP URL in a workspace that supports custom MCP connections. When asked to connect, sign in on BrandGene and approve read access.

**Codex CLI** — Add the hosted MCP server and sign in through the browser.

```sh
codex mcp add brandgene-context --url https://brandgene.io/api/mcp/brandgene
codex mcp login brandgene-context
```

For staging, use the staging origin in place of `https://brandgene.io`. Check deployment availability before connecting. GitHub hosts the connector package, and BrandGene hosts your data and the MCP endpoint.

## Inspect the tools

Run this example with Node.js 20 or later to see which tools the hosted server currently exposes.

```sh
node examples/list-tools.mjs
```

[Example tool calls and responses](examples/tool-calls.json) use fictional records. An authenticated client can read records saved to its connected BrandGene account.

## Try it

> Find my BrandGene campaign named Spring Launch. Use its saved audience, creative direction, and reference assets to draft three ads for its selected channels.

| Tool | Returns |
| --- | --- |
| `get_brand_context` | Brand voice, guidelines, colors, logo, and reference images |
| `get_product_context` | Product description, selling points, prices, purchase URL, and images |
| `get_campaign_context` | Campaign objective, audience, channels, selected angles, recent saved copy and assets, and linked product when present |

Pass `name` or `id` to select a record. With neither argument, the tool lists up to ten recent records. If the name matches multiple records, the tool returns candidates. Choose a candidate by ID to load its context. Asset references are HTTPS links. Manage or revoke the connector from [BrandGene connections](https://brandgene.io/api/mcp/brandgene/oauth/connections).

The connector configuration, tool definitions, and examples are available under the [MIT License](LICENSE). The BrandGene logo and marks remain BrandGene property.
