/**
 * Procedural GLB Asset Generator for AURORA V12-E Supercar
 * Builds a multi-part, properly pivoted, multi-material 3D vehicle using Three.js
 * and exports it as a self-contained binary glTF (.glb) to public/models/car/aurora.glb.
 */
import fs from 'node:fs';
import path from 'node:path';
import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

// Minimal FileReader polyfill for Node so GLTFExporter binary mode works seamlessly
if (typeof globalThis.FileReader === 'undefined') {
  globalThis.FileReader = class NodeFileReader {
    readAsArrayBuffer(blob) {
      blob.arrayBuffer().then((buffer) => {
        this.result = buffer;
        if (typeof this.onloadend === 'function') this.onloadend({ target: this });
        if (typeof this.onload === 'function') this.onload({ target: this });
      });
    }
    readAsDataURL(blob) {
      blob.arrayBuffer().then((buffer) => {
        const base64 = Buffer.from(buffer).toString('base64');
        this.result = `data:${blob.type || 'application/octet-stream'};base64,${base64}`;
        if (typeof this.onloadend === 'function') this.onloadend({ target: this });
        if (typeof this.onload === 'function') this.onload({ target: this });
      });
    }
  };
}

function createMaterials() {
  return {
    bodyPaint: new THREE.MeshPhysicalMaterial({
      name: 'mat_body_paint',
      color: new THREE.Color('#c8a96e'),
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      name: 'mat_glass',
      color: new THREE.Color('#141a22'),
      metalness: 0.05,
      roughness: 0.05,
      transparent: true,
      opacity: 0.42,
    }),
    carbon: new THREE.MeshStandardMaterial({
      name: 'mat_carbon',
      color: new THREE.Color('#18191d'),
      metalness: 0.35,
      roughness: 0.42,
    }),
    trim: new THREE.MeshStandardMaterial({
      name: 'mat_trim',
      color: new THREE.Color('#0c0d10'),
      metalness: 0.2,
      roughness: 0.65,
    }),
    tyre: new THREE.MeshStandardMaterial({
      name: 'mat_tyre',
      color: new THREE.Color('#151618'),
      metalness: 0.04,
      roughness: 0.88,
    }),
    wheelRim: new THREE.MeshStandardMaterial({
      name: 'mat_wheel_rim',
      color: new THREE.Color('#c6cbd2'),
      metalness: 0.92,
      roughness: 0.2,
    }),
    caliper: new THREE.MeshStandardMaterial({
      name: 'mat_caliper',
      color: new THREE.Color('#c8a96e'),
      metalness: 0.55,
      roughness: 0.3,
    }),
    rotor: new THREE.MeshStandardMaterial({
      name: 'mat_rotor',
      color: new THREE.Color('#5a5e66'),
      metalness: 0.82,
      roughness: 0.36,
    }),
    interior: new THREE.MeshStandardMaterial({
      name: 'mat_interior',
      color: new THREE.Color('#17161a'),
      metalness: 0.08,
      roughness: 0.72,
    }),
    seat: new THREE.MeshStandardMaterial({
      name: 'mat_seat',
      color: new THREE.Color('#27221e'),
      metalness: 0.06,
      roughness: 0.68,
    }),
    dashboard: new THREE.MeshStandardMaterial({
      name: 'mat_dashboard',
      color: new THREE.Color('#1c1e24'),
      metalness: 0.4,
      roughness: 0.35,
    }),
    metalEngine: new THREE.MeshStandardMaterial({
      name: 'mat_metal_engine',
      color: new THREE.Color('#8e959e'),
      metalness: 0.88,
      roughness: 0.28,
    }),
    goldFoil: new THREE.MeshStandardMaterial({
      name: 'mat_gold_foil',
      color: new THREE.Color('#d4a84f'),
      metalness: 0.9,
      roughness: 0.22,
    }),
    headlight: new THREE.MeshStandardMaterial({
      name: 'mat_headlight',
      color: new THREE.Color('#f7fbff'),
      emissive: new THREE.Color('#dceeff'),
      emissiveIntensity: 3.0,
      roughness: 0.1,
    }),
    taillight: new THREE.MeshStandardMaterial({
      name: 'mat_taillight',
      color: new THREE.Color('#ff1e2d'),
      emissive: new THREE.Color('#ff1525'),
      emissiveIntensity: 2.8,
      roughness: 0.15,
    }),
  };
}

