# Testing and Acceptance Checklist

## Navigation and pages
- [ ] All seven routes load directly.
- [ ] Navigation links work.
- [ ] Active page is indicated.
- [ ] Browser back/forward works.
- [ ] Unknown route has a useful not-found page.
- [ ] Footer links work.

## 3D viewer
- [ ] Model loads.
- [ ] Loading progress/fallback appears correctly.
- [ ] Rotation works with mouse.
- [ ] Rotation works with touch.
- [ ] Zoom limits work.
- [ ] Camera presets frame the car correctly.
- [ ] Reset camera works.
- [ ] Hotspots select the correct component.

## Mechanical Experience
- [ ] Each displayed component is present in the model.
- [ ] Door pivots are correct.
- [ ] Front hood opens around its hinge.
- [ ] Rear engine cover opens around its hinge.
- [ ] Trunk and fuel cap work if supported.
- [ ] Windows move along their intended path if supported.
- [ ] Spoiler and mirrors animate if supported.
- [ ] Open/close state is accurate.
- [ ] Open All and Close All handle supported components.
- [ ] No severe component collisions or detached geometry.
- [ ] Camera focus works.
- [ ] Sound can be muted.

## Configurator
- [ ] Paint options update the body only.
- [ ] Wheel options update the correct wheels.
- [ ] Caliper colours update correct meshes.
- [ ] Tint affects intended glass only.
- [ ] Interior options update correct materials.
- [ ] Reset restores defaults.
- [ ] Save and restore work in the same browser.

## Accessibility and responsive
- [ ] Keyboard navigation works.
- [ ] Focus styles are visible.
- [ ] Buttons have accessible labels.
- [ ] Reduced motion is respected.
- [ ] Mobile navigation works.
- [ ] Touch targets are usable.
- [ ] Content remains accessible without WebGL.

## Performance and release
- [ ] No missing asset requests.
- [ ] No critical console errors.
- [ ] Heavy media is lazy-loaded.
- [ ] 3D quality adapts on weaker devices.
- [ ] Production build succeeds.
- [ ] Deployed direct routes refresh correctly.
