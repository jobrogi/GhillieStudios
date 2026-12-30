import { useState, useEffect } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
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
  const [params, setParams] = useSearchParams();
  const section = params.get("section") || "";
  const g = guides.find((x) => x.slug === slug || x.slug === "Docs---" + slug);
  useEffect(() => {
    if (!section) return;
    const target = Array.from(document.querySelectorAll("article h2")).find(
      (el) => el.textContent.trim() === section,
    );
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  }, [section, g]);
  if (!g)
    return (
      <section className="wrap page">
        <h1>Guide not found</h1>
        <Link className="inline" to="/docs">
          Browse documentation →
        </Link>
      </section>
    );
  const version = g.versions.indexOf(params.get("version")) + 1;
  const logs = g.kind === "Changelog";
  const index = logs ? "/changelogs" : "/docs";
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
            <Link
              aria-current={x === g ? "page" : undefined}
              className={x === g ? "selected" : ""}
              key={x.slug}
              to={x.url}
            >
              {x.kind === "Docs" ? "Guide" : x.kind || x.title}
            </Link>
          ))}
        {versions.length > 0 && (
          <select
            aria-label="Release version"
            value={g.versions[version - 1] || ""}
            onChange={(e) => {
              setParams(e.target.value ? { version: e.target.value } : {});
              window.scrollTo(0, 0);
            }}
          >
            <option value="">All versions</option>
            {g.versions.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        )}
        {!logs && g.sections.length > 1 && (
          <select
            aria-label="Jump to section"
            value={section}
            onChange={(e) => {
              setParams(e.target.value ? { section: e.target.value } : {});
              if (!e.target.value) window.scrollTo(0, 0);
            }}
          >
            <option value="">Jump to section</option>
            {g.sections.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        )}
      </aside>
      <article>
        <Markdown
          remarkPlugins={[gfm]}
          rehypePlugins={[raw]}
          components={components}
        >
          {version ? parts[0] + parts[version] : g.body}
        </Markdown>
        <div className="endlinks">
          <Link to={index}>← All {logs ? "changelogs" : "documentation"}</Link>
          <button
            onClick={() => {
              setParams(
                logs && version ? { version: g.versions[version - 1] } : {},
                { replace: true },
              );
              document.querySelector("main").focus();
              window.scrollTo(0, 0);
            }}
          >
            Back to top ↑
          </button>
        </div>
      </article>
    </div>
  );
}
