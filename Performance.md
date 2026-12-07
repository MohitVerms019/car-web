# Performance and Reliability Plan

## 1. Performance goals
Aim for smooth interaction on a modern mid-range desktop and a usable simplified experience on mobile. Treat frame rate as a measured outcome, not a guarantee.

## 2. Model and texture optimisation
- Remove unseen geometry.
- Reduce polygon count where visual quality allows.
- Use Draco or Meshopt geometry compression where appropriate.
- Use KTX2/Basis compressed textures where supported.
- Avoid unnecessarily large texture maps.
- Reuse materials and geometries where practical.
- Keep a lower-detail fallback model if possible.

## 3. Rendering
- Avoid unnecessary continuous frame loops for static scenes.
- Reduce device pixel ratio on lower-performance devices.
- Use adaptive quality based on measured performance.
- Limit expensive shadows and post-processing.
- Avoid excessive real-time lights.
- Use environment maps for efficient reflections.
- Consider level of detail for distant objects.

## 4. Loading
- Lazy-load routes and large media.
- Load a lightweight fallback first where practical.
- Show progress and error states.
- Preload only assets needed for the next likely interaction.
- Cache reusable loaded assets.
- Avoid loading multiple copies of the same GLB.

## 5. Mobile
- Simplify post-processing.
- Lower render resolution where needed.
- Use larger touch targets.
- Reduce simultaneous animated elements.
- Provide a static or simplified fallback for weak devices.
- Test portrait and landscape layouts.

## 6. Reliability
- Handle WebGL unsupported and context-lost cases.
- Handle missing model files and failed texture loads.
- Ensure navigation remains usable if the 3D scene fails.
- Avoid audio autoplay.
- Respect reduced-motion preference.
- Test on more than one browser and device class.