/**
 * Create a smooth extruded profile centered along X (width), drawn in the Z-Y plane.
 * After extrusion along Z (which becomes X after rotation), centers at X=0.
 */
function createSideExtrude(points, width, bevelSize = 0.04, bevelSegments = 4) {
  const shape = new THREE.Shape();
  shape.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    shape.lineTo(points[i][0], points[i][1]);
  }
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth: width,
    bevelEnabled: bevelSize > 0,
    bevelThickness: bevelSize,
    bevelSize,
    bevelSegments,
    curveSegments: 24,
  });
  // Shape was drawn with (z, y). Extrusion goes along +Z_geom.
  // Rotate -PI/2 around Y: X_geom (z) -> +Z_world? Let's verify:
  // Rx(-PI/2) vs Ry(-PI/2):
  // Ry(-PI/2): (x, y, z) -> (-z, y, x). Wait: Ry(+PI/2): (x, y, z) -> (z, y, -x).
  // Easier: rotateY(-Math.PI / 2) puts x_shape on +Z_world? Wait:
  // [cos(-90) 0 sin(-90)] [x]   [-z]
  // [0        1 0       ] [y] = [ y]
  // [-sin(-90)0 cos(-90)] [z]   [ x]
  // Yes! x_shape becomes +Z_world, y_shape stays +Y_world, and z_extrude becomes -X_world!
  geom.translate(0, 0, -width / 2);
  geom.rotateY(-Math.PI / 2);
  geom.computeVertexNormals();
  return geom;
}

