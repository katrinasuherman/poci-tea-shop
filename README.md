# Poci Tea Shop

A doll dress-up website. Mix tops, bottoms and shoes, and save looks to a lookbook.

- `index.html`: the page, its styles and controls
- `wardrobe.js`: the doll and every garment (add a new item to the `W` lists)
- `doll3d.js`, `parts3d.js`, `3d/`: the turnable 3D doll (WebGL, no library); the flat doll is the fallback
- `garden-day.webp`, `garden-night.webp`: the tea house scene in light and dark mode
- Other `.webp` files: doll layers and clothes

No build step. To run it locally: `python3 -m http.server`, then open http://localhost:8000.
