import { tools } from "../../content/tools";
import { Layout } from "../Layout";
import { ToolList } from "../ToolList";

export function Tools() {
  return (
    <Layout
      title="All tools — drwho.me"
      description="The free tools that remain on drwho.me. Each runs entirely in your browser."
      path="/tools"
    >
      <header class="tool-head">
        <div class="n" aria-hidden="true">
          {tools.length}
        </div>
        <div class="t">
          <span class="label">No account, no sign-up</span>
          <h1>All tools</h1>
          <p>Every tool here runs in your browser, so nothing you type reaches our server.</p>
        </div>
      </header>
      <div class="rule-top">
        <ToolList />
      </div>
    </Layout>
  );
}
