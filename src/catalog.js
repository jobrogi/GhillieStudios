import {
  Camera,
  Magnet,
  Grid3X3,
  Hand,
  Layers,
  Bug,
  ScanLine,
  Waves,
  Type,
  Move3d,
} from "lucide-react";

const archive = [
  [
    "AutoSnapRuntime",
    "AutoSnap Runtime",
    "Gameplay",
    Magnet,
    "Snap actors to a grid and constrain movement along selected axes during play.",
  ],
  [
    "AutoSnapEditor",
    "AutoSnap Editor",
    "Editor",
    Grid3X3,
    "Align actors in the level editor with configurable snapping rules.",
  ],
  [
    "RTSCamPro",
    "RTSCamPro",
    "Cameras",
    Camera,
    "Pan, zoom and save camera positions in top-down strategy games.",
    "5.3–5.5",
  ],
  [
    "ModularInteractions",
    "Modular Interactions",
    "Gameplay",
    Hand,
    "Connect interactive actors to prompts, menus and player input.",
  ],
  [
    "TextureAtlasBuilder",
    "Texture Atlas Builder",
    "Editor",
    Layers,
    "Combine individual textures into an atlas inside the editor.",
  ],
  [
    "GlideCam",
    "GlideCam Lite",
    "Cameras",
    Move3d,
    "Add smooth movement and zoom to a Blueprint strategy camera.",
    "5.3–5.5",
  ],
  [
    "NameGeneratorPro",
    "Name Generator Pro",
    "Libraries",
    Type,
    "Generate names from custom sets of prefixes, roots and suffixes.",
  ],
  [
    "DebugFunctionLibrary",
    "Debug Function Library",
    "Libraries",
    Bug,
    "Display runtime debug information from Blueprints.",
    "5.3–5.5",
  ],
  [
    "TraceFunctionLibrary",
    "Trace Function Library",
    "Libraries",
    ScanLine,
    "Run line traces and shape sweeps from Blueprint nodes.",
    "5.4–5.6",
  ],
  [
    "FastNoiseLiteFunctionLibrary",
    "FastNoiseLite Function Library",
    "Libraries",
    Waves,
    "Sample 2D and 3D procedural noise in Blueprints.",
    "5.4–5.6",
  ],
].map(([id, name, category, Icon, summary, engine = "5.3–5.6"]) => ({
  id,
  name,
  category,
  Icon,
  summary,
  engine,
  retired: true,
  thumbnail: ["AutoSnapRuntime", "RTSCamPro", "ModularInteractions"].includes(
    id,
  )
    ? import.meta.env.BASE_URL + "ProjectShowcase/" + id + ".png"
    : null,
}));

const releases = [];
export const plugins = [...releases, ...archive];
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
  return { slug, body, plugin, kind, title, url: "/docs/md/" + slug };
});
export const guideFor = (p, kind = "Docs") =>
  guides.find((g) => g.plugin === p && g.kind === kind);
