/**
 * The only place the tool list is declared. drwho.me is closed: what stays are the tools that
 * work entirely inside the page and make no network request. Each needs
 * src/views/forms/<slug>.tsx and src/client/<slug>.ts.
 */
export type ToolGroup = "developer" | "email" | "connection";

export type Tool = {
  slug: string;
  name: string;
  summary: string;
  group: ToolGroup;
};

export const GROUPS: { id: ToolGroup; title: string }[] = [
  { id: "email", title: "Email" },
  { id: "connection", title: "Your connection" },
  { id: "developer", title: "Developer" },
];

export const tools: Tool[] = [
  {
    group: "email",
    slug: "spf-record-generator",
    name: "SPF generator",
    summary: "Build an SPF record and count its lookups.",
  },
  {
    group: "email",
    slug: "dmarc-record-generator",
    name: "DMARC generator",
    summary: "Build a DMARC record, with warnings.",
  },
  {
    group: "connection",
    slug: "user-agent",
    name: "User agent parser",
    summary: "Browser, system and device from a UA string.",
  },
  {
    group: "developer",
    slug: "base64",
    name: "Base64",
    summary: "Encode and decode, including base64url.",
  },
  {
    group: "developer",
    slug: "jwt",
    name: "JWT decoder",
    summary: "Read a token's header and claims. Nothing leaves the page.",
  },
  {
    group: "developer",
    slug: "json",
    name: "JSON formatter",
    summary: "Format, minify and validate.",
  },
  {
    group: "developer",
    slug: "url-codec",
    name: "URL encoder",
    summary: "Percent-encode and decode.",
  },
  { group: "developer", slug: "uuid", name: "UUID generator", summary: "Version 4 and version 7." },
];

export const findTool = (slug: string): Tool | undefined => tools.find((x) => x.slug === slug);

/** Position in the full list, shown as the entry number (01, 02, …). */
export const toolNumber = (slug: string): string =>
  String(tools.findIndex((x) => x.slug === slug) + 1).padStart(2, "0");
