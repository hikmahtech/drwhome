import { Layout } from "../Layout";

export function Privacy() {
  return (
    <Layout
      title="Privacy — drwho.me"
      description="What drwho.me does with what you type: nothing, it stays in your browser."
      path="/privacy"
    >
      <header class="tool-head no-n">
        <div class="t">
          <span class="label">Short and specific</span>
          <h1>Privacy</h1>
          <p>What happens when you use a tool on drwho.me.</p>
        </div>
      </header>
      <div class="bench">
        <aside class="side">
          <span class="label">In short</span>
          <ul>
            <li>No accounts.</li>
            <li>No lookups and no stored history.</li>
            <li>Text you type into a tool never leaves the page.</li>
          </ul>
        </aside>
        <div class="main">
          <div class="prose">
            <h2>Tools</h2>
            <p>
              Every tool left on drwho.me runs entirely in the page. The server makes no request on
              your behalf and receives nothing you type.
            </p>
            <h2>Analytics</h2>
            <p>
              The site may use Google Analytics (GA4) to count page views and which tool ran, never
              what you entered. For visitors in the EEA, the UK and Switzerland, this is off until
              you agree to it. Cloudflare also adds its Web Analytics script to the pages. It counts
              visits and page speed without cookies.
            </p>
            <h2>Hosting</h2>
            <p>drwho.me sits behind Cloudflare, which fronts and caches the site.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
