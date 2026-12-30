# Window Seat

![The Mountain Express in the Colorado Rockies](screenshots/Rain-Train.jpg)

Start beside the right window of the Mountain Express at 5:27 PM. Watch the river, changing light and passing trains. Drag to look around. A click, tap or keypress enables the vehicle and weather sounds.

**[Download the self-contained offline HTML](https://github.com/tbenitz/Window-Seat/raw/refs/heads/main/Window-Seat-Offline.html)** · [Rendered screenshots](screenshots/README.md) · [Test results](TESTING.md)

Open the downloaded file in Chrome. For GitHub Pages, the root index loads the bundled renderer, styles and emblem using relative paths. Both editions work without accounts, keys, a server process or a runtime installation.

## Rain and window depth

Try **Neon City Taxi** at night or **Double-Decker City Tour** by day. Look out the side and turn slightly toward the front. In **Rain & glass**, move **Building window depth** from zero to full to compare the flat façade with the layered interiors. Nearby rooms use ray intersections with walls, ceilings and floors, plus furniture at a separate depth. These rooms are simulated inside the window shader. Distant façades fade to simpler shading.

[Neon taxi](screenshots/Neon-Parallax.jpg) · [Daytime bus](screenshots/City-Bus.jpg) · [Forest railway](screenshots/Forest-Railway.jpg)

The train, plane, bus and car cabins retain their original geometry. Wood grain, fabric and leather surface detail, imported props on selected trays, and contact shading add detail up close. Performance mode reduces the roadside draw distance and skips the secondary spray and contact shading. Balanced and higher settings include them.

## Three rides to try

- Press **P** and choose **Above a Thunderstorm**. Press **C** for a closer look through the aircraft window. To experience boarding and a full flight, open **Vehicle** and set **Start at** to **Gate**. Endless holds cruise. The gate-to-gate cycle is compressed into seven minutes at 1× speed.
- Choose **Neon City Taxi**, then **Glass → Face the windshield**. Raise condensation, right-drag on the pane and watch the wipers work across the outside surface.
- Choose **Snowy Alpine Sleeper**, then **Seat → Lie down**. Under **Time**, choose a sleep timer and start relaxation. The final 30 seconds fade both the picture and sound.

## Controls

| Action | Input |
| --- | --- |
| Look around, lean in or zoom | Drag, then scroll |
| Wipe condensation | Right-drag or Shift-drag. Touch users can select Glass → Wipe or draw |
| Show controls, presets, vehicle, seat, audio | O, P, V, B, M |
| Pause or resume | Space |
| Change camera | C |
| Change side, speed | Left or right, up or down |
| Toggle reading light, aircraft shade or car window | E |
| Trigger lightning, preview thunder, toggle rain | L, T, R |
| Random landscape | G |
| Fullscreen, hide or show, close menu | F, H, Escape |
| Free camera movement | WASD, Q and Z for height, Shift for speed |
| Manual car control | Enable in Vehicle. W and S control speed, A and D steer within the roadway |

**Display** includes keyboard remapping, gamepad input and performance counters. The overlay hides after a few seconds. Move the pointer or tap to reveal it. For reduced flashes use **Storm → Reduced flashes** or disable automatic lightning. For motion sensitivity use **Camera → Stabilize view**.

## Journeys and memory

The 25 presets use fictional places. In **Journey → Plan a custom route**, edit the ordered stops, duration and speed. Use **Scenery** for season, seed, elevation, forests and buildings. In **Saved**, you can resume the prior session or recall a specific trip, vehicle and seat, climate or camera. A save captures the procedural route and position. Traffic, droplets, lightning strikes and passengers are free to change on return.

IndexedDB keeps these records, preferences and distance totals in the browser. Music stays local. Selecting **Save playlist** also stores copies of your chosen files in IndexedDB. Storage belongs to the browser origin. The hosted site and an offline file can have separate saves. When site storage is blocked, you can still ride without persistence.

## Vehicles

| Type | Configurations |
| --- | --- |
| 7 trains | Mountain Express, European High-Speed, Overnight Sleeper, Double-Decker Observation, Classic Vintage, Urban Commuter, Observation Suite |
| 6 aircraft | Narrow-Body Jet, Wide-Body International, Private Jet, Regional Turboprop, Scenic Aircraft, Glass Observation Aircraft |
| 6 buses | Luxury Coach, City Transit, Double-Decker Tour, Overnight Coach, Vintage Scenic, Motorhome |
| 8 cars | Luxury Sedan, Luxury SUV, American Classic, Electric, Taxi, Sports Car, Limousine, Camper Van |

The 20 regions include the Colorado Rockies, Pacific Northwest, New England, European Alps, Japanese Countryside, Tropical Rainforest, Desert Southwest, Northern Snowfields, Coastal Highway, Great Plains, Modern Downtown, Neon Night City, Residential Suburbs, Industrial District, Mediterranean Coast, English Countryside, River Canyon, Lakeside Forest, Tropical Islands and Remote Wilderness.

## Chromebook settings

Start on **Balanced** with adaptive resolution on. On a slower integrated GPU, select **Performance**, reduce forest density to 50%, traffic to 30% and passengers to 20%. Use **Time → Audio only** to stop rendering while listening. The browser may suspend background tabs. Keep the tab visible during long rides and use the wake lock option if your browser permits it.

## Implementation and scope

- Three.js renders a WebGL 2 scene. A moving local origin, pooled road objects and streamed 256 m landscape sections keep coordinates and active scenery bounded. Geometry is built from seeded terrain, textured foliage clusters and original vehicle assemblies.
- Window water uses surface-space particles, spatial contact tests, approximate volume conservation and a persistent trail pool. A separate windshield simulation responds to the projected blades. Side panes share an atlas with offsets. The current pane uses a periodically refreshed cabin reflection. Road sheen and rippled reflections are approximations.
- The atmosphere combines sky shading, precipitation, fog, displaced cloud geometry and branching strokes. Thunder uses the strike distance divided by 343 m/s, layered crack and rumble synthesis and stereo panning. Web Audio also generates propulsion, wind, rain, rail joints and pass-by sounds.
- **Camera** can save a PNG or record a short clip when supported. Clips are capped at three minutes to bound memory. Recording includes synthesized audio when available. Local playlist audio is separate.

The art is stylized. Vehicle variants share parts, passenger poses and interactions. Traffic uses lane following, spacing, braking and signals along a continuous corridor. Intersections, stations, airports, flight dynamics and passenger boarding are simplified. The build omits a full city traffic network, detailed collision physics, walking through the cabin, every individual prop interaction, recorded announcements, and a WebGPU path. Terrain detail changes can be visible. High and Ultra cost more GPU time and memory.

## Development

The runtime is prebuilt. For source changes, install the pinned development packages with `npm install`, then run `npm run build` to generate the browser bundle and single-file edition. See [asset credits](ATTRIBUTION.md) and [QA notes](TESTING.md).
