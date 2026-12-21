import { type Tool, toolNumber, tools } from "../content/tools";
import { Layout } from "./Layout";
import { forms } from "./load";

export function ToolPage({ tool }: { tool: Tool }) {
  const related = tools.filter((x) => x.group === tool.group && x.slug !== tool.slug);
  const Form = forms.get(tool.slug);

  return (
    <Layout
      title={`${tool.name} — drwho.me`}
      description={tool.summary}
      path={`/tools/${tool.slug}`}
      script={tool.slug}
    >
      <header class="tool-head">
        <div class="n" aria-hidden="true">
          {toolNumber(tool.slug)}
        </div>
        <div class="t">
          <span class="label">Runs in your browser</span>
          <h1>{tool.name}</h1>
          <p>{tool.summary}</p>
        </div>
      </header>
      <div class="bench">
        <aside class="side">
          {related.length > 0 ? (
            <>
              <span class="label">Related</span>
              <ul>
                {related.map((x) => (
                  <li>
                    <a href={`/tools/${x.slug}`}>{x.name}</a>
                  </li>
                ))}
              </ul>
            </>
          ) : null}
        </aside>
        <div class="main">{Form ? <Form /> : null}</div>
      </div>
    </Layout>
  );
}
