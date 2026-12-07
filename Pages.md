# Page Specifications

## 1. Home (`/`)
Purpose: establish brand identity and invite exploration.
Sections: navigation, hero car reveal, brand statement, design highlight, performance teaser, configure CTA, footer.
Interactions: hero camera animation, scroll reveals, navigation and CTA links.
Acceptance: hero works on desktop/mobile; content remains accessible if 3D fails.

## 2. Explore 3D (`/explore`)
Purpose: free inspection of the vehicle.
Controls: orbit/rotate, zoom, reset view, front/rear/side/top presets, hotspot selection, environment selection.
Acceptance: camera limits prevent disorienting movement; controls work with mouse and touch; a reset action is always available.

## 3. Mechanical Experience (`/mechanical`)
Purpose: inspect movable components.
Component candidates, only if supported by the asset:
- Driver door
- Passenger door
- Front hood
- Rear engine cover
- Boot/trunk
- Fuel cap
- Windows
- Active spoiler
- Side mirrors
- Headlights
Interactions: select component, focus camera, open/close, show component details, open all supported components, close all.
Acceptance: every control maps to an actual model component or authored animation; no fake movement; multiple open components are supported only if their geometry does not collide or create implausible results.

## 4. Configurator (`/configurator`)
Purpose: personalise the car appearance.
Groups: paint, wheel design, calipers, window tint, interior material, seat colour, dashboard finish.
Interactions: instant material updates, selected-state feedback, reset, local save and restore.
Acceptance: changes affect only intended meshes/materials; unavailable options are disabled or omitted.

## 5. Performance (`/performance`)
Purpose: communicate engineering and performance.
Sections: powertrain, power/torque, acceleration, top speed, braking, suspension, aerodynamics.
Acceptance: figures come from approved project data and are labelled as fictional concept specifications if the vehicle is fictional.

## 6. Gallery (`/gallery`)
Purpose: visual storytelling.
Categories: exterior, interior, details, environments and video.
Interactions: filters, image lightbox, video playback controls.
Acceptance: images have alt text; videos do not autoplay with sound.

## 7. About (`/about`)
Purpose: explain the fictional brand.
Sections: origin/story, design philosophy, engineering approach, brand values and contact/social links.
Acceptance: all links are valid; do not invent real contact details.
