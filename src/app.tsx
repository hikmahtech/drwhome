import { serveStatic } from "@hono/node-server/serve-static";
import { Hono } from "hono";
import { contextStorage } from "hono/context-storage";
import { secureHeaders } from "hono/secure-headers";
import { findTool } from "./content/tools";
import { site } from "./routes/site";
import { Home } from "./views/Home";
import { ToolPage } from "./views/ToolPage";
import { NotFound } from "./views/site/NotFound";

export const app = new Hono<{ Variables: { consentAsk?: boolean } }>();

// Lets a view read the current request (Layout needs the visitor's country for consent).
app.use(contextStorage());

// One canonical host. www serves nothing itself, so the two never compete in search results.
app.use(async (c, next) => {
  const url = new URL(c.req.url);
  const host = c.req.header("host")?.toLowerCase().split(":")[0];
  if (host === "www.drwho.me")
    return c.redirect(`https://drwho.me${url.pathname}${url.search}`, 308);
  return next();
});

// Google Analytics hosts are allowed only when a measurement id is configured.
const GA = Boolean(process.env.GA_MEASUREMENT_ID);
const GA_SCRIPT = GA ? ["https://www.googletagmanager.com"] : [];
// Not allowed on purpose: www.google.com. The Google tag also tries an ad-side ping there
// (Google Signals is off on the property and in the tag, it still tries). The policy blocks it;
// the cost is one line of console noise, and the analytics hits are unaffected.

// Cloudflare injects its cookieless Web Analytics beacon at the edge. Without these two hosts
// the policy blocks it and every page logs an error.
const CF_BEACON_SCRIPT = "https://static.cloudflareinsights.com";
const CF_BEACON_CONNECT = "https://cloudflareinsights.com";
const GA_CONNECT = GA
  ? [
      "https://www.google-analytics.com",
      "https://*.google-analytics.com",
      "https://*.analytics.google.com",
      "https://www.googletagmanager.com",
    ]
  : [];

app.use(
  secureHeaders({
    // Strict on purpose.
    contentSecurityPolicy: {
      defaultSrc: ["'none'"],
      scriptSrc: ["'self'", CF_BEACON_SCRIPT, ...GA_SCRIPT],
      styleSrc: ["'self'"],
      fontSrc: ["'self'"],
      imgSrc: ["'self'", "data:", ...GA_SCRIPT],
      // The tools make no request of their own: only analytics beacons may connect out.
      connectSrc: ["'self'", CF_BEACON_CONNECT, ...GA_CONNECT],
      formAction: ["'self'"],
      baseUri: ["'none'"],
      frameAncestors: ["'none'"],
    },
    // No includeSubDomains or preload: other drwho.me hosts (app.drwho.me) are not this app's to bind.
    strictTransportSecurity: "max-age=31536000",
    referrerPolicy: "strict-origin-when-cross-origin",
    // The site uses none of these. Only the copy buttons need the clipboard.
    permissionsPolicy: {
      camera: [],
      microphone: [],
      geolocation: [],
      payment: [],
      usb: [],
      clipboardWrite: ["self"],
    },
  }),
);

app.get("/healthz", (c) => c.text("ok"));
app.use("/css/*", serveStatic({ root: "./public" }));
app.use("/js/*", serveStatic({ root: "./public" }));
app.use("/fonts/*", serveStatic({ root: "./public" }));
app.use("/icon.svg", serveStatic({ root: "./public" }));
app.get("/favicon.ico", serveStatic({ path: "./public/icon.svg" }));

app.get("/", (c) => c.html(<Home />));
app.route("/", site);

app.get("/tools/:slug", (c, next) => {
  const tool = findTool(c.req.param("slug"));
  if (!tool) return next();
  // Static HTML with no per-request state: let the CDN serve it from the edge. max-age=0 keeps
  // it out of browser caches; the consentAsk flag makes Layout ask everyone on cached pages,
  // because a shared cache must never hold a consent default derived from one visitor's geo.
  c.header("cache-control", "public, max-age=0, s-maxage=1800");
  c.set("consentAsk", true);
  return c.html(<ToolPage tool={tool} />);
});

// Every address this site does not serve answers the closed page. No redirects.
app.notFound((c) => c.html(<NotFound path="/" />, 404));
app.onError((_err, c) => c.html(<NotFound path="/" />, 500));
