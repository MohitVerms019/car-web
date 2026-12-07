# Feature Catalogue

## Global
- Responsive navigation and active route state.
- Page transitions.
- Preloader and loading progress.
- Optional sound toggle; sound only after user gesture.
- Graphics quality setting.
- Reduced-motion support.
- WebGL fallback.
- Persistent footer and brand identity.

## 3D viewer
- Orbit/rotation.
- Zoom.
- Camera presets: front, rear, left, right, top and three-quarter.
- Reset camera.
- Hotspots and selected-part highlight.
- Environment presets.
- Optional fullscreen viewer.

## Mechanical interaction
Each supported component has:
- Display name and short description.
- Open/close state.
- Open/close animation.
- Camera focus target.
- Selected/highlight state.
- Optional sound effect.
- Disabled/unsupported state when asset support is absent.

Controls:
- Open selected / close selected.
- Open all supported components.
- Close all components.
- Reset mechanical state.

Important: simultaneous open states must be validated for physical plausibility and mesh collision. Do not force all components open if the chosen model does not support it.

## Configurator
- Paint selection.
- Wheel selection.
- Caliper colour selection.
- Window tint selection.
- Interior material selection.
- Seat colour selection.
- Dashboard finish selection.
- Reset defaults.
- Save/restore configuration locally.
- Display selected option labels.

## Performance and content
- Static specification cards.
- Animated number reveals (no misleading counters).
- Engineering descriptions.
- Gallery filters and lightbox.
- Video playback with controls.
- Brand story content.

## Nice-to-have, only after core completion
- Compare two saved configurations locally.
- Shareable configuration encoded in URL.
- Screenshot capture of current 3D view, if reliable and tested.
- Additional environment presets.
