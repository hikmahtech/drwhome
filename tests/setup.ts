import { vi } from "vitest";

// The site is closed in production (src/shutdown.ts). The suites written while the MCP server
// was open still describe that code, so they run with it open; the closed behaviour is pinned
// in tests/unit/shutdown.test.ts, which unmocks this.
vi.mock("../src/shutdown", () => ({
  closed: () => false,
  MCP_CLOSED_MESSAGE: "closed",
  PAID_CLOSED_MESSAGE: "closed",
}));
