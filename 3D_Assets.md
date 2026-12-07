# 3D Asset Requirements

## 1. Required primary asset
One detailed supercar model delivered as GLB/glTF. The asset must be licensed for use in this project and suitable for web distribution.

## 2. Required model structure
The model must expose clearly named meshes, material slots, animation clips or pivot groups for every supported interaction.

Suggested naming:
```text
Car_Root
├── Body_Main
├── Glass_Windshield
├── Glass_Side
├── Door_Driver
│   └── Pivot_Door_Driver
├── Door_Passenger
│   └── Pivot_Door_Passenger
├── Hood_Front
│   └── Pivot_Hood_Front
├── Engine_Cover_Rear
│   └── Pivot_Engine_Cover
├── Trunk
├── Fuel_Cap
├── Window_Driver
├── Window_Passenger
├── Spoiler
├── Mirror_Left
├── Mirror_Right
├── Wheel_Front_Left
├── Wheel_Front_Right
├── Wheel_Rear_Left
├── Wheel_Rear_Right
├── Caliper_*
├── Headlight_*
├── Interior_*
└── Engine_Assembly
```
Names are a proposed convention, not a guarantee that every car has every component. Confirm actual names against the chosen model.

## 3. Mechanical rigging
- Door pivots must be positioned at real hinge locations.
- Hood and engine-cover pivots must be aligned to their hinge axes.
- Trunk and fuel-cap pivots must be correctly oriented.
- Window movement must follow the intended track.
- Spoiler and mirror mechanisms need appropriate pivots or authored clips.
- Components must not detach, teleport or rotate around their mesh centre by mistake.
- Define closed and open transforms/animation clips and verify them in Blender before web integration.

## 4. Materials
Use distinct material slots for body paint, glass, tyres, wheels, calipers, trim, leather, fabric, carbon fibre, metal and lights. Separate material slots are required for every configurable region.

## 5. Textures and delivery
- Prefer GLB for a self-contained asset.
- Use sensible texture dimensions and compression.
- Keep source Blender files separately for editing.
- Include a text asset manifest with model source, licence, file size, mesh names, material names and animation clip names.
- Provide a low-detail fallback model or high-quality static renders if feasible.

## 6. Asset validation checklist
- Model scale and orientation are correct.
- Origin and pivots are correct.
- All intended meshes have stable names.
- Materials are independently addressable.
- Animation clips play correctly.
- No missing textures.
- No hidden or duplicate geometry causing rendering issues.
- Model loads in the target browser.
- Licence permits the intended use.

## 7. Critical constraint
Do not promise a mechanical interaction until the chosen asset contains the required mesh, rig or animation. If a component is not present or cannot be separated correctly, record it as unsupported rather than faking the interaction.
