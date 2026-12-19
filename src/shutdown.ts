/**
 * drwho.me was shut down on 2026-12-20 (the owner's decision), keeping only the site: the free
 * tools in the browser and the pages around them. The hosted MCP endpoint is closed, and so are
 * the paid Domain Posture products this site used to point at (monitoring, evidence packs).
 *
 * A constant, not an env switch, so the pages and the endpoint can never disagree. Bringing the
 * MCP server back is a code change.
 */
export function closed(): boolean {
  return true;
}

export const MCP_CLOSED_MESSAGE =
  "The drwho.me MCP server was closed on 20 December 2026 and no longer answers tool calls. The same tools stay free in a browser at https://drwho.me/tools.";

export const PAID_CLOSED_MESSAGE =
  "Domain Posture stopped selling on 20 December 2026. Scheduled monitoring and evidence packs are no longer offered.";
