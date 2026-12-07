# Design System and UX Direction

## 1. Art direction
Realistic, immersive, premium automotive editorial. The site should feel like a high-end vehicle launch film translated into an interactive website. Avoid excessive neon, generic gaming HUDs and unnecessary glassmorphism.

## 2. Visual system
- Background: near-black and charcoal.
- Primary text: warm white.
- Secondary text: cool grey.
- Accent: restrained champagne gold or brushed silver.
- Surfaces: subtle charcoal panels with fine borders.
- Use large editorial typography, generous negative space and deliberate alignment.

## 3. Typography
Use a modern, legible sans-serif for interface and body copy. A refined display face may be used for large headings, provided readability and loading performance remain good. Avoid using many font families.

## 4. Motion
- Smooth, restrained transitions.
- Cinematic reveal on Home.
- Camera motion should have clear start/end states and user control.
- Mechanical animation should communicate weight and hinge direction.
- Avoid motion that blocks navigation or makes users wait unnecessarily.
- Respect reduced-motion settings with simplified transitions.

## 5. Navigation
Persistent top navigation with brand mark, page links and a prominent Configure action. On small screens use an accessible menu. Always show the current page and maintain visible focus styles.

## 6. Page layout guidance
### Home
Full-screen hero with car, short headline, concise supporting copy and clear Explore/Configure actions. Subsequent sections introduce design and performance.

### Explore 3D
Large 3D viewport, compact camera controls, rotation guidance and component hotspots. Controls must not obscure the car.

### Mechanical Experience
Vehicle remains the main visual focus. Provide a component list grouped by Front, Side, Rear and Utility. Selecting a component highlights it, frames it with the camera and reveals Open/Close and information controls. Include Open All / Close All only for supported components.

### Configurator
3D preview with clear option panels. Group options by Exterior, Wheels, Details and Interior. Display selected option names and a reset action.

### Performance
Editorial specification sections with accurate static data supplied by the project owner. Do not invent real-world vehicle claims.

### Gallery
Responsive media grid, category filters and accessible lightbox/video controls.

### About
Brand story, design principles, engineering philosophy and contact/social links.

## 7. Responsive behaviour
Desktop: full-width 3D scene and side panels where suitable.
Tablet: reduce panel width and simplify secondary controls.
Mobile: stack controls, use touch-friendly targets, reduce scene complexity and avoid tiny hotspots.

## 8. Accessibility
- Semantic headings and landmarks.
- Keyboard-accessible menus and controls.
- Visible focus states.
- Accessible names for icon-only buttons.
- Sufficient text contrast.
- Do not rely on colour alone to indicate selection.
- Provide non-3D alternatives for key information.
