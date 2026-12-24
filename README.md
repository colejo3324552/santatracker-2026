# Santa Tracker 2026 (3D globe)

Upload all four files in this folder to the root of your GitHub repository and allow GitHub Pages to publish from `main` / root.

## Globe
The globe uses NASA's Blue Marble world texture at 1024 × 512 (about 434 KB), so the Earth looks like real satellite imagery without downloading a huge texture. If NASA's image cannot load, a lightweight backup texture is used. Three.js is loaded from jsDelivr, so an internet connection is required. No API key is needed. NASA image source: https://science.nasa.gov/svs/blue-marble-a-seamless-image-mosaic-of-the-earth-wms/

## Controls
- Drag the globe to rotate it.
- Scroll to zoom in and out.
- Use **Preview Santa's route** to test the route animation.
- Use **Reset preview** to return to the starting state.

Santa's marker is attached to the globe at its route coordinates and is hidden naturally when it is on the far side of Earth. The route preview is a simulation, not live GPS data.
