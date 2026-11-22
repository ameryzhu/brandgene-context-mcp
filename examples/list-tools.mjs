// Node.js 20+ example. Discovery is public. Reading saved records requires OAuth.
const endpoint = "https://brandgene.io/api/mcp/brandgene";
const response = await fetch(endpoint, {
  method: "POST",
  headers: {
    Accept: "application/json, text/event-stream",
    "Content-Type": "application/json",
    "MCP-Protocol-Version": "2025-11-25",
  },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list" }),
  signal: AbortSignal.timeout(10_000),
});

if (!response.ok) throw new Error(`Tool discovery failed with HTTP ${response.status}`);
const { result, error } = await response.json();
if (error || !Array.isArray(result?.tools)) throw new Error(error?.message ?? "No tools returned.");

for (const tool of result.tools) {
  console.log(`${tool.name} — ${tool.description}`);
}
