# Product Requirements Document (PRD)

## 1. Product vision
Create a realistic, immersive digital showroom for a fictional premium automotive marque. The experience should combine cinematic storytelling with hands-on 3D inspection and customisation.

## 2. Objectives
- Present one hero supercar in a high-quality interactive 3D scene.
- Let visitors rotate, zoom and inspect the vehicle.
- Let visitors open and close supported mechanical components.
- Let visitors customise supported exterior and interior finishes.
- Present performance and design information in a polished way.
- Work responsively on desktop, tablet and mobile.
- Provide graceful fallbacks when WebGL or high-performance rendering is unavailable.

## 3. Target audience
Automotive enthusiasts, design-conscious visitors, prospective customers exploring a fictional vehicle, and portfolio reviewers evaluating frontend and 3D engineering skills.

## 4. Scope
### In scope
- Seven public pages.
- One hero vehicle model.
- Interactive 3D viewer.
- Mechanical component animations.
- Appearance configurator.
- Static product specifications.
- Local gallery content.
- Local browser configuration saving.
- Responsive layouts, accessibility and performance controls.

### Out of scope
- Backend services.
- User accounts and authentication.
- Online checkout, booking or payment.
- Remote database or cloud saves.
- Live vehicle inventory.
- Real vehicle telemetry.
- Multi-user collaboration.
- Admin dashboard.
- A production-grade physics simulator.

## 5. User journeys
### Journey A: Discover
Home → cinematic reveal → Explore 3D → inspect the vehicle → Performance or About.

### Journey B: Inspect mechanics
Mechanical Experience → select a component → camera frames component → open/close component → read information → reset or close all.

### Journey C: Configure
Configurator → choose exterior finish → wheels and details → interior finish → review configuration → save locally or reset.

### Journey D: Browse media
Gallery → select category → open image/video viewer → return to gallery.

## 6. Functional requirements
- Navigation links must work and indicate the active page.
- 3D viewer supports orbit/rotation, zoom and named camera presets.
- Mechanical controls support only components present and correctly rigged in the selected asset.
- Opening/closing animations use authored pivots, glTF animations or explicitly defined transforms.
- Configurator updates the corresponding material or mesh without affecting unrelated components.
- Reset restores the documented default configuration.
- Local save stores a versioned configuration object in localStorage.
- Loading state reports progress where measurable.
- WebGL failure displays a visually coherent fallback.
- All interactive controls are keyboard reachable and have accessible labels.

## 7. Non-functional requirements
- Responsive from small mobile screens through large desktop screens.
- Avoid unnecessary continuous rendering when the scene is static.
- Lazy-load heavy 3D scenes and gallery media.
- Respect prefers-reduced-motion.
- Avoid audio autoplay; sound begins only after user interaction.
- No broken routes, console errors or missing asset requests at release.
- Use semantic HTML for non-3D interface content.

## 8. Success criteria
The project is complete when all seven routes work, the model loads reliably, all supported mechanical actions operate correctly, supported configurator changes are visible, mobile layouts remain usable, fallbacks work, and the release checklist in Testing.md passes.
