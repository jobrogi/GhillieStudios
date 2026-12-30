# Ghillie Studios

React and Vite site for Unreal Engine plugins. Run `npm ci`, then `npm run dev`. The base path is /GhillieStudios/ and the hash routes preserve links from the previous site.

## Publishing a plugin

1. Add a record to `releases` in src/catalog.js. Set id, name, category, Icon (Lucide component), summary, engine and fab (listing URL). Optional fields include thumbnail (URL), features (strings) and screenshots (objects with src and alt). Prefix local asset URLs with import.meta.env.BASE_URL.
2. Add src/guides/ID/ID---Docs.md, replacing both IDs with the record id. Optional files use the same pattern with Overview and Changelog. Start each release section with a heading like `## [1.0.0] – Initial release`. Use fenced cpp blocks for C++ examples.
3. Use only trusted Markdown. Guides render embedded HTML. Check the search results, release picker, image paths, engine versions and Fab link before publication.

Retired products stay in the archive. Keep guide paths stable to preserve existing bookmarks. Compatibility notes reflect archived documentation and do not imply current support.

## Checks and deployment

Run `npm run lint`, `npm run build`, and `npm run preview`. Push source to main. Run `npm run deploy` to rebuild and publish dist to gh-pages via origin. The site is hosted at https://jobrogi.github.io/GhillieStudios/.
