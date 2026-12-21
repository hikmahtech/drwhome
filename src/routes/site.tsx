import { Hono } from "hono";
import { CLOSED_NOTICE } from "../content/closed";
import { tools } from "../content/tools";
import { SITE } from "../views/Layout";
import { About } from "../views/site/About";
import { Privacy } from "../views/site/Privacy";
import { Tools } from "../views/site/Tools";

export const site = new Hono();

site.get("/tools", (c) => c.html(<Tools />));
site.get("/about", (c) => c.html(<About />));
site.get("/privacy", (c) => c.html(<Privacy />));

site.get("/robots.txt", (c) => {
  c.header("content-type", "text/plain; charset=utf-8");
  return c.body(["User-agent: *", "Allow: /", `Sitemap: ${SITE}/sitemap.xml`, ""].join("\n"));
});

/** W3C date formats sitemaps allow: YYYY-MM-DD or a full ISO 8601 datetime. */
const W3C_DATE =
  /^\d{4}-\d{2}-\d{2}$|^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?(Z|[+-]\d{2}:\d{2})$/;

/** Last deployment date for every URL, set by the deploy (see Dockerfile.web). Absent or invalid means no <lastmod>. */
function lastmod(): string | undefined {
  const v = process.env.SITEMAP_LASTMOD;
  return v && W3C_DATE.test(v) ? v : undefined;
}

/** Generated from the tool list, never typed by hand. */
site.get("/sitemap.xml", (c) => {
  const paths = ["/", "/tools", ...tools.map((t) => `/tools/${t.slug}`), "/about", "/privacy"];
  const mod = lastmod();
  const urls = paths
    .map((p) => `  <url><loc>${SITE}${p}</loc>${mod ? `<lastmod>${mod}</lastmod>` : ""}</url>`)
    .join("\n");
  c.header("content-type", "application/xml; charset=utf-8");
  return c.body(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
  );
});

/** llms.txt convention: an H1, a blockquote summary, then link sections. Plain text, not HTML. */
site.get("/llms.txt", (c) => {
  const lines = [
    "# drwho.me",
    "",
    `> ${CLOSED_NOTICE}`,
    "",
    "## Tools",
    "",
    ...tools.map((t) => `- [${t.name}](${SITE}/tools/${t.slug}): ${t.summary}`),
    "",
  ];
  c.header("content-type", "text/plain; charset=utf-8");
  return c.body(lines.join("\n"));
});
