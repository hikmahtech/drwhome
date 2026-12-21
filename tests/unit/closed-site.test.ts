import { describe, expect, it } from "vitest";
import { app } from "../../src/app";
import { CLOSED_NOTICE, CONTACT_EMAIL } from "../../src/content/closed";
import { tools } from "../../src/content/tools";

const get = (path: string) => app.request(path);

const KEPT = ["/", "/tools", ...tools.map((t) => `/tools/${t.slug}`), "/about", "/privacy"];

/** Internal addresses a page points at: <a href>, <link href>, <script src>. */
function internalLinks(html: string): string[] {
  const found = new Set<string>();
  for (const m of html.matchAll(/\b(?:href|src)="(\/[^"/][^"]*|\/)"/g)) found.add(m[1] as string);
  return [...found];
}

describe("sitemap", () => {
  it("lists only addresses that answer 200", async () => {
    const xml = await (await get("/sitemap.xml")).text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1] as string);
    expect(locs.length).toBeGreaterThan(0);
    for (const loc of locs) {
      const path = new URL(loc).pathname;
      expect((await get(path)).status, loc).toBe(200);
    }
  });
});

describe("kept pages", () => {
  it.each(KEPT)("%s answers 200 with the closed strip", async (path) => {
    const res = await get(path);
    expect(res.status).toBe(200);
    expect(await res.text()).toContain(CLOSED_NOTICE);
  });

  it("every internal link on a kept page answers 200, and none leaves for Domain Posture", async () => {
    for (const path of KEPT) {
      const html = await (await get(path)).text();
      expect(html, path).not.toMatch(/domainposture/i);
      for (const link of internalLinks(html)) {
        // /js and /fonts are produced by `pnpm build`, which unit tests do not run.
        if (link.startsWith("/js/") || link.startsWith("/fonts/")) continue;
        expect((await get(link)).status, `${path} -> ${link}`).toBe(200);
      }
    }
  });

  it("serves /healthz, robots.txt and llms.txt", async () => {
    for (const path of ["/healthz", "/robots.txt", "/llms.txt"]) {
      expect((await get(path)).status, path).toBe(200);
    }
  });
});

describe("removed addresses", () => {
  const removed: [string, string][] = [
    ["GET", "/tools/spf-checker"],
    ["GET", "/tools/ip"],
    ["GET", "/tools/ip-lookup"],
    ["GET", "/tools/headers"],
    ["GET", "/tools/dns"],
    ["GET", "/api/v1/check/spf?domain=example.com"],
    ["GET", "/domain-report"],
    ["GET", "/monitoring"],
    ["GET", "/go/report"],
    ["GET", "/mcp"],
    ["POST", "/mcp/mcp"],
    ["GET", "/server.json"],
    ["GET", "/glama.json"],
    ["GET", "/.well-known/mcp-registry-auth"],
    ["GET", "/pricing"],
    ["GET", "/verify/abc"],
    ["GET", "/no/such/page"],
  ];

  it.each(removed)("%s %s answers 404, the closed page, no redirect", async (method, path) => {
    const res = await app.request(path, { method });
    expect(res.status).toBe(404);
    expect(res.headers.get("location")).toBeNull();
    const html = await res.text();
    expect(html).toContain(CLOSED_NOTICE);
    expect(html).toContain(CONTACT_EMAIL);
  });
});

describe("no redirect to or from Domain Posture", () => {
  it("does not redirect a www.drwho.me request anywhere but the apex", async () => {
    const res = await app.request("/x", { headers: { host: "www.drwho.me" } });
    expect(res.headers.get("location")).toBe("https://drwho.me/x");
  });
});
