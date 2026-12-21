import { tools } from "../content/tools";
import { Layout } from "./Layout";
import { ToolList } from "./ToolList";

export function Home() {
  return (
    <Layout
      title="drwho.me — free developer tools that run in your browser"
      description="Free developer and email-record tools that run entirely in your browser."
      path="/"
    >
      <section class="lede">
        <h1>Free tools that run in your page.</h1>
        <p>Everything left here runs in your browser. Nothing you type is sent anywhere.</p>
        <div class="count">
          <b>{tools.length}</b>
          <span class="label">tools, no account</span>
        </div>
      </section>
      <ToolList />
    </Layout>
  );
}
