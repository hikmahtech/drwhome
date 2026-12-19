import { describe, expect, it, vi } from "vitest";

// tests/setup.ts mocks this module open for the other suites. Here the real one runs.
vi.unmock("../../src/shutdown");

import { app } from "../../src/app";

const get = (path: string) => app.request(`http://drwho.me${path}`);

describe("shut down, site kept (2026-12-20)", () => {
  it("POST /mcp/mcp answers 410 with a JSON-RPC error, for initialize and for a tool call", async () => {
    for (const body of [
      { jsonrpc: "2.0", id: 1, method: "initialize", params: {} },
      {
        jsonrpc: "2.0",
        id: 2,
        method: "tools/call",
        params: { name: "base64_encode", arguments: { text: "x" } },
      },
    ]) {
      const res = await app.request("http://drwho.me/mcp/mcp", {
        method: "POST",
        headers: { "content-type": "application/json", accept: "application/json" },
        body: JSON.stringify(body),
      });
      expect(res.status).toBe(410);
      const json = (await res.json()) as { error: { message: string }; result?: unknown };
      expect(json.error.message).toContain("closed on 20 December 2026");
      expect(json.result).toBeUndefined();
    }
  });

  it("/mcp says the server is closed and shows no endpoint to connect to", async () => {
    const html = await (await get("/mcp")).text();
    expect(html).toContain("The MCP server is closed");
    expect(html).not.toContain("claude mcp add");
  });

  it("the home page, the navigation and llms.txt no longer offer an MCP server", async () => {
    const home = await (await get("/")).text();
    expect(home).not.toContain("free MCP server");
    expect(home).not.toContain('href="/mcp"');
    const llms = await (await get("/llms.txt")).text();
    expect(llms).not.toContain("60 tool calls an hour");
    expect(llms).toContain("closed on 20 December 2026");
  });

  it("/monitoring says the paid products are no longer offered and links to no checkout", async () => {
    const html = await (await get("/monitoring")).text();
    expect(html).toContain("no longer offered");
    expect(html).not.toContain("/go/monitoring");
  });

  it("the free tools still answer", async () => {
    expect((await get("/tools")).status).toBe(200);
    expect((await get("/tools/base64")).status).toBe(200);
  });
});
