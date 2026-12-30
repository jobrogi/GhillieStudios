Changelog

# TextureAtlasBuilder Changelog

Track all major updates and improvements to the TextureAtlasBuilder plugin.

## [1.0.0] – Initial Release

#### Features

- Automatically combines multiple 16x16 textures into a single optimized texture atlas.

- Auto-maps each tile with indexed UVs and supports runtime or editor-time queries.

- Editor-safe updates and rebuilds using raw FColor pixel data.

- Built-in tile filtering by resolution and path — no extra setup needed.

- Folder-scanning system uses the Asset Registry to gather source textures.

- Lightweight and minimal — no engine overrides or rendering hacks.

#### Modular Components

| Component                             | Description                                                                                                                 |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `UAtlasBuilder`                       | Editor-only DataAsset class responsible for scanning folders, filtering textures, building the atlas, and storing metadata. |
| `BuildTextureAtlas()`                 | Core logic that generates a `UTexture2D` using raw pixel data from source textures.                                         |
| `GetTileUVBounds(int32 TileIndex)`    | Retrieves precise UV bounds for any packed tile at runtime or in editor tools.                                              |
| `FindTileIndexByName(FName TileName)` | Allows fast lookup of tile index based on asset name.                                                                       |
