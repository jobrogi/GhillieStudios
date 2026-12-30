import { createElement, lazy, Suspense, useState, useEffect } from "react";
import {
  Link,
  NavLink,
  Routes,
  Route,
  useLocation,
  useParams,
} from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Boxes,
  History,
  Headphones,
  Menu,
  X,
  Search,
  Mail,
} from "lucide-react";
import { plugins, guides, guideFor } from "./catalog";
const Reader = lazy(() => import("./Reader"));
const nav = {
  "/": "Home",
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
            <NavLink key={url} to={url}>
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
const resources = [
  [
    "/docs",
    BookOpen,
    "Documentation",
    "Setup guides and technical references for each plugin.",
  ],
  [
    "/changelogs",
    History,
    "Changelogs",
    "Browse release notes and fixes by plugin version.",
  ],
  [
    "/support",
    Headphones,
    "Support",
    "Contact the studio or report an issue with a guide.",
  ],
];
function Home() {
  return (
    <>
      <section className="hero">
        <div className="wrap stage">
          <img
            className="art"
            alt=""
            fetchPriority="high"
            src={import.meta.env.BASE_URL + "ridgeline.webp"}
          />
          <div className="copy">
            <h1>Ghillie Studios</h1>
            <p>
              Editor tools, Blueprint libraries and gameplay systems for Unreal
              Engine&nbsp;5 developers.
            </p>
            <div className="actions">
              <Link to="/plugins" className="btn primary">
                Explore plugins <ArrowRight />
              </Link>
              <Link to="/docs" className="btn">
                <BookOpen /> Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="resources">
        <div className="wrap">
          <div className="grid">
            {resources.map(([url, icon, name, text]) => (
              <Link key={url} className="resource" to={url}>
                {createElement(icon)}
                <div>
                  <ArrowUpRight className="corner" />
                  <h3>{name}</h3>
                  <p>{text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
function Page({ title, lead, children }) {
  return (
    <section className="wrap page">
      <div className="tag">Ghillie Studios</div>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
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
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}
function Library({ type }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("All");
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
  const lead = catalog
    ? plugins.every((p) => p.retired)
      ? "Our original plugins are retired. Explore the archive for existing projects while we work on new releases."
      : "Explore the plugin catalog and archived releases."
    : logs
      ? "Select a plugin to review changes by version."
      : "Search setup instructions, plugin guides and technical references.";
  return (
    <Page title={nav[type]} lead={lead}>
      <Filter
        {...{ query, setQuery, filter, setFilter }}
        label={nav[type].toLowerCase()}
        options={["All", ...new Set(list.map(group))]}
      />
      {!matches.length && (
        <p role="status">No matches. Try another search or filter.</p>
      )}
      {catalog ? (
        <div className="grid">
          {matches.map((p) => (
            <Link className="card" to={"/plugins/" + p.id} key={p.id}>
              {p.retired || !p.thumbnail ? (
                <p.Icon />
              ) : (
                <img src={p.thumbnail} alt="" />
              )}
              <ArrowUpRight className="corner" />
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <small>
                {p.retired ? "Archived · " : ""}UE {p.engine}
              </small>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rows">
          {matches.map((g) => (
            <Link key={g.slug} to={g.url}>
              <BookOpen />
              {g.title}
              {g.plugin?.retired && <small>Archived</small>}
              <ArrowRight />
            </Link>
          ))}
        </div>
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
          Retired plugin. The engine versions shown reflect past releases.
          Updates and technical support have ended.
        </p>
      ) : (
        <a className="btn primary" href={p.fab}>
          View on Fab <ArrowUpRight />
        </a>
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
    </Page>
  );
}
function Support() {
  return (
    <Page
      title="Support"
      lead="For studio inquiries, documentation corrections or bug reports, email Ghillie Studios."
    >
      <div className="actions">
        <a className="btn primary" href="mailto:jobrogi@gmail.com">
          <Mail />
          jobrogi@gmail.com
        </a>
        <a
          className="btn"
          href="mailto:jobrogi@gmail.com?subject=Plugin%20bug%20report&body=Plugin%20and%20version%3A%20%0AEngine%20version%3A%20%0APlatform%3A%20%0ASteps%20to%20reproduce%3A%20%0AExpected%20result%3A%20%0AActual%20result%3A%20"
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
            <Route path="/" element={<Home />} />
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
