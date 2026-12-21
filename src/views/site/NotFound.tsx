import { CLOSED_NOTICE, CONTACT_EMAIL } from "../../content/closed";
import { Layout } from "../Layout";

/** The closed page: every address this site no longer serves answers this, with status 404. */
export function NotFound({ path }: { path: string }) {
  return (
    <Layout
      title="Closed — drwho.me"
      description="This page is not served. drwho.me is closed."
      path={path}
    >
      <header class="tool-head no-n">
        <div class="t">
          <h1>Not found</h1>
          <p>{CLOSED_NOTICE}</p>
        </div>
      </header>
      <p>Contact: {CONTACT_EMAIL}</p>
      <p>
        <a href="/">Home</a> · <a href="/tools">All tools</a>
      </p>
    </Layout>
  );
}
