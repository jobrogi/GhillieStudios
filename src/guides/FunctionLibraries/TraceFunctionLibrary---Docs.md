# Trace Function Library – Advanced Tracing Plugin

A streamlined plugin offering a complete set of Blueprint-callable trace and sweep functions tailored for FPS, third-person, and RTS games in Unreal Engine 5.4+.  
This library removes boilerplate tracing logic and adds debug-friendly, flexible alternatives to standard line, sweep, and visibility checks.

## Getting Started

Follow these steps to get up and running quickly:

1. **Install the Plugin**

   - [Installation Guide](/docs/md/Docs---Installation)

2. **Initial Setup**

   - Enable the plugin under **Edit > Plugins > Trace Function Library**, then restart the editor.

3. **Using the Plugin**

   - Open any Blueprint (e.g. Character, Controller, Utility).
   - Right-click in the Event Graph and search for functions in the **Trace Function Library** category.
   - Use nodes like `TraceFromCameraByType`, `SweepFromActorShape`, or `ConeTraceMulti`.
   - Toggle `bDrawDebug` on nodes to enable debug visuals for tracing and collision checks.

## Features Overview

| Feature Category     | Description                                                         |
| -------------------- | ------------------------------------------------------------------- |
| Blueprint-Callable   | All functions are exposed to Blueprints for fast prototyping        |
| Camera Trace Support | Includes FPS, Third-Person, and RTS style trace modes               |
| Shape Tracing        | Supports line, sphere, cone, and sweep-based traces                 |
| Debug Visualization  | Draw lines, shapes, and impact points to aid development            |
| Utility Functions    | Includes ground detection, socket tracing, and deprojection helpers |

## Included Files

| File/Folder Path                               | Description                                          |
| ---------------------------------------------- | ---------------------------------------------------- |
| `/Plugins/TraceFunctionLibrary/Source/`        | C++ trace logic, enums, and Blueprint function nodes |
| `/Plugins/TraceFunctionLibrary/Blueprints/`    | Example nodes (if included)                          |
| `/Plugins/TraceFunctionLibrary/Documentation/` | Optional Markdown documentation or usage notes       |

## Settings Overview

| Setting Name       | Location              | Description                                           |
| ------------------ | --------------------- | ----------------------------------------------------- |
| `bDrawDebug`       | Per node input        | Enables line, shape, or impact point drawing          |
| `TraceColor`       | Per node input        | Color for lines when no hit is detected               |
| `HitColor`         | Per node input        | Color used at hit location (impact point)             |
| `DebugDuration`    | Per node input        | Duration for which the debug visual remains on-screen |
| `ECameraTraceType` | Function input (enum) | Trace mode: `FPS`, `ThirdPerson`, or `RTS`            |

## Engine Compatibility

| Unreal Engine Version | Supported |
| --------------------- | --------- |
| 5.3                   | ✅        |
| 5.4                   | ✅        |
| 5.5                   | ✅        |
| 5.6+                  | ✅        |

## Notes

- All functions are available under the **Trace Function Library** category in Blueprint.
- The `ECameraTraceType` enum allows different tracing behavior depending on your game type:
  - `FPS` → Trace forward from the player’s camera.
  - `ThirdPerson` → Trace from the player’s mesh location forward.
  - `RTS` → Deprojects the mouse cursor to determine trace direction.
- Use `DrawDebugTraceShape` for visualizing the results of any trace or sweep during gameplay.
