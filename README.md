# NewsGuessr

A geography-based news guessing game. Read a redacted news snippet, click the country on the map, score points based on distance and speed.

## Structure

```
newsguessr/
├── index.html     — markup, loads fonts + scripts in order
├── style.css       — all styling
├── d3.min.js       — D3.js library (vendored, not on CDN)
├── geodata.js      — world map GeoJSON (WORLD_GEO)
├── puzzles.js      — puzzle data (PUZZLES)
└── game.js         — game logic, depends on d3.min.js + geodata.js + puzzles.js
```

Script load order in `index.html` matters: `d3.min.js` → `geodata.js` → `puzzles.js` → `game.js`. Each later file references globals defined by the one before it.

## Running locally

Opening `index.html` directly (`file://`) will not work — browsers block script-to-script reads across local files. Serve it instead:

```bash
cd newsguessr
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

(Node alternative: `npx serve`.)

## Deploying on GitHub Pages

1. Push all 6 files to the repo root (not a subfolder).
2. Settings → Pages → Source: Deploy from branch → `main` → `/ (root)` → Save.
3. Takes 1–2 minutes to go live at `https://<username>.github.io/<repo>/`.

If the map doesn't render after deploying, open browser DevTools → Console. A `SyntaxError: Unexpected token '<'` on a `.js` file means GitHub returned an HTML error page instead of the script — usually a missing file or wrong path, not a code bug.
