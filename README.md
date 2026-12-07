# AURORA — 3D Automotive Experience

## Project overview
AURORA is a frontend-only, premium automotive website built around one photorealistic fictional supercar. Visitors can explore the vehicle in a 3D showroom, inspect movable mechanical components, customise selected materials and colours, and discover its design and performance story.

## Product principles
1. The 3D vehicle is the central experience, not a decorative background.
2. Mechanical interactions must behave plausibly and be driven by a properly prepared model.
3. Every major interaction must have clear UI feedback and a usable fallback.
4. Visual quality must not make the site unusable on ordinary devices.
5. The implementation must remain frontend-only.

## Pages
1. Home
2. Explore 3D
3. Mechanical Experience
4. Configurator
5. Performance
6. Gallery
7. About the Brand

## Technology baseline
- React 19 + Vite
- JavaScript (ES modules)
- Three.js
- React Three Fiber compatible with the selected React major version
- Drei
- GSAP + ScrollTrigger
- Motion for React for DOM-level transitions
- Zustand for shared client state
- React Router
- Tailwind CSS
- Lenis only if it does not conflict with native scroll, ScrollTrigger, accessibility or reduced-motion behaviour

Use stable, mutually compatible package versions. Do not install alpha/beta packages unless explicitly approved.

## Frontend-only boundary
No server, API, database, authentication, payment, account system or cloud persistence. Use local static assets, local JSON data, URL state where useful, and browser localStorage for optional saved configurations.

## Getting started
```bash
npm install
npm run dev
```

The agent must first inspect the repository and existing files before changing anything. Preserve existing working code unless a documented reason requires a change.
