APEX RUSH V11 — VEHICLE DETAIL UPDATE

Built from the supplied V10 project.

V11 changes:
- Added cabin seats, dashboard, steering wheel and interior trim to the in-game car models.
- Added front grille details, auxiliary lamps, exhaust outlets and rear diffuser accents.
- Added brake discs and calipers to the wheel assemblies.
- Added window pillars and mirror stalk details.
- Preserved the V10 maps, controls, garage images, minimap, PWA manifest and service worker.

Run: serve this folder over HTTPS or localhost and open index.html in a modern browser.
The game imports Three.js from jsDelivr, so the first load requires an internet connection.

Limitations: this is a procedural detail pass, not a conversion of the ten garage photos into exact scanned 3D vehicles.


V12 TERRAIN UPDATE
Expanded 1200m terrain with higher mesh resolution, map-specific elevation and vertex-colour blending. Added smooth terrain clearance around the highway loop and connector roads.

V14: Added road shoulders, guardrail sections, roadside lamps/signage and map-specific promenade, desert rock and city facade details.

V14 driving physics: speed-sensitive steering, smoother acceleration/braking, traction-based lateral slip, handbrake drift, body roll/pitch, suspension response and rotating/steering wheels. Arcade-style handling; not a real-world vehicle simulation.


V17 - COLLISION & BODY DAMAGE
- Impacts now leave persistent paint scuffs and crease marks on the player car.
- Collision deformation is more visible and accumulates across impacts.
- Damage visuals remain until the car is reset or a new drive is started.
- Existing collision sparks, smoke, damage meter and driving controls are retained.

V17 LIGHTING & WEATHER
- Added a three-mode weather selector: clear, rain, and night.
- Rain uses lightweight moving particle streaks around the player.
- Road surfaces become glossier in rain; night mode adjusts sky, fog, and lighting.
- Weather can be cycled from the in-game HUD.

V17 GARAGE & CUSTOMISATION
- Selectable body paint colours and wheel finishes.
- Engine, handling and brake upgrades with three stages each.
- Customisation and upgrade levels persist in browser local storage.
- Mobile-friendly garage controls.


V18 RACE EVENTS
- Added selectable Free Drive, Checkpoint Race and Time Trial modes.
- Checkpoint Race runs against four moving AI rivals and finishes after four checkpoints.
- Time Trial tracks checkpoint progress against a 90-second target.
- Race status and checkpoint progress are shown in the HUD.
\n\nV19 MOBILE PERFORMANCE UPDATE\n- Revised LOW / MEDIUM / HIGH graphics profiles with bounded device-pixel ratios.\n- Medium mode disables dynamic shadow rendering for improved mobile GPU headroom.\n- Adaptive render resolution scales down when frame rate drops and recovers when performance improves.\n- Low mode disables antialiasing and shadows for older devices.\n- Background-tab audio suspension and safe frame-clock recovery when returning to the game.\n- Gameplay controls, cars, maps and race modes retained.\n