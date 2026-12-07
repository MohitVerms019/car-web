// Fictional Concept Vehicle Specifications — AURORA V12-E Stradale
// Labelled explicitly as fictional concept specifications per project guidelines.

export const VEHICLE_META = {
  marque: 'AURORA',
  model: 'V12-E Concept',
  subtitle: 'Monocoque Hybrid Flagship — Fictional Concept Study',
  year: '2026',
  disclaimer:
    'All figures below are fictional concept specifications created exclusively for the AURORA digital showroom study.',
};

export const HERO_METRICS = [
  { label: 'Combined Output', value: '1,180', unit: 'HP (Concept)', note: '6.5L NA V12 + Axial e-Axle' },
  { label: '0–100 km/h', value: '2.3', unit: 'sec', note: 'Launch-calibrated AWD traction' },
  { label: 'Dry Weight', value: '1,340', unit: 'kg', note: 'Autoclaved carbon monocoque' },
  { label: 'Top Speed', value: '365', unit: 'km/h', note: 'Low-drag active DRS profile' },
];

export const PERFORMANCE_SECTIONS = [
  {
    id: 'powertrain',
    category: 'Powertrain',
    title: '6.5L Naturally Aspirated V12 + Tri-Motor Hybrid',
    summary:
      'A mid-mounted 65-degree V12 revving to 9,200 rpm pairs with dual front axial-flux electric motors and an integrated gearbox e-motor for instantaneous torque vectoring.',
    specs: [
      { label: 'Architecture', value: '6.5L NA V12 + 3 Axial-Flux Motors' },
      { label: 'Redline', value: '9,200 rpm' },
      { label: 'Transmission', value: '8-Speed Dual-Clutch Transaxle' },
      { label: 'Energy Storage', value: '4.8 kWh Structural Solid-State Pack' },
    ],
  },
  {
    id: 'acceleration',
    category: 'Power & Acceleration',
    title: 'Instantaneous Torque Fill, Unbroken Delivery',
    summary:
      'Electric torque fills shift transitions within 18 milliseconds, delivering linear propulsion from standstill through aerodynamic peak.',
    specs: [
      { label: 'Peak Power', value: '1,180 HP @ 8,900 rpm' },
      { label: 'Peak System Torque', value: '1,040 Nm' },
      { label: '0–100 km/h', value: '2.3 seconds' },
      { label: '0–200 km/h', value: '6.1 seconds' },
    ],
  },
  {
    id: 'braking',
    category: 'Braking & Chassis',
    title: 'Carbon-Ceramic Stopping Authority',
    summary:
      '420 mm front and 390 mm rear carbon-ceramic discs work alongside regenerative front axle harvesting and active rear airbrake pitch.',
    specs: [
      { label: 'Front Brakes', value: '420 mm CCM-R, 10-Piston Monoblock' },
      { label: 'Rear Brakes', value: '390 mm CCM-R, 6-Piston Monoblock' },
      { label: '100–0 km/h', value: '27.8 meters' },
      { label: 'Chassis Structure', value: 'Forged Carbon-Titanium Tub' },
    ],
  },
  {
    id: 'suspension',
    category: 'Suspension',
    title: 'Pushrod Inboard Active Dampers',
    summary:
      'Horizontal inboard pushrod dampers keep unsprung mass minimal while spool-valve actuators adjust ride height and roll stiffness in 4 milliseconds.',
    specs: [
      { label: 'Layout', value: 'Double Wishbone, Inboard Pushrod' },
      { label: 'Damping', value: '48V Electro-Hydraulic Active Spool' },
      { label: 'Front Lift', value: '+45 mm Urban Clearance Mode' },
      { label: 'Steering', value: 'Variable-Ratio + Rear-Axle Steer (2.5°)' },
    ],
  },
  {
    id: 'aerodynamics',
    category: 'Aerodynamics',
    title: 'Active Venturi Ground-Effect Sculpting',
    summary:
      'Full-length underbody Venturi tunnels, sculpted side intake blades, and a swan-neck active rear wing balance drag reduction with high-speed stability.',
    specs: [
      { label: 'Peak Downforce', value: '640 kg @ 280 km/h (Track Mode)' },
      { label: 'Drag Coefficient', value: '0.29 Cd (DRS Active)' },
      { label: 'Rear Wing', value: 'Dual-Actuator Swan-Neck Airbrake' },
      { label: 'Cooling Flow', value: 'Dual NACA Floor + Haunch Intakes' },
    ],
  },
];
