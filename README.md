# Santa Tracker 2026 (3D globe)

Upload all four files in this folder to the root of your GitHub repository and allow GitHub Pages to publish from `main` / root.

## Globe loading
The Earth surface is generated locally in the browser with a small built-in canvas texture. It does not download a large Earth image and does not need an API key. The Three.js rendering library is loaded from jsDelivr, so an internet connection is still needed to load the 3D engine.

## Controls
- Drag the globe to rotate it.
- Scroll to zoom in and out.
- Use **Preview Santa's route** to test the route animation.
- Use **Reset preview** to return to the starting state.

The route preview is a simulation, not live GPS data.
