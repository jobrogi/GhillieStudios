// Add published products here. See README.md for the required guide structure.
export const plugins = [];
const sources = import.meta.glob("./guides/**/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
});
export const guides = Object.entries(sources).map(([path, body]) => {
  const file = path.slice("./guides/".length, -3);
  const [id, kind] = file.split("/").pop().split("---");
  const plugin = plugins.find((p) => p.id === id);
  const title = plugin
    ? plugin.name + " · " + (kind === "Docs" ? "Guide" : kind)
    : id === "FAQ"
      ? id
      : "Installation";
  const slug = file.includes("/") ? file.replace("/", "---") : "Docs---" + file;

  const sections = [...body.matchAll(/^## (.+)$/gm)].map((m) => m[1].trim());
  const versions =
    kind === "Changelog"
      ? sections.map((t) => t.match(/^\[([\d.]+)\]/)?.[1]).filter(Boolean)
      : [];
  return {
    slug,
    body,
    plugin,
    kind,
    title,
    sections,
    versions,
    url: "/docs/md/" + slug,
  };
});
export const guideFor = (p, kind = "Docs") =>
  guides.find((g) => g.plugin === p && g.kind === kind);

export function matchesSearch(item, query) {
  const range = item.engine?.match(/^5\.(\d+)–5\.(\d+)$/);
  const versions = [];
  if (range)
    for (let i = Number(range[1]); i <= Number(range[2]); i++)
      versions.push("5." + i);
  const text = [
    item.name,
    item.title,
    item.summary,
    item.category,
    item.engine,
    ...versions,
    item.body?.replace(/<[^>]+>/g, ""),
  ]
    .join(" ")
    .toLowerCase();
  return query
    .toLowerCase()
    .replace(/\b(?:ue|unreal engine)\s*(?=5\.)/g, "")
    .trim()
    .split(/\s+/)
    .every((word) => text.includes(word));
}
