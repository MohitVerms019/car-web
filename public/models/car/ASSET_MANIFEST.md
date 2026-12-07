# AURORA 3D Asset Manifest

- **File**: `public/models/car/aurora.glb`
- **Format**: Binary glTF 2.0 (`.glb`), ~604 KB
- **Generator**: `scripts/generateCarGlb.mjs` (procedural Three.js geometry exported via `GLTFExporter`)
- **License**: Project-original procedural asset created for AURORA — 3D Automotive Experience (MIT / internal project use).
- **Scale & Orientation**: Real-world metric scale (1 unit = 1 meter), Y-up, +Z forward, centered on ground plane (`y = 0`).

## Rigged Hinge Pivots & Movable Components
| Component | Pivot / Node Name | Mechanism | Supported |
| :--- | :--- | :--- | :--- |
| Driver Door | `Pivot_Door_Driver` | Dihedral A-pillar hinge rotation | Yes |
| Passenger Door | `Pivot_Door_Passenger` | Dihedral A-pillar hinge rotation | Yes |
| Front Hood (Frunk) | `Pivot_Hood_Front` | Cowl-hinged upward rotation | Yes |
| Rear Engine Cover | `Pivot_Engine_Cover` | Clamshell upward hinge rotation | Yes |
| Active Rear Spoiler | `Pivot_Spoiler` | Vertical deployment + pitch angle | Yes |
| Side Mirrors | `Pivot_Mirror_Left`, `Pivot_Mirror_Right` | Inward fold rotation | Yes |
| Side Windows | `Window_Driver`, `Window_Passenger` | Vertical track translation | Yes |
| Fuel / Charge Cap | `Pivot_Fuel_Cap` | Side-hinge swing rotation | Yes |
| Headlights | `Headlight_Left`, `Headlight_Right` | Emissive intensity control | Yes |
| Separate Rear Boot/Trunk | — | Mid-engine layout uses Front Frunk (`Hood_Front`) | Unsupported (N/A) |

## Material Slots (15)
`mat_body_paint`, `mat_glass`, `mat_carbon`, `mat_trim`, `mat_tyre`, `mat_wheel_rim`, `mat_caliper`, `mat_rotor`, `mat_interior`, `mat_seat`, `mat_dashboard`, `mat_metal_engine`, `mat_gold_foil`, `mat_headlight`, `mat_taillight`.

## Wheel Design Variants
Embedded per-wheel sub-groups toggled via visibility without reloading GLB:
- `*_Style_Forged` (10-Spoke Y Forged)
- `*_Style_Aero` (Carbon Aero Blade)
- `*_Style_Track` (Monoblock 6-Spoke)
