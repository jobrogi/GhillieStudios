import { lazy, Suspense, useState, useEffect } from "react";
import {
  Link,
  NavLink,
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
import { plugins, guides, guideFor } from "./catalog";
const Reader = lazy(() => import("./Reader"));
const nav = {
  "/plugins": "Plugins",
  "/docs": "Documentation",
  "/changelogs": "Changelogs",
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
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <div
        className="wrap bar"
        onClick={(e) => {
          if (e.target.closest("a")) set(false);
        }}
      >
        <Brand />
        <nav className={open ? "open" : ""}>
          {Object.entries(nav).map(([url, label]) => (
            <NavLink
              key={url}
              to={url}
              className={({ isActive }) =>
                isActive || (url === "/plugins" && pathname === "/")
                  ? "active"
                  : ""
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>
        <Link className="btn small" to="/support">
          Get support <ArrowUpRight />
        </Link>
        <button
          className="menu"
          aria-expanded={open}
          aria-label="Toggle navigation"
          onClick={() => set(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
function Page({ title, lead, children }) {
  return (
    <section className="wrap page">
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
    </div>
  );
}
function Library({ type }) {
  const [params, setParams] = useSearchParams();
  const query = params.get("q") || "";
  const filter = params.get("filter") || "All";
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
  const matches = list.filter(
    (item) =>
      (filter === "All" || group(item) === filter) &&
      [item.name, item.title, item.summary, item.body, item.engine, group(item)]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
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
    "Search setup instructions, plugin guides and technical references."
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
        options={["All", ...new Set(list.map(group))]}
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
          {[false, true].map((retired) => {
            const items = matches.filter((p) => !!p.retired === retired);
            if (!items.length) return null;
            return (
              <section key={String(retired)}>
                <div className="heading">
                  <h2>{retired ? "Plugin archive" : "Available plugins"}</h2>
                  <span>{items.length}</span>
                </div>
                {retired && (
                  <p className="hint">
                    These plugins are retired. Guides remain available for
                    existing projects.
                  </p>
                )}
                {items.map((p) => (
                  <div className="product" key={p.id}>
                    {!retired && p.thumbnail ? (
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
                      {!retired && (
                        <a className="btn primary" href={p.fab}>
                          View on Fab <ArrowUpRight />
                        </a>
                      )}
                      <Link
                        className="guide"
                        aria-label={p.name + " documentation"}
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
              </section>
            );
          })}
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
                  <Link key={g.slug} to={g.url}>
                    <BookOpen />
                    <span>{g.title}</span>
                    {g.plugin?.retired && <small>Archived</small>}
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
  return (
    <Page title={p.name} lead={p.summary}>
      <p>
        {p.category} · UE {p.engine}
      </p>
      {p.retired ? (
        <p className="notice">
          This plugin is retired. The versions listed above reflect past
          releases.
        </p>
      ) : (
        <a className="btn primary" href={p.fab}>
          View on Fab <ArrowUpRight />
        </a>
      )}
      <div className="actions">
        {["Docs", "Overview", "Changelog"].map(
          (k) =>
            guideFor(p, k) && (
              <Link key={k} className="btn" to={guideFor(p, k).url}>
                {k === "Docs" ? "Read guide" : k}
                <ArrowRight />
              </Link>
            ),
        )}
      </div>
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
      <h2>Retired plugins</h2>
      <p>
        Updates and technical support have ended for archived releases. The
        original guides remain available for existing projects.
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
    window.scrollTo(0, 0);
    const title =
      nav[pathname] ||
      guides.find((g) => g.url === pathname)?.title ||
      plugins.find((p) => pathname === "/plugins/" + p.id)?.name ||
      (pathname === "/support" ? "Support" : "Documentation");
    document.title =
      pathname === "/"
        ? "Ghillie Studios | Unreal Engine Plugins"
        : title + " | Ghillie Studios";
  }, [pathname]);
  return (
    <>
      <Header />
      <main>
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
                  <h2>What we build</h2>
                  <p>
                    Our work spans editor tools, Blueprint libraries and
                    gameplay systems. A recurring problem often gives us the
                    starting point, like keeping objects aligned during play or
                    saving camera positions in a strategy game.
                  </p>
                  <Link className="btn" to="/plugins">
                    <Boxes /> Explore plugins
                  </Link>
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
