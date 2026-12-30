import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import Markdown from "react-markdown";
import gfm from "remark-gfm";
import raw from "rehype-raw";
import hljs from "highlight.js/lib/core";
import cpp from "highlight.js/lib/languages/cpp";
import "highlight.js/styles/github-dark.css";
import { guides } from "./catalog";
hljs.registerLanguage("cpp", cpp);
function Code({ node, children }) {
  const [status, set] = useState("Copy");
  const code = node.children[0]?.children?.[0]?.value;
  if (!code) return <pre>{children}</pre>;
  const highlight = /language-(cpp|c\+\+)/.test(children.props.className);
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      set("Copied");
    } catch {
      set("Select text to copy");
    }
    setTimeout(() => set("Copy"), 2000);
  }
  return (
    <div className="snippet">
      <button onClick={copy}>{status}</button>
      <pre>
        {highlight ? (
          <code
            dangerouslySetInnerHTML={{
              __html: hljs.highlight(code, { language: "cpp" }).value,
            }}
          />
        ) : (
          children
        )}
      </pre>
    </div>
  );
}
const components = {
  pre: Code,
  img: ({ src, alt }) => (
    <a href={src} target="_blank" rel="noreferrer">
      <img src={src} alt={alt || "Open full-size screenshot"} />
    </a>
  ),
  a: ({ href, children }) =>
    href?.startsWith("/") ? (
      <Link to={href}>{children}</Link>
    ) : (
      <a href={href}>{children}</a>
    ),
  table: ({ children }) => (
    <div className="table">
      <table>{children}</table>
    </div>
  ),
};
export default function Reader() {
  const { slug } = useParams();
  const [version, set] = useState("");
  const g = guides.find((x) => x.slug === slug || x.slug === "Docs---" + slug);
  if (!g) return <Navigate replace to="/docs" />;
  const parts = g.body.split(/(?=^## \[\d)/m);
  const versions = g.kind === "Changelog" ? parts.slice(1) : [];
  return (
    <div className="wrap reader">
      <aside>
        <Link to={g.kind === "Changelog" ? "/changelogs" : "/docs"}>
          ← {g.kind === "Changelog" ? "Changelogs" : "Documentation"}
        </Link>
        {g.plugin && (
          <Link to={"/plugins/" + g.plugin.id}>{g.plugin.name}</Link>
        )}
        {guides
          .filter((x) => x.plugin === g.plugin)
          .map((x) => (
            <Link className={x === g ? "selected" : ""} key={x.slug} to={x.url}>
              {x.kind === "Docs" ? "Guide" : x.kind || x.title}
            </Link>
          ))}
        {versions.length > 0 && (
          <select
            aria-label="Release version"
            value={version}
            onChange={(e) => set(e.target.value)}
          >
            <option value="">All versions</option>
            {versions.map((v, i) => (
              <option key={i} value={i + 1}>
                {v.match(/\[(.*?)\]/)[1]}
              </option>
            ))}
          </select>
        )}
      </aside>
      <article>
        {g.plugin?.retired && (
          <div className="notice">
            Archived guide · This plugin is retired. Version information
            reflects past releases.
          </div>
        )}
        <Markdown
          remarkPlugins={[gfm]}
          rehypePlugins={[raw]}
          components={components}
        >
          {version ? parts[0] + parts[version] : g.body}
        </Markdown>
        <Link to="/docs">← All documentation</Link>
      </article>
    </div>
  );
}