function createWheelAssembly(name, radius, width, isLeft, mats) {
  const wheelGroup = new THREE.Group();
  wheelGroup.name = name;
  const sideSign = isLeft ? 1 : -1;

  // Tyre outer ring using LatheGeometry for realistic shoulder profile
  const rimRadius = radius * 0.68;
  const halfW = width / 2;
  const tyrePoints = [
    new THREE.Vector2(rimRadius, -halfW * 0.88),
    new THREE.Vector2(radius * 0.96, -halfW),
    new THREE.Vector2(radius, -halfW * 0.82),
    new THREE.Vector2(radius, halfW * 0.82),
    new THREE.Vector2(radius * 0.96, halfW),
    new THREE.Vector2(rimRadius, halfW * 0.88),
  ];
  const tyreGeom = new THREE.LatheGeometry(tyrePoints, 40);
  tyreGeom.rotateZ(Math.PI / 2);
  const tyreMesh = new THREE.Mesh(tyreGeom, mats.tyre);
  tyreMesh.name = `${name}_Tyre`;
  tyreMesh.castShadow = true;
  tyreMesh.receiveShadow = true;
  wheelGroup.add(tyreMesh);

  // Outer barrel
  const barrelGeom = new THREE.CylinderGeometry(rimRadius, rimRadius * 0.96, width * 0.82, 36, 1, true);
  barrelGeom.rotateZ(Math.PI / 2);
  const barrelMesh = new THREE.Mesh(barrelGeom, mats.carbon);
  barrelMesh.name = `${name}_Barrel`;
  wheelGroup.add(barrelMesh);

  // Inner lip ring
  const lipGeom = new THREE.TorusGeometry(rimRadius * 0.97, 0.015, 12, 40);
  lipGeom.rotateY(Math.PI / 2);
  const lipMesh = new THREE.Mesh(lipGeom, mats.wheelRim);
  lipMesh.position.x = sideSign * (halfW * 0.78);
  lipMesh.name = `${name}_Lip`;
  wheelGroup.add(lipMesh);

  // Center lock hub
  const hubGeom = new THREE.CylinderGeometry(0.055, 0.068, 0.05, 24);
  hubGeom.rotateZ(Math.PI / 2);
  const hubMesh = new THREE.Mesh(hubGeom, mats.caliper);
  hubMesh.position.x = sideSign * (halfW * 0.58);
  hubMesh.name = `${name}_CenterLock`;
  wheelGroup.add(hubMesh);

  // Style 1: Forged 10-Spoke Y (default)
  const forgedGroup = new THREE.Group();
  forgedGroup.name = `${name}_Style_Forged`;
  for (let i = 0; i < 5; i++) {
    const baseAngle = (i / 5) * Math.PI * 2;
    for (const offset of [-0.16, 0.16]) {
      const spokeGeom = new THREE.BoxGeometry(0.022, rimRadius * 0.88, 0.024);
      const spoke = new THREE.Mesh(spokeGeom, mats.wheelRim);
      const a = baseAngle + offset;
      const rMid = rimRadius * 0.48;
      spoke.position.set(sideSign * (halfW * 0.52), Math.cos(a) * rMid, Math.sin(a) * rMid);
      spoke.rotation.x = a;
      forgedGroup.add(spoke);
    }
  }
  wheelGroup.add(forgedGroup);

  // Style 2: Aero Carbon Blade
  const aeroGroup = new THREE.Group();
  aeroGroup.name = `${name}_Style_Aero`;
  aeroGroup.visible = false;
  const aeroDiscGeom = new THREE.CylinderGeometry(rimRadius * 0.92, rimRadius * 0.88, 0.02, 36);
  aeroDiscGeom.rotateZ(Math.PI / 2);
  const aeroDisc = new THREE.Mesh(aeroDiscGeom, mats.carbon);
  aeroDisc.position.x = sideSign * (halfW * 0.56);
  aeroGroup.add(aeroDisc);
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const finGeom = new THREE.BoxGeometry(0.018, rimRadius * 0.72, 0.045);
    const fin = new THREE.Mesh(finGeom, mats.wheelRim);
    const rMid = rimRadius * 0.52;
    fin.position.set(sideSign * (halfW * 0.62), Math.cos(a) * rMid, Math.sin(a) * rMid);
    fin.rotation.x = a + 0.25;
    aeroGroup.add(fin);
  }
  wheelGroup.add(aeroGroup);

  // Style 3: Track Monoblock 6-Spoke
  const trackGroup = new THREE.Group();
  trackGroup.name = `${name}_Style_Track`;
  trackGroup.visible = false;
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const spokeGeom = new THREE.BoxGeometry(0.028, rimRadius * 0.92, 0.036);
    const spoke = new THREE.Mesh(spokeGeom, mats.wheelRim);
    const rMid = rimRadius * 0.47;
    spoke.position.set(sideSign * (halfW * 0.54), Math.cos(a) * rMid, Math.sin(a) * rMid);
    spoke.rotation.x = a;
    trackGroup.add(spoke);
  }
  wheelGroup.add(trackGroup);

  return wheelGroup;
}

function createBrakeAssembly(name, wheelRadius, isLeft, mats) {
  const group = new THREE.Group();
  group.name = name;
  const sideSign = isLeft ? 1 : -1;

  // Carbon ceramic rotor
  const rotorGeom = new THREE.CylinderGeometry(wheelRadius * 0.54, wheelRadius * 0.54, 0.026, 36);
  rotorGeom.rotateZ(Math.PI / 2);
  const rotor = new THREE.Mesh(rotorGeom, mats.rotor);
  rotor.name = `${name}_Rotor`;
  group.add(rotor);

  // Brake caliper positioned toward cabin side
  const caliperGeom = new THREE.BoxGeometry(0.072, 0.16, 0.095);
  const caliper = new THREE.Mesh(caliperGeom, mats.caliper);
  caliper.name = `${name}_Caliper`;
  caliper.position.set(sideSign * 0.02, 0.05, -wheelRadius * 0.36);
  group.add(caliper);

  return group;
}

