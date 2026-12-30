import { lazy, Suspense, useState, useEffect, useRef } from "react";
import {
  Link,
  Routes,
  Route,
  useLocation,
  useParams,
  useSearchParams,
} from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  Menu,
  X,
  Search,
  Mail,
  Copy,
  Check,
} from "lucide-react";
import { plugins, guides, guideFor, matchesSearch } from "./catalog";
const Reader = lazy(() => import("./Reader"));
const nav = {
  "/plugins": "Plugins",
  "/docs": "Documentation",
  ...(guides.some((g) => g.kind === "Changelog")
    ? { "/changelogs": "Changelogs" }
    : {}),
  "/about": "About",
};
function Brand() {
  return (
    <Link className="brand" to="/">
      <img
        width="36"
        height="40"
        src={import.meta.env.BASE_URL + "StudioLogo.png"}
        alt=""
      />
      Ghillie Studios
    </Link>
  );
}
function Header() {
  const { pathname } = useLocation();
  const [open, set] = useState(false);
  const toggle = useRef(null);
  const container = useRef(null);
  const current =
    guides.find((g) => g.url === pathname)?.kind === "Changelog"
      ? "/changelogs"
      : pathname === "/"
        ? "/plugins"
        : "/" + pathname.split("/")[1];
  useEffect(() => {
    if (!open) return;
    container.current.querySelector("nav a")?.focus();
    function dismiss(e) {
      if (!container.current?.contains(e.target)) set(false);
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);
  return (
    <header
      ref={container}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          set(false);
          toggle.current.focus();
        }
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest("a")) set(false);
        }}
      >
        <Brand />
        <button
          className="menu"
          ref={toggle}
          aria-controls="primary-nav"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>{" "}
        <nav id="primary-nav" aria-label="Main" className={open ? "open" : ""}>
          {Object.entries(nav).map(([url, label]) => (
            <Link
              key={url}
              to={url}
              aria-current={current === url ? "page" : undefined}
              className={current === url ? "active" : ""}
            >
              {label}
            </Link>
          ))}
        </nav>{" "}
        <Link className="btn small" to="/support">
          Get support <Mail />
        </Link>
      </div>
    </header>
  );
}
function Page({ title, lead, children, back }) {
  return (
    <section className="wrap page">
      {back}
      <h1>{title}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </section>
  );
}
function Filter({ query, setQuery, options, filter, setFilter, label }) {
  return (
    <div className="filters">
      <label>
        <Search />
        <input
          type="search"
          placeholder={"Search " + label}
          aria-label={"Search " + label}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </label>
      {options.length > 2 && (
        <select
          aria-label="Filter results"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          {options.map((o) => (
            <option key={o} value={o}>
              {o === "All"
                ? label === "plugins"
                  ? "All categories"
                  : "All plugins"
                : o}
            </option>
          ))}
        </select>
      )}
    </div>
  );
}
function Library({ type }) {
  const [urlParams, writeParams] = useSearchParams();
  // Keep keystrokes synchronous while the router transitions to the new URL.
  const [params, setDraft] = useState(urlParams);
  function setParams(next, options) {
    setDraft(new URLSearchParams(next));
    writeParams(next, options);
  }
  useEffect(() => {
    function restore() {
      setDraft(new URLSearchParams(window.location.hash.split("?")[1]));
    }
    window.addEventListener("popstate", restore);
    return () => window.removeEventListener("popstate", restore);
  }, []);
  const query = params.get("q") || "";

  function update(key, value) {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  }
  const setQuery = (value) => update("q", value);
  const setFilter = (value) => update("filter", value === "All" ? "" : value);
  const catalog = type === "/plugins",
    logs = type === "/changelogs";
  const list = catalog
    ? plugins
    : guides.filter((g) =>
        logs ? g.kind === "Changelog" : g.kind !== "Changelog",
      );
  const group = (item) =>
    catalog ? item.category : item.plugin?.name || "Getting started";
  const options = ["All", ...new Set(list.map(group))];
  const filter = options.includes(params.get("filter"))
    ? params.get("filter")
    : "All";
  const matches = list.filter(
    (item) =>
      (filter === "All" || group(item) === filter) &&
      matchesSearch(item, query),
  );
  const lead = catalog ? (
    <>
      We build editor tools, Blueprint libraries and gameplay systems for Unreal
      developers.{" "}
      <Link className="more" to="/about">
        About us <ArrowRight size={15} />
      </Link>
    </>
  ) : logs ? (
    "Select a plugin to review changes by version."
  ) : (
    "Search installation instructions and troubleshooting tips."
  );
  if (!list.length)
    return (
      <Page
        title={catalog ? "Unreal Engine 5 plugins" : "Changelogs"}
        lead={
          catalog
            ? lead
            : "Release notes will appear here when a plugin is published."
        }
      >
        {catalog && (
          <div className="availability">
            <Boxes size={23} />
            <span>No plugins are currently listed for sale.</span>
          </div>
        )}
        <section className="rows quick">
          <h2>Documentation</h2>
          <Link to="/docs/md/Docs---Installation">
            <BookOpen />
            <span>
              Installation guide
              <small>Find, install and enable a plugin in Unreal Engine.</small>
            </span>
            <ArrowRight />
          </Link>
          <Link to="/docs/md/Docs---FAQ">
            <BookOpen />
            <span>
              Frequently asked questions
              <small>
                Get help with purchases, missing content and engine upgrades.
              </small>
            </span>
            <ArrowRight />
          </Link>
        </section>
        <div className="actions">
          <Link className="btn" to="/support">
            <Mail />
            Contact the studio
          </Link>
        </div>
      </Page>
    );
  const sections = logs
    ? [["Release history", matches]]
    : [
        ["Getting started", matches.filter((g) => !g.plugin)],
        ["Plugin guides", matches.filter((g) => g.plugin)],
      ];
  return (
    <Page title={catalog ? "Unreal Engine 5 plugins" : nav[type]} lead={lead}>
      <Filter
        {...{ query, setQuery, filter, setFilter }}
        label={nav[type].toLowerCase()}
        options={options}
      />
      {!matches.length && (
        <p role="status">
          No matches.{" "}
          <button
            className="reset"
            onClick={() => setParams({}, { replace: true })}
          >
            Clear search and filters
          </button>
        </p>
      )}
      {catalog ? (
        <div className="catalog">
          {matches.map((p) => (
            <div className="product" key={p.id}>
              {p.thumbnail ? (
                <img src={p.thumbnail} alt="" />
              ) : (
                <div className="symbol">
                  <p.Icon size={25} strokeWidth={1.7} />
                </div>
              )}
              <div className="description">
                <h3>
                  <Link to={"/plugins/" + p.id}>{p.name}</Link>
                </h3>
                <p>{p.summary}</p>
              </div>
              <small>UE {p.engine}</small>
              <div className="links">
                <a className="btn primary" href={p.fab}>
                  View on Fab <ArrowUpRight />
                </a>
                <Link
                  className="guide"
                  aria-label={"Docs for " + p.name}
                  to={guideFor(p).url}
                >
                  <BookOpen size={17} />
                  Docs
                </Link>
                <Link
                  className="details"
                  aria-label={p.name + " details"}
                  to={"/plugins/" + p.id}
                >
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        sections.map(
          ([name, entries]) =>
            entries.length > 0 && (
              <section key={name} className="rows">
                <div className="heading">
                  <h2>{name}</h2>
                </div>{" "}
                {entries.map((g) => (
                  <Link
                    key={g.slug}
                    to={
                      logs && g.versions.includes(query.trim())
                        ? g.url + "?version=" + query.trim()
                        : g.url
                    }
                  >
                    <BookOpen />
                    <span>{logs ? g.plugin.name : g.title}</span>
                    {logs && g.versions.length > 0 && (
                      <code>v{g.versions[0]}</code>
                    )}

                    <ArrowRight />
                  </Link>
                ))}
              </section>
            ),
        )
      )}
    </Page>
  );
}
function Product() {
  const { id } = useParams();
  const p = plugins.find((x) => x.id === id);
  if (!p) return <Missing />;
  const guide = guideFor(p);
  const history = guideFor(p, "Changelog");
  return (
    <Page
      title={p.name}
      lead={p.summary}
      back={
        <Link to="/plugins" className="back">
          ← All plugins
        </Link>
      }
    >
      <p>
        {p.category} · UE {p.engine}
        {history?.versions.length > 0 &&
          " · Latest documented release " + history.versions[0]}
      </p>
      <a className="btn primary" href={p.fab}>
        View on Fab <ArrowUpRight />
      </a>
      <div className="actions">
        {["Docs", "Overview", "Changelog"].map(
          (k) =>
            guideFor(p, k) && (
              <Link
                key={k}
                className={k === "Docs" ? "btn primary" : "btn"}
                to={guideFor(p, k).url}
              >
                {k === "Docs" ? "Read guide" : k}
                <ArrowRight />
              </Link>
            ),
        )}
      </div>
      {guide.sections.length > 0 && (
        <section className="topics">
          <h2>In this guide</h2>
          {guide.sections.map((section) => (
            <Link
              key={section}
              to={guide.url + "?section=" + encodeURIComponent(section)}
            >
              {section}
              <ArrowRight size={16} />
            </Link>
          ))}
        </section>
      )}
      {p.thumbnail && (
        <img
          className="preview"
          src={p.thumbnail}
          alt={p.name + " original plugin artwork"}
        />
      )}
      {p.features?.map((f) => (
        <p key={f}>{f}</p>
      ))}
      {p.screenshots?.map((s) => (
        <img key={s.src} src={s.src} alt={s.alt} />
      ))}
    </Page>
  );
}
const supportEmail = "ghilliestudio@gmail.com";
function Support() {
  const [copyStatus, setCopyStatus] = useState("Copy email");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(supportEmail);
      setCopyStatus("Copied");
    } catch {
      setCopyStatus("Select the address to copy");
    }
    setTimeout(() => setCopyStatus("Copy email"), 2400);
  }
  return (
    <Page
      title="Support"
      lead="For studio inquiries, documentation corrections or bug reports, email Ghillie Studios."
    >
      <div className="actions contact">
        <div className="email">
          <a className="btn primary" href={"mailto:" + supportEmail}>
            <Mail />
            {supportEmail}
          </a>
          <button
            aria-label={copyStatus}
            title={copyStatus}
            onClick={copyEmail}
          >
            {copyStatus === "Copied" ? <Check /> : <Copy />}
          </button>
        </div>
        {copyStatus !== "Copy email" && <span role="status">{copyStatus}</span>}
        <a
          className="btn"
          href={
            "mailto:" +
            supportEmail +
            "?subject=Plugin%20bug%20report&body=Plugin%20and%20version%3A%20%0AEngine%20version%3A%20%0APlatform%3A%20%0ASteps%20to%20reproduce%3A%20%0AExpected%20result%3A%20%0AActual%20result%3A%20"
          }
        >
          Report a bug <ArrowUpRight />
        </a>
      </div>
      <h2>What to include</h2>
      <p>
        Include your plugin build, engine version, platform and the steps that
        led to the issue. Remove private information from logs before sharing
        them.
      </p>
      <h2>Installation help</h2>
      <p>
        Check the installation guide and FAQ for help finding plugins in your
        library and enabling them in a project.
      </p>
      <Link className="inline" to="/docs">
        Browse documentation →
      </Link>
    </Page>
  );
}
function Missing() {
  return (
    <Page title="Page not found">
      <Link to="/" className="btn">
        Back home
      </Link>
    </Page>
  );
}
export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    if (!window.location.hash.includes("?section=")) window.scrollTo(0, 0);
    const title =
      nav[pathname] ||
      (pathname === "/changelogs" ? "Changelogs" : null) ||
      guides.find((g) => g.url === pathname)?.title ||
      plugins.find((p) => pathname === "/plugins/" + p.id)?.name ||
      (pathname === "/support"
        ? "Support"
        : pathname.startsWith("/docs/")
          ? "Documentation"
          : "Page not found");
    document.title =
      pathname === "/"
        ? "Ghillie Studios | Unreal Engine Plugins"
        : title + " | Ghillie Studios";
  }, [pathname]);
  return (
    <>
      <a
        className="skip"
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.querySelector("main").focus();
        }}
      >
        Skip to content
      </a>
      <Header key={pathname} />
      <main tabIndex={-1} id="main">
        <Suspense fallback={<p className="wrap">Loading guide…</p>}>
          <Routes>
            <Route path="/" element={<Library type="/plugins" />} />
            {["/plugins", "/docs", "/changelogs"].map((type) => (
              <Route
                key={type}
                path={type}
                element={<Library key={type} type={type} />}
              />
            ))}
            <Route path="/plugins/:id" element={<Product />} />
            <Route path="/docs/md/:slug" element={<Reader key={pathname} />} />
            <Route path="/docs/:slug" element={<Reader key={pathname} />} />
            <Route path="/support" element={<Support />} />
            <Route
              path="/about"
              element={
                <Page
                  title="About Ghillie Studios"
                  lead="Ghillie Studios is an independent Unreal Engine plugin publisher. We turn the tools we build for our own projects into reusable systems for other developers."
                >
                  <h2>What we work on</h2>
                  <p>
                    We focus on editor tools, Blueprint libraries and gameplay
                    systems. Our starting point is usually a task we keep
                    repeating in Unreal Engine, from placing assets in a level
                    to setting up player interactions.
                  </p>
                  <h2>Talk to the studio</h2>
                  <p>
                    If you have a question about our work or a suggestion for a
                    tool, tell us about your project and the workflow you want
                    to improve.
                  </p>
                  <div className="actions">
                    <Link className="btn" to="/docs">
                      <BookOpen />
                      Documentation
                    </Link>
                    <Link className="inline" to="/support">
                      Contact us →
                    </Link>
                  </div>
                </Page>
              }
            />
            <Route path="*" element={<Missing />} />
          </Routes>
        </Suspense>
      </main>
      <footer>
        <div className="wrap bar">
          <Brand />
          <small>© {new Date().getFullYear()} Ghillie Studios</small>
          <Link to="/about">About</Link>
          <Link to="/support">Support</Link>
        </div>
      </footer>
    </>
  );
}
