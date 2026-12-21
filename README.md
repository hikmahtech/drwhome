# drwho.me

> **drwho.me closed on 20 December 2026.** Lookups, reports and the MCP server are no longer
> served: only the in-page tools remain (Base64, JWT decoder, JSON formatter, URL encoder, UUID
> generator, user agent parser, SPF and DMARC record generators). They make no network request.
> Every other address answers a closed 404 page. The site needs no secret and makes no outbound
> request from the server.

## Run it

```sh
pnpm install
pnpm build      # bundles the browser scripts and copies the fonts
pnpm start      # http://localhost:3000
pnpm test
```

## Layout

```
src/app.tsx          the server: headers, static files, home, tool pages, closed 404
src/routes/site.tsx  /tools, /about, /privacy, robots.txt, sitemap.xml, llms.txt
src/content/         the tool list and the closed notice
src/views/           pages; src/views/forms/<slug>.tsx holds each tool's form
src/client/          one browser script per tool (and analytics)
src/lib/             pure logic for the tools
.paas/app.yaml       koyracloud manifest: no `secrets:` (a test fails if one appears)
```

Configuration is in `.env.example`; `GA_MEASUREMENT_ID` (public) is the only setting that matters.

## Licence

MIT.
