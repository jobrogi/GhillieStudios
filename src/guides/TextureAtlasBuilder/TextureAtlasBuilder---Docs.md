# Texture Atlas Builder

Texture Atlas Builder provides a streamlined way to pack multiple textures into a single texture atlas for efficient material usage. Ideal for voxel games, tile-based environments, and procedural generation systems, this plugin lets you batch and index 16x16 textures automatically — no manual packing required.

> Built for Unreal Engine 5.3+  
> Editor-Only | Blueprint Compatible | No External Dependencies

#### Getting Started

Follow these steps to get up and running quickly:

#### Install the Plugin

- [Installation Guide](/docs/md/Docs---Installation)

#### Finding the Tool

1. Ensure Plugin is fully installed and editor has been restarted
2. In the Main Unreal Engine 5 Editor, Go to the top Toolbar. `Window-> Open TextureAtlasBuilder`
   <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureAtlasBuilderWindow.png"
            alt="Epic Games Launcher Library View" 
            width="600" 
            style="margin-top: 1rem;" />
3. The window should automatically populate.
   <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureAtlasBuilder.png"
               alt="Epic Games Launcher Library View" 
               width="600" 
               style="margin-top: 1rem;" />

#### Building an Atlas

Once the Atlas Builder asset is set up:

1. Press the **Build Atlas** button.
2. A new texture asset will be generated.
3. You can now query UV bounds and tile indices via Blueprint or C++.

<div style="border-left: 5px solid #ff0000; padding: 1rem; margin-top: 1rem;">
  <strong>⚠️ Important:</strong> Before building an atlas, make sure that:
  <ul style="margin-top: 0.5rem; padding-left: 1.5rem;">
    <li>All source textures exactly match the selected <strong>Tile Size</strong>.</li>
    <li>Each texture uses a compatible compression setting, such as <code>UserInterface2D (RGBA)</code>.</li>
    <li>The <strong>Mip Gen Settings</strong> for each texture are set to <code>NoMipmaps</code>.</li>
  </ul>
  This ensures the final atlas builds correctly without corruption, color mismatches, or transparency issues.
  Below is what the settings look like if you open up the texture.
  <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureCompressionSettings.png"
       alt="UE5 Texture Compression Settings" 
       width="600" 
       style="margin-top: 1rem;" />
 <img src="/GhillieStudios/Docs/DocsImages/UE5Editor_TextureAtlasMipMapsSettings.png"
       alt="UE5 Texture Compression Settings" 
       width="600" 
       style="margin-top: 1rem;" />
</div>

#### Features Overview

| Feature              | Description                                                                     |
| -------------------- | ------------------------------------------------------------------------------- |
| Auto Texture Packing | Automatically scans folders and packs Custom sized textures into a single atlas |
| Tile Indexing System | Each tile receives a consistent index used for UV lookup or tile reference      |
| Resolution Filtering | Only compatible texture sizes are included, avoiding mismatched assets          |
| Raw Pixel Access     | Atlas is built using `FColor` pixel data and supports precise pixel control     |
| Editor-Only Workflow | Designed to run during editor sessions only, avoiding runtime cost              |
| UV Lookup Functions  | Easily get UV bounds or tile index by name or index                             |
| Minimal Footprint    | No rendering hacks, no runtime hooks, no heavy asset dependencies               |

#### Included Files

| File/Folder Path                                  | Description                                                                  |
| ------------------------------------------------- | ---------------------------------------------------------------------------- |
| `TextureAtlasBuilder/Source/AtlasBuilder/`        | Responsible for creating and managing TextureAtlas's                         |
| `TextureAtlasBuilder/Source/TextureAtlasBuilder/` | Responsible for displaying window tool and communicating with `AtlasBuilder` |

#### Settings Overview

| Setting Name            | Location                | Description                                                             |
| ----------------------- | ----------------------- | ----------------------------------------------------------------------- |
| `InputFolderPath`       | UAtlasBuilder (Details) | Folder path to scan for source textures                                 |
| `OutputTextureName`     | UAtlasBuilder (Details) | Name of the generated atlas texture                                     |
| `TileSize`              | UAtlasBuilder (Details) | Size in pixels of each individual tile (defaults to 16x16)              |
| `BuildAtlas()`          | UAtlasBuilder           | Function to scan the folder, pack tiles, and generate the final texture |
| `GetTileUVBounds()`     | UAtlasBuilder           | Returns UV bounds for a tile index                                      |
| `FindTileIndexByName()` | UAtlasBuilder           | Returns the index of a tile based on texture name                       |
| `AtlasTexture`          | UAtlasBuilder           | The resulting packed UTexture2D after atlas build                       |

#### Engine Compatibility

| Unreal Engine Version | Supported |
| --------------------- | --------- |
| 5.3                   | ✅        |
| 5.4                   | ✅        |
| 5.5                   | ✅        |
| 5.6+                  | ✅        |

#### Notes

- Only textures that are square and match the configured `TileSize` are included in the atlas.
- Rebuilding the atlas will overwrite the existing `AtlasTexture` asset with updated content Unless you change the texture name beforehand.
- For dynamic texture use in-game, export the UV bounds and tile indices for use in your systems.
