import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const manifest = readFileSync(".paas/app.yaml", "utf8");

describe(".paas/app.yaml", () => {
  it("declares no secrets: the closed site needs none", () => {
    expect(manifest).not.toMatch(/^\s*secrets\s*:/m);
  });

  it("carries no MCP registry proof", () => {
    expect(manifest).not.toMatch(/^\s*MCP_REGISTRY_AUTH\s*:/m);
  });
});
