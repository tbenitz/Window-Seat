# Browser QA

Chromium ran headlessly with software WebGL in the development environment. The gallery contains real 1120 × 630 browser captures from integration and visual review, including deliberately selected times, viewpoints and weather. Changes during testing included opening up the river vista, repositioning aircraft wings, adding cloud relief, checking foreground poles, adjusting the rear camera, and correcting a high-altitude shader error.

| Check | Observed result |
| --- | --- |
| Vehicle construction | All 27 configurations were constructed, updated through seven seat inputs and four camera states, and disposed. No invalid positions or geometry were found. Available controls depend on vehicle. |
| World construction | All 20 region types passed geometry checks with rotating quality settings, seasons and distant coordinates. Northwest, Canyon, Plains and Coast were rendered again after adding animated local details. |
| Integration | Twelve successive train, bus, car and aircraft switches returned zero WebGL errors. Geometry and texture counts for each vehicle stabilized by the second and third cycles. |
| Water | A separate 3,600-step particle run at simulated 30 Hz recorded 5,082 merges, speed-sensitive lateral movement and evaporation after drying. The average CPU simulation step took about 1 ms, excluding rendering. |
| Audio | A user gesture started the audio context. A forced 900 m strike scheduled 2.624 s of delay. Audio quality was not assessed on physical speakers. |
| Flight | The timed gate-to-gate simulation visited 22 labeled phases, including touchdown, braking and return to gate. |
| Journey persistence | A left-window taxi trip and a six-region lower-deck bus journey with snow survived reloads through IndexedDB. |
| Hosting | A local HTTP origin with a /Window-Seat/ prefix served the root HTML, CSS, SVG and JavaScript successfully. The single-file build rendered all four categories with IndexedDB and session storage blocked. |
| Layout | All 12 panel tabs fit a 390 × 760 viewport horizontally. Some sections scroll vertically. |

## Travel and performance

An accelerated simulation advanced 144,000 steps of 0.1 seconds. At four simulated hours the train had traveled 232.64 km, visited eight region IDs and completed 125 scheduled stops. This test rendered periodic checkpoints.

A separate continuous playback test ran for 124 seconds of wall time with the Performance preset, 640 × 360 viewport, adaptive scaling off and 16× requested simulation rate. The software renderer sampled about 0.5–2.4 FPS. Slow frames are capped at 150 ms of simulation input, so the run advanced approximately 375 seconds and 4.74 km. Samples reported 16 textures, 124–139 loaded geometries and no WebGL errors. Other test processes shared the machine. There is no measured Chromebook frame rate or multi-hour continuous rendering result. The 30 and 60 FPS targets remain unverified.

## Running checks after a rebuild

The optional developer tests use Playwright Chromium. Install the browser using `npx playwright install chromium` or point `CHROME_BIN` at an existing compatible executable. The tests run against disposable browser profiles.

- `npm test` exercises a prefixed HTTP route, controls, save and restore, narrow panel widths and offline startup with storage disabled.
- `npm run test:journeys` checks a flight cycle, repeated vehicle switching and the accelerated four-hour simulation.
- `npm run test:endurance` logs continuous playback, distance, active sections, water merges, renderer resource counts and GL error codes.

Results vary with browser, rendering backend, background load and device. The test hook is only installed when the page query contains `inspect`.
