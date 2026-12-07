# Technical Requirements Document (TRD)

## 1. Architecture
Single-page React application with client-side routing. Three-dimensional scenes are isolated from ordinary DOM UI. Shared user selections and viewer settings are held in a small client-side Zustand store.

## 2. Stack
- React + Vite
- JavaScript / JSX
- Three.js
- @react-three/fiber
- @react-three/drei
- GSAP and ScrollTrigger
- Motion for React
- Zustand
- React Router
- Tailwind CSS
- Lucide React icons
- Blender for model inspection and asset preparation

## 3. Compatibility rule
React Three Fiber must match the installed React major version. Use the stable R3F release compatible with the chosen React version. Verify package peer dependencies before installation. Do not mix R3F v8 with React 19 or adopt R3F v10 alpha for the production baseline.

## 4. Suggested installation
```bash
npm create vite@latest aurora-3d -- --template react
cd aurora-3d
npm install
npm install three @react-three/fiber @react-three/drei
npm install gsap motion zustand react-router-dom lucide-react
npm install lenis
npm install tailwindcss @tailwindcss/vite
```
Check current Tailwind Vite setup instructions and package compatibility before configuring. If Lenis is not required, omit it rather than introducing competing scroll systems.

## 5. Rendering
- Use R3F Canvas for interactive 3D scenes.
- Use GLB/glTF as the primary delivery format.
- Use physically based materials with correctly authored textures.
- Use environment maps for reflections; tune direct lighting carefully.
- Keep DOM overlays outside the Canvas where possible.
- Use raycasting/pointer events for selectable parts.
- Use camera controls with explicit limits and presets.
- Provide Canvas error handling and a non-WebGL fallback.

## 6. Mechanical animation implementation
Preferred order:
1. Use animations authored in Blender and exported in glTF when the asset contains reliable named actions.
2. Otherwise, animate separate component groups around correctly placed pivots.
3. Never animate a whole door mesh by translating it away from the body as a substitute for hinge rotation.
4. Define per-component open and closed states, limits, duration and easing.
5. Avoid conflicting simultaneous animations on the same component.
6. Keep the animation state in the shared store; keep frame-by-frame interpolation in the 3D scene layer.

## 7. State model
Suggested client state:
- activePage / activeExperience
- selectedCameraPreset
- viewerInteractionEnabled
- openComponents: keyed boolean map
- selectedPaint
- selectedWheelSet
- selectedCaliperColour
- selectedWindowTint
- selectedInteriorMaterial
- selectedSeatColour
- headlightsEnabled
- environmentPreset
- graphicsQuality
- soundEnabled

Persist only user configuration and preferences that make sense. Do not persist transient animation progress or Three.js object references.

## 8. Asset loading
- Use Suspense/loading UI for GLB and texture loading.
- Preload assets only when it improves a known navigation journey.
- Use compressed textures (KTX2 where supported) and geometry compression (Draco or Meshopt where appropriate).
- Keep decoder assets correctly hosted and version-matched.
- Avoid duplicating large model loads across routes; consider a shared cached asset strategy.
- Show a fallback image or simplified scene if loading fails.

## 9. Security and privacy
No secrets or private keys are needed. Do not embed credentials. Browser localStorage is not secure storage and must contain no sensitive data.

## 10. Build and deployment
- `npm run build` must complete without errors.
- Deploy static build output to a static hosting provider such as Vercel.
- Configure SPA route rewrites if required by the hosting provider.
