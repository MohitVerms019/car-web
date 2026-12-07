export const PAINT_OPTIONS = [
  {
    id: 'champagne-gold',
    name: 'Aurora Champagne',
    finish: 'Liquid Metallic',
    hex: '#C6A15B',
    metalness: 0.76,
    roughness: 0.2,
  },
  {
    id: 'obsidian-noir',
    name: 'Obsidian Noir',
    finish: 'Deep Gloss',
    hex: '#15171c',
    metalness: 0.65,
    roughness: 0.16,
  },
  {
    id: 'chalk-ivory',
    name: 'Alabaster Chalk',
    finish: 'Ceramic Solid',
    hex: '#dcd8cf',
    metalness: 0.25,
    roughness: 0.22,
  },
  {
    id: 'verde-track',
    name: 'Verde Corsa Matte',
    finish: 'Satin Stealth',
    hex: '#1f3a32',
    metalness: 0.55,
    roughness: 0.42,
  },
  {
    id: 'crimson-veloce',
    name: 'Rosso Stradale',
    finish: 'Tri-Coat Metallic',
    hex: '#8f1b24',
    metalness: 0.68,
    roughness: 0.18,
  },
  {
    id: 'glacier-silver',
    name: 'Titanium Frost',
    finish: 'Brushed Liquid Metal',
    hex: '#8d96a3',
    metalness: 0.88,
    roughness: 0.22,
  },
];

export const WHEEL_OPTIONS = [
  {
    id: 'forged',
    name: '10-Spoke Y Forged',
    spec: '20" Front / 21" Rear • Brushed Alloy',
    rimColor: '#c6cbd2',
  },
  {
    id: 'aero',
    name: 'Carbon Aero Blade',
    spec: '20" Front / 21" Rear • Carbon Fairing',
    rimColor: '#9aa0a8',
  },
  {
    id: 'track',
    name: 'Monoblock 6-Spoke',
    spec: '20" Front / 21" Rear • Satin Titanium',
    rimColor: '#6f757e',
  },
];

export const CALIPER_OPTIONS = [
  { id: 'champagne', name: 'Champagne Anodised', hex: '#C6A15B' },
  { id: 'crimson', name: 'Rosso Brembo', hex: '#b81d2a' },
  { id: 'stealth', name: 'Stealth Graphite', hex: '#2e323a' },
  { id: 'acid', name: 'Volt Lime', hex: '#a6cf2e' },
];

export const WINDOW_TINT_OPTIONS = [
  { id: 'clear', name: 'Crystal Clear', hex: '#222b35', opacity: 0.28 },
  { id: 'smoke', name: 'Factory Smoke', hex: '#141a22', opacity: 0.46 },
  { id: 'privacy', name: 'Obsidian Privacy', hex: '#090b0f', opacity: 0.72 },
];

export const INTERIOR_MATERIAL_OPTIONS = [
  { id: 'obsidian-leather', name: 'Obsidian Full-Grain Leather', hex: '#17161a', roughness: 0.68 },
  { id: 'alcantara-slate', name: 'Slate Race Alcantara', hex: '#24272e', roughness: 0.92 },
  { id: 'saddle-tan', name: 'Heritage Saddle Hide', hex: '#5c3c24', roughness: 0.62 },
];

export const SEAT_COLOUR_OPTIONS = [
  { id: 'espresso', name: 'Dark Espresso', hex: '#27221e' },
  { id: 'ivory', name: 'Warm Ivory Stitch', hex: '#cfc8bc' },
  { id: 'cognac', name: 'Cognac Tan', hex: '#7c4826' },
  { id: 'crimson-hide', name: 'Oxblood Red', hex: '#631c22' },
];

export const DASHBOARD_FINISH_OPTIONS = [
  { id: 'forged-carbon', name: 'Forged Carbon Weave', hex: '#1c1e24', metalness: 0.4, roughness: 0.35 },
  { id: 'brushed-titanium', name: 'Brushed Titanium', hex: '#6c727c', metalness: 0.85, roughness: 0.28 },
  { id: 'champagne-weave', name: 'Champagne Metallic Trim', hex: '#9e8252', metalness: 0.75, roughness: 0.3 },
];

export const ENVIRONMENT_PRESETS = [
  { id: 'studio', label: 'Dark Studio', description: 'High-contrast sculptural rim lighting' },
  { id: 'atelier', label: 'Warm Atelier', description: 'Soft amber gallery overhead wash' },
  { id: 'daylight', label: 'Alpine Overcast', description: 'Balanced neutral exterior reflection' },
];

export const CAMERA_PRESETS = {
  threeQuarter: { label: '3/4 Hero', position: [4.2, 1.75, 4.35], target: [0, 0.52, 0] },
  front: { label: 'Front', position: [0, 1.05, 5.2], target: [0, 0.48, 0.3] },
  rear: { label: 'Rear', position: [0, 1.25, -5.2], target: [0, 0.55, -0.3] },
  sideLeft: { label: 'Left Side', position: [5.4, 1.15, 0], target: [0, 0.5, 0] },
  sideRight: { label: 'Right Side', position: [-5.4, 1.15, 0], target: [0, 0.5, 0] },
  top: { label: 'Top', position: [0, 6.2, 0.4], target: [0, 0.4, 0] },
  interior: { label: 'Cabin', position: [1.55, 1.35, 1.15], target: [0, 0.56, 0.1] },
  hoodFocus: { label: 'Frunk Focus', position: [1.9, 1.65, 3.1], target: [0, 0.55, 1.45] },
  driverDoorFocus: { label: 'Driver Door', position: [3.2, 1.45, 1.6], target: [0.65, 0.65, 0.1] },
  passengerDoorFocus: { label: 'Passenger Door', position: [-3.2, 1.45, 1.6], target: [-0.65, 0.65, 0.1] },
  engineFocus: { label: 'Engine Bay', position: [1.9, 1.9, -2.9], target: [0, 0.68, -1.25] },
  spoilerFocus: { label: 'Rear Wing', position: [2.1, 1.35, -3.5], target: [0, 0.8, -2.05] },
  mirrorFocus: { label: 'Wing Mirror', position: [2.1, 1.08, 1.5], target: [0.92, 0.72, 0.42] },
  fuelFocus: { label: 'Fuel Port', position: [2.4, 1.15, -0.8], target: [0.9, 0.76, -0.84] },
};
