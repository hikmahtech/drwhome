import { CONTACT_EMAIL } from "../../content/closed";
import { Layout } from "../Layout";

export function About() {
  return (
    <Layout
      title="About — drwho.me"
      description="drwho.me is closed. What remains, and how to reach the owner."
      path="/about"
    >
      <header class="tool-head no-n">
        <div class="t">
          <span class="label">Who runs this</span>
          <h1>About drwho.me</h1>
          <p>drwho.me is run by Hikmah Technologies. The site is closed.</p>
        </div>
      </header>
      <div class="bench">
        <aside class="side">
          <span class="label">Contact</span>
          <ul>
            <li>{CONTACT_EMAIL}</li>
          </ul>
        </aside>
        <div class="main">
          <div class="prose">
            <h2>What remains</h2>
            <p>
              Lookups, reports and the MCP server are no longer served. The tools that work entirely
              inside the page, such as Base64, the JWT decoder and the SPF and DMARC generators,
              stay. They make no network request: what you type never leaves your browser.
            </p>
            <h2>Contact</h2>
            <p>Questions or anything else: {CONTACT_EMAIL}.</p>
          </div>
        </div>
      </div>
    </Layout>
  );
}
