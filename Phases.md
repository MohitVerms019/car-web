# Development Phases and Execution Plan

Build incrementally. Complete each phase, run its acceptance checks, and only then proceed. Do not generate the entire application in one pass.

## Phase 0 — Repository and asset audit
Tasks:
- Inspect repository and existing files.
- Confirm package manager and current dependencies.
- Select and inspect the licensed car model.
- Verify GLB mesh names, materials, pivots and animation clips.
- Record asset limitations.
Acceptance:
- Asset manifest exists.
- Mechanical features are mapped to actual model capabilities.
- No implementation assumptions remain hidden.

## Phase 1 — Project foundation
Tasks:
- Set up React + Vite.
- Install compatible dependencies.
- Configure Tailwind.
- Add routing and global styles.
- Create documented folder structure.
- Add shared layout, navigation and footer.
Acceptance:
- All seven routes render placeholder page shells.
- Build and dev server work.
- No console errors.

## Phase 2 — Design system and static UI
Tasks:
- Implement typography, colours, spacing and responsive layout.
- Build page sections and controls using static placeholders.
- Add accessible navigation, buttons, panels and loading states.
Acceptance:
- All pages look consistent and work without 3D.

## Phase 3 — 3D foundation
Tasks:
- Create reusable Canvas/scene wrapper.
- Load the selected GLB.
- Set model scale, orientation, camera and lighting.
- Add loading progress and error fallback.
Acceptance:
- Model loads and renders reliably.
- Fallback works when model loading fails.

## Phase 4 — Explore 3D
Tasks:
- Add orbit and zoom.
- Add camera presets and reset.
- Add environment presets.
- Add hotspot selection and information panels.
Acceptance:
- Mouse and touch interaction work.
- Camera controls are constrained and recoverable.

## Phase 5 — Mechanical Experience
Tasks:
- Map actual model parts and animation clips.
- Implement door, hood, rear engine cover, trunk, fuel cap, windows, spoiler and mirrors only where supported.
- Add camera focus and component details.
- Add open/close selected and open all/close all.
- Add optional user-triggered sound.
Acceptance:
- Every displayed control performs the correct action.
- Pivots and movement are visually plausible.
- Multiple open states behave correctly.
- Unsupported parts are not shown as working controls.

## Phase 6 — Configurator
Tasks:
- Map configurable materials and meshes.
- Add paint, wheels, calipers, tint and interior selections.
- Add reset and local save/restore.
Acceptance:
- Only intended parts change.
- Saved state restores correctly.
- Reset returns every option to default.

## Phase 7 — Cinematic Home and content pages
Tasks:
- Implement hero reveal and scroll storytelling.
- Build Performance, Gallery and About content.
- Add page transitions and gallery viewer.
Acceptance:
- Motion is smooth, skippable and reduced-motion aware.
- All content is accurate and complete.

## Phase 8 — Audio and polish
Tasks:
- Add optional sound effects.
- Add interaction feedback and refined transitions.
- Tune camera framing, material response and lighting.
Acceptance:
- Sound is opt-in and can be muted.
- Effects do not block primary controls.

## Phase 9 — Optimisation and responsive QA
Tasks:
- Compress assets.
- Lazy-load scenes/media.
- Tune rendering quality.
- Test desktop, tablet and mobile.
- Test browser fallbacks.
Acceptance:
- No critical performance or layout issues.
- No broken asset requests.

## Phase 10 — Release
Tasks:
- Run production build.
- Run the full testing checklist.
- Fix console errors and accessibility issues.
- Deploy static frontend.
- Verify all routes on deployed URL.
Acceptance:
- Release checklist passes.
- Deployment works with direct route refreshes.