function buildAuroraCar() {
  const mats = createMaterials();
  const root = new THREE.Group();
  root.name = 'Car_Root';

  // 1. Carbon Underbody Floor & Aero Splitter / Diffuser
  const floorGeom = new THREE.BoxGeometry(1.78, 0.05, 4.35);
  const floorMesh = new THREE.Mesh(floorGeom, mats.carbon);
  floorMesh.name = 'Underbody_Floor';
  floorMesh.position.set(0, 0.125, -0.02);
  floorMesh.castShadow = true;
  floorMesh.receiveShadow = true;
  root.add(floorMesh);

  // Front Splitter
  const splitterPts = [
    [1.65, 0.09],
    [2.32, 0.095],
    [2.34, 0.135],
    [1.75, 0.16],
  ];
  const splitterGeom = createSideExtrude(splitterPts, 1.92, 0.02, 3);
  const splitterMesh = new THREE.Mesh(splitterGeom, mats.carbon);
  splitterMesh.name = 'Splitter_Front';
  splitterMesh.castShadow = true;
  root.add(splitterMesh);

  // Rear Venturi Diffuser
  const diffuserMesh = new THREE.Mesh(new THREE.BoxGeometry(1.78, 0.18, 0.45), mats.carbon);
  diffuserMesh.name = 'Diffuser_Rear';
  diffuserMesh.position.set(0, 0.19, -2.08);
  diffuserMesh.rotation.x = -0.18;
  root.add(diffuserMesh);

  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    const strake = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.48), mats.carbon);
    strake.position.set(i * 0.24, 0.17, -2.09);
    strake.rotation.x = -0.14;
    diffuserMesh.add(strake);
  }

  // Quad Exhaust Tips
  const exhaustGroup = new THREE.Group();
  exhaustGroup.name = 'Exhaust_Tips';
  for (const xPos of [-0.22, -0.1, 0.1, 0.22]) {
    const tipGeom = new THREE.CylinderGeometry(0.042, 0.046, 0.16, 20);
    tipGeom.rotateX(Math.PI / 2);
    const tip = new THREE.Mesh(tipGeom, mats.metalEngine);
    tip.position.set(xPos, 0.38, -2.26);
    exhaustGroup.add(tip);
  }
  root.add(exhaustGroup);

  // 2. Main Sculpted Chassis Spine & Side Pods (Body_Main)
  const bodyGroup = new THREE.Group();
  bodyGroup.name = 'Body_Main';

  // Center core spine (nose cone -> windshield base -> rear deck)
  const centerSpinePts = [
    [-2.22, 0.34],
    [-2.18, 0.72],
    [-1.78, 0.84],
    [-0.95, 0.92],
    [-0.45, 1.09],
    [0.12, 1.11],
    [0.92, 0.74],
    [1.88, 0.5],
    [2.24, 0.24],
    [2.16, 0.15],
    [-2.16, 0.16],
  ];
  const spineMesh = new THREE.Mesh(createSideExtrude(centerSpinePts, 0.98, 0.05, 4), mats.bodyPaint);
  spineMesh.name = 'Body_Center_Spine';
  spineMesh.castShadow = true;
  spineMesh.receiveShadow = true;
  bodyGroup.add(spineMesh);

  // Front & Rear Sculpted Fenders (Left & Right)
  for (const side of [1, -1]) {
    // Front fender haunch
    const fFenderPts = [
      [0.64, 0.18],
      [0.68, 0.68],
      [1.22, 0.77],
      [1.76, 0.66],
      [2.14, 0.34],
      [2.08, 0.17],
      [1.76, 0.17],
      [1.68, 0.49],
      [1.37, 0.56],
      [1.05, 0.49],
      [0.96, 0.18],
    ];
    const fFender = new THREE.Mesh(createSideExtrude(fFenderPts, 0.36, 0.055, 4), mats.bodyPaint);
    fFender.position.x = side * 0.72;
    fFender.castShadow = true;
    fFender.receiveShadow = true;
    bodyGroup.add(fFender);

    // Rear fender muscular haunch
    const rFenderPts = [
      [-2.18, 0.28],
      [-2.14, 0.78],
      [-1.58, 0.9],
      [-0.86, 0.86],
      [-0.64, 0.62],
      [-0.64, 0.18],
      [-0.98, 0.18],
      [-1.04, 0.51],
      [-1.37, 0.59],
      [-1.72, 0.51],
      [-1.82, 0.2],
    ];
    const rFender = new THREE.Mesh(createSideExtrude(rFenderPts, 0.4, 0.06, 4), mats.bodyPaint);
    rFender.position.x = side * 0.74;
    rFender.castShadow = true;
    rFender.receiveShadow = true;
    bodyGroup.add(rFender);

    // Side carbon intake blade & rocker skirt
    const rocker = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.1, 1.56), mats.carbon);
    rocker.position.set(side * 0.88, 0.17, 0.0);
    rocker.castShadow = true;
    bodyGroup.add(rocker);

    const intakeBlade = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.36, 0.42), mats.carbon);
    intakeBlade.position.set(side * 0.88, 0.52, -0.78);
    intakeBlade.rotation.y = side * 0.16;
    bodyGroup.add(intakeBlade);
  }

  // Roof Canopy Arch
  const roofPts = [
    [-0.62, 0.88],
    [-0.36, 1.12],
    [0.24, 1.12],
    [0.54, 0.94],
    [0.44, 0.89],
    [-0.5, 0.84],
  ];
  const roofMesh = new THREE.Mesh(createSideExtrude(roofPts, 1.06, 0.04, 3), mats.carbon);
  roofMesh.name = 'Body_Roof_Canopy';
  roofMesh.castShadow = true;
  bodyGroup.add(roofMesh);

  root.add(bodyGroup);

  // 3. Windshield & Rear Glass
  const windshieldPts = [
    [0.26, 1.1],
    [0.98, 0.72],
    [0.94, 0.68],
    [0.22, 1.05],
  ];
  const windshield = new THREE.Mesh(createSideExtrude(windshieldPts, 1.16, 0.015, 2), mats.glass);
  windshield.name = 'Glass_Windshield';
  root.add(windshield);

  const rearGlassPts = [
    [-0.68, 0.91],
    [-0.32, 1.09],
    [-0.32, 1.04],
    [-0.68, 0.86],
  ];
  const rearGlass = new THREE.Mesh(createSideExtrude(rearGlassPts, 1.0, 0.01, 2), mats.glass);
  rearGlass.name = 'Glass_Rear';
  root.add(rearGlass);

  // 4. Headlights & Taillight Blade
  const headlightLeft = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.036, 0.14), mats.headlight);
  headlightLeft.name = 'Headlight_Left';
  headlightLeft.position.set(0.68, 0.48, 2.02);
  headlightLeft.rotation.set(0.24, -0.22, -0.14);
  root.add(headlightLeft);

  const headlightRight = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.036, 0.14), mats.headlight);
  headlightRight.name = 'Headlight_Right';
  headlightRight.position.set(-0.68, 0.48, 2.02);
  headlightRight.rotation.set(0.24, 0.22, 0.14);
  root.add(headlightRight);

  const taillightBar = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.038, 0.06), mats.taillight);
  taillightBar.name = 'Taillight_Bar';
  taillightBar.position.set(0, 0.67, -2.21);
  root.add(taillightBar);

  // 5. Interior Cabin (Seats, Dashboard, Console, Steering Wheel)
  const interiorGroup = new THREE.Group();
  interiorGroup.name = 'Interior_Cabin';

  const tubFloor = new THREE.Mesh(new THREE.BoxGeometry(1.36, 0.04, 1.3), mats.interior);
  tubFloor.position.set(0, 0.22, 0.04);
  interiorGroup.add(tubFloor);

  // Dashboard
  const dashMesh = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.22, 0.42), mats.dashboard);
  dashMesh.name = 'Interior_Dashboard';
  dashMesh.position.set(0, 0.64, 0.56);
  interiorGroup.add(dashMesh);

  // Center Console
  const consoleMesh = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 1.05), mats.dashboard);
  consoleMesh.name = 'Interior_Console';
  consoleMesh.position.set(0, 0.36, 0.1);
  interiorGroup.add(consoleMesh);

  // Steering Wheel (Driver side = +X)
  const steerGroup = new THREE.Group();
  steerGroup.name = 'Interior_SteeringWheel';
  steerGroup.position.set(0.36, 0.66, 0.34);
  steerGroup.rotation.x = -0.35;
  const wheelRing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 12, 28), mats.carbon);
  steerGroup.add(wheelRing);
  const wheelHub = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.03), mats.dashboard);
  steerGroup.add(wheelHub);
  interiorGroup.add(steerGroup);

  // Twin Sport Bucket Seats
  for (const [seatName, xPos] of [
    ['Interior_Seat_Driver', 0.36],
    ['Interior_Seat_Passenger', -0.36],
  ]) {
    const seatGroup = new THREE.Group();
    seatGroup.name = seatName;
    const base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.1, 0.48), mats.seat);
    base.position.set(xPos, 0.29, -0.05);
    seatGroup.add(base);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.56, 0.1), mats.seat);
    back.position.set(xPos, 0.58, -0.27);
    back.rotation.x = -0.22;
    seatGroup.add(back);
    const headrest = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.16, 0.09), mats.seat);
    headrest.position.set(xPos, 0.87, -0.33);
    seatGroup.add(headrest);
    interiorGroup.add(seatGroup);
  }
  root.add(interiorGroup);

  // 6. Front Luggage Bay (visible when Hood_Front opens)
  const frunkGroup = new THREE.Group();
  frunkGroup.name = 'Frunk_Bay';
  const frunkTub = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.18, 0.72), mats.trim);
  frunkTub.position.set(0, 0.36, 1.48);
  frunkGroup.add(frunkTub);
  root.add(frunkGroup);

  // 7. V12-E Engine Assembly (visible when Engine_Cover_Rear opens)
  const engineGroup = new THREE.Group();
  engineGroup.name = 'Engine_Assembly';
  const block = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.28, 0.88), mats.metalEngine);
  block.position.set(0, 0.52, -1.24);
  engineGroup.add(block);

  // Twin carbon intake plenums & gold heat shields
  for (const side of [-0.18, 0.18]) {
    const plenum = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 0.72, 16), mats.carbon);
    plenum.rotation.x = Math.PI / 2;
    plenum.position.set(side, 0.69, -1.24);
    engineGroup.add(plenum);

    const heatShield = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.78), mats.goldFoil);
    heatShield.position.set(side * 1.65, 0.56, -1.24);
    engineGroup.add(heatShield);
  }
  // X-brace strut bar
  for (const angle of [0.55, -0.55]) {
    const brace = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.82, 10), mats.carbon);
    brace.rotation.set(Math.PI / 2, 0, angle);
    brace.position.set(0, 0.78, -1.24);
    engineGroup.add(brace);
  }
  root.add(engineGroup);

  // 8. RIGGED MOVABLE COMPONENTS WITH REAL HINGE PIVOTS

  // 8a. Driver & Passenger Dihedral Doors + Windows + Folding Mirrors
  for (const isDriver of [true, false]) {
    const side = isDriver ? 1 : -1;
    const tag = isDriver ? 'Driver' : 'Passenger';
    const mirrorTag = isDriver ? 'Left' : 'Right';

    const doorPivot = new THREE.Group();
    doorPivot.name = `Pivot_Door_${tag}`;
    // Real A-pillar hinge location
    doorPivot.position.set(side * 0.78, 0.44, 0.62);

    const doorGroup = new THREE.Group();
    doorGroup.name = `Door_${tag}`;

    // Sculpted door skin relative to hinge at (side*0.78, 0.44, 0.62)
    // Spans z from 0 (hinge) to -1.18 (B-pillar)
    const doorSkinPts = [
      [-1.16, -0.22],
      [-1.12, 0.28],
      [-0.1, 0.26],
      [0.02, 0.12],
      [0.02, -0.22],
    ];
    const doorSkin = new THREE.Mesh(createSideExtrude(doorSkinPts, 0.1, 0.025, 3), mats.bodyPaint);
    doorSkin.position.set(side * 0.06, 0, 0);
    doorSkin.castShadow = true;
    doorSkin.receiveShadow = true;
    doorGroup.add(doorSkin);

    // Inner door card
    const doorCard = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.38, 1.04), mats.interior);
    doorCard.position.set(side * -0.01, 0.02, -0.56);
    doorGroup.add(doorCard);

    // Frameless Side Window (slides vertically along door track)
    const winPts = [
      [-1.06, 0.27],
      [-0.86, 0.56],
      [-0.36, 0.56],
      [-0.08, 0.28],
    ];
    const winMesh = new THREE.Mesh(createSideExtrude(winPts, 0.016, 0.004, 1), mats.glass);
    winMesh.name = `Window_${tag}`;
    winMesh.position.set(side * 0.01, 0.02, 0);
    doorGroup.add(winMesh);

    // Folding Side Mirror on door shoulder
    const mirrorPivot = new THREE.Group();
    mirrorPivot.name = `Pivot_Mirror_${mirrorTag}`;
    mirrorPivot.position.set(side * 0.12, 0.29, -0.18);

    const mirrorArm = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.026, 0.045), mats.carbon);
    mirrorArm.position.set(side * 0.06, 0.01, 0);
    mirrorPivot.add(mirrorArm);

    const mirrorCap = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.075, 0.095), mats.bodyPaint);
    mirrorCap.name = `Mirror_${mirrorTag}`;
    mirrorCap.position.set(side * 0.14, 0.03, -0.02);
    mirrorCap.castShadow = true;
    mirrorPivot.add(mirrorCap);

    doorGroup.add(mirrorPivot);
    doorPivot.add(doorGroup);
    root.add(doorPivot);
  }

  // 8b. Front Hood (Frunk) hinged at windshield cowl [0, 0.69, 0.94]
  const hoodPivot = new THREE.Group();
  hoodPivot.name = 'Pivot_Hood_Front';
  hoodPivot.position.set(0, 0.69, 0.94);

  const hoodPts = [
    [0.0, 0.03],
    [0.92, -0.18],
    [1.26, -0.4],
    [1.18, -0.45],
    [0.0, -0.04],
  ];
  const hoodMesh = new THREE.Mesh(createSideExtrude(hoodPts, 1.04, 0.03, 3), mats.bodyPaint);
  hoodMesh.name = 'Hood_Front';
  hoodMesh.castShadow = true;
  hoodPivot.add(hoodMesh);
  root.add(hoodPivot);

  // 8c. Rear Engine Cover hinged behind roof [0, 0.91, -0.66]
  const engineCoverPivot = new THREE.Group();
  engineCoverPivot.name = 'Pivot_Engine_Cover';
  engineCoverPivot.position.set(0, 0.91, -0.66);

  const engineCoverGroup = new THREE.Group();
  engineCoverGroup.name = 'Engine_Cover_Rear';
  const coverFrame = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.045, 1.24), mats.carbon);
  coverFrame.position.set(0, -0.04, -0.64);
  coverFrame.rotation.x = 0.08;
  coverFrame.castShadow = true;
  engineCoverGroup.add(coverFrame);

  // Louvers on engine cover
  for (let i = 0; i < 5; i++) {
    const louver = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.018, 0.09), mats.bodyPaint);
    louver.position.set(0, -0.01 - i * 0.015, -0.25 - i * 0.2);
    louver.rotation.x = 0.25;
    engineCoverGroup.add(louver);
  }
  engineCoverPivot.add(engineCoverGroup);
  root.add(engineCoverPivot);

  // 8d. Active Rear Spoiler
  const spoilerPivot = new THREE.Group();
  spoilerPivot.name = 'Pivot_Spoiler';
  spoilerPivot.position.set(0, 0.78, -2.06);

  const spoilerGroup = new THREE.Group();
  spoilerGroup.name = 'Spoiler';
  const wingBlade = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.032, 0.24), mats.carbon);
  wingBlade.position.set(0, 0.08, -0.06);
  wingBlade.rotation.x = 0.08;
  wingBlade.castShadow = true;
  spoilerGroup.add(wingBlade);

  for (const side of [-1, 1]) {
    const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.14, 0.28), mats.bodyPaint);
    endplate.position.set(side * 0.89, 0.07, -0.06);
    spoilerGroup.add(endplate);

    const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.12, 0.12), mats.trim);
    pylon.position.set(side * 0.42, 0.02, -0.02);
    spoilerGroup.add(pylon);
  }
  spoilerPivot.add(spoilerGroup);
  root.add(spoilerPivot);

  // 8e. Billet Fuel / Charge Cap on rear left haunch
  const fuelPivot = new THREE.Group();
  fuelPivot.name = 'Pivot_Fuel_Cap';
  fuelPivot.position.set(0.95, 0.76, -0.84);
  const fuelCap = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.016, 20), mats.wheelRim);
  fuelCap.name = 'Fuel_Cap';
  fuelCap.rotation.z = Math.PI / 2;
  fuelCap.position.set(0, 0, -0.04);
  fuelPivot.add(fuelCap);
  root.add(fuelPivot);

  // 9. Four Wheels & Brake Assemblies
  const wheelSpecs = [
    { name: 'Wheel_Front_Left', brake: 'Brake_Front_Left', pos: [0.85, 0.34, 1.37], r: 0.34, w: 0.27, left: true },
    { name: 'Wheel_Front_Right', brake: 'Brake_Front_Right', pos: [-0.85, 0.34, 1.37], r: 0.34, w: 0.27, left: false },
    { name: 'Wheel_Rear_Left', brake: 'Brake_Rear_Left', pos: [0.88, 0.36, -1.37], r: 0.36, w: 0.33, left: true },
    { name: 'Wheel_Rear_Right', brake: 'Brake_Rear_Right', pos: [-0.88, 0.36, -1.37], r: 0.36, w: 0.33, left: false },
  ];

  for (const spec of wheelSpecs) {
    const wheel = createWheelAssembly(spec.name, spec.r, spec.w, spec.left, mats);
    wheel.position.set(...spec.pos);
    root.add(wheel);

    const brake = createBrakeAssembly(spec.brake, spec.r, spec.left, mats);
    brake.position.set(spec.pos[0] - (spec.left ? 0.04 : -0.04), spec.pos[1], spec.pos[2]);
    root.add(brake);
  }

  return root;
}

