import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/unit/**/*.test.ts"],
    // Runs the suites written while the MCP server was open with src/shutdown.ts mocked open.
    setupFiles: ["./tests/setup.ts"],
    // Restore stubbed globals (fetch) after every test so one file cannot leak into the next.
    unstubGlobals: true,
    restoreMocks: true,
  },
});