async function run() {
  const outDir = path.resolve('public/models/car');
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, 'aurora.glb');

  const car = buildAuroraCar();
  const exporter = new GLTFExporter();

  const glbBuffer = await new Promise((resolve, reject) => {
    exporter.parse(
      car,
      (result) => resolve(Buffer.from(result)),
      (err) => reject(err),
      { binary: true }
    );
  });

  fs.writeFileSync(outPath, glbBuffer);

  // Collect mesh and material inventory for ASSET_MANIFEST.md
  const meshes = [];
  const pivots = [];
  const materials = new Set();
  car.traverse((obj) => {
    if (obj.name.startsWith('Pivot_')) pivots.push(obj.name);
    if (obj.isMesh) {
      if (obj.name) meshes.push(obj.name);
      if (obj.material?.name) materials.add(obj.material.name);
    }
  });

  console.log(`Generated ${outPath} (${(glbBuffer.byteLength / 1024).toFixed(1)} KB)`);
  console.log(`Pivots (${pivots.length}): ${pivots.join(', ')}`);
  console.log(`Named meshes (${meshes.length}): ${meshes.slice(0, 12).join(', ')}...`);
  console.log(`Materials (${materials.size}): ${[...materials].join(', ')}`);
}

run().catch((err) => {
  console.error('Failed to generate GLB:', err);
  process.exit(1);
});
