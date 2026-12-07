import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { useCarStore } from '../store/carStore';
import {
  PAINT_OPTIONS,
  WHEEL_OPTIONS,
  CALIPER_OPTIONS,
  WINDOW_TINT_OPTIONS,
  INTERIOR_MATERIAL_OPTIONS,
  SEAT_COLOUR_OPTIONS,
  DASHBOARD_FINISH_OPTIONS,
} from '../data/configurations';
import { prefersReducedMotion } from '../utils/webgl';

export default function CarModel({ interactive = true }) {
  const { scene } = useGLTF('/models/car/aurora.glb');
  const { invalidate } = useThree();

  // Clone scene graph and materials once per CarModel instance so state never leaks
  const { clonedScene, nodes, materials } = useMemo(() => {
    const clone = scene.clone(true);
    const nodeMap = {};
    const matMap = {};

    clone.traverse((obj) => {
      if (obj.name) {
        nodeMap[obj.name] = obj;
      }
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        if (obj.material) {
          const matName = obj.material.name;
          if (matName && !matMap[matName]) {
            matMap[matName] = obj.material.clone();
          }
          if (matName && matMap[matName]) {
            obj.material = matMap[matName];
          }
        }
      }
    });

    return { clonedScene: clone, nodes: nodeMap, materials: matMap };
  }, [scene]);

  const openComponents = useCarStore((s) => s.openComponents);
  const selectedPaint = useCarStore((s) => s.selectedPaint);
  const selectedWheelSet = useCarStore((s) => s.selectedWheelSet);
  const selectedCaliperColour = useCarStore((s) => s.selectedCaliperColour);
  const selectedWindowTint = useCarStore((s) => s.selectedWindowTint);
  const selectedInteriorMaterial = useCarStore((s) => s.selectedInteriorMaterial);
  const selectedSeatColour = useCarStore((s) => s.selectedSeatColour);
  const selectedDashboardFinish = useCarStore((s) => s.selectedDashboardFinish);
  const headlightsEnabled = useCarStore((s) => s.headlightsEnabled);
  const selectedPartId = useCarStore((s) => s.selectedPartId);
  const setModelLoaded = useCarStore((s) => s.setModelLoaded);

  useEffect(() => {
    setModelLoaded(true);
    invalidate();
  }, [setModelLoaded, invalidate]);

  // Apply Configurator materials & wheel style visibility
  useEffect(() => {
    const paint = PAINT_OPTIONS.find((p) => p.id === selectedPaint) || PAINT_OPTIONS[0];
    if (materials.mat_body_paint) {
      materials.mat_body_paint.color.set(paint.hex);
      materials.mat_body_paint.metalness = paint.metalness;
      materials.mat_body_paint.roughness = paint.roughness;
      materials.mat_body_paint.needsUpdate = true;
    }

    const wheel = WHEEL_OPTIONS.find((w) => w.id === selectedWheelSet) || WHEEL_OPTIONS[0];
    if (materials.mat_wheel_rim) {
      materials.mat_wheel_rim.color.set(wheel.rimColor);
      materials.mat_wheel_rim.needsUpdate = true;
    }

    const wheelNames = ['Wheel_Front_Left', 'Wheel_Front_Right', 'Wheel_Rear_Left', 'Wheel_Rear_Right'];
    for (const wName of wheelNames) {
      if (nodes[`${wName}_Style_Forged`]) {
        nodes[`${wName}_Style_Forged`].visible = selectedWheelSet === 'forged';
      }
      if (nodes[`${wName}_Style_Aero`]) {
        nodes[`${wName}_Style_Aero`].visible = selectedWheelSet === 'aero';
      }
      if (nodes[`${wName}_Style_Track`]) {
        nodes[`${wName}_Style_Track`].visible = selectedWheelSet === 'track';
      }
    }

    const caliper = CALIPER_OPTIONS.find((c) => c.id === selectedCaliperColour) || CALIPER_OPTIONS[0];
    if (materials.mat_caliper) {
      materials.mat_caliper.color.set(caliper.hex);
      materials.mat_caliper.needsUpdate = true;
    }

    const tint = WINDOW_TINT_OPTIONS.find((t) => t.id === selectedWindowTint) || WINDOW_TINT_OPTIONS[1];
    if (materials.mat_glass) {
      materials.mat_glass.color.set(tint.hex);
      materials.mat_glass.opacity = tint.opacity;
      materials.mat_glass.needsUpdate = true;
    }

    const interior =
      INTERIOR_MATERIAL_OPTIONS.find((m) => m.id === selectedInteriorMaterial) ||
      INTERIOR_MATERIAL_OPTIONS[0];
    if (materials.mat_interior) {
      materials.mat_interior.color.set(interior.hex);
      materials.mat_interior.roughness = interior.roughness;
      materials.mat_interior.needsUpdate = true;
    }

    const seat = SEAT_COLOUR_OPTIONS.find((s) => s.id === selectedSeatColour) || SEAT_COLOUR_OPTIONS[0];
    if (materials.mat_seat) {
      materials.mat_seat.color.set(seat.hex);
      materials.mat_seat.needsUpdate = true;
    }

    const dash =
      DASHBOARD_FINISH_OPTIONS.find((d) => d.id === selectedDashboardFinish) ||
      DASHBOARD_FINISH_OPTIONS[0];
    if (materials.mat_dashboard) {
      materials.mat_dashboard.color.set(dash.hex);
      materials.mat_dashboard.metalness = dash.metalness;
      materials.mat_dashboard.roughness = dash.roughness;
      materials.mat_dashboard.needsUpdate = true;
    }

    if (materials.mat_headlight) {
      materials.mat_headlight.emissiveIntensity = headlightsEnabled ? 3.2 : 0.08;
      materials.mat_headlight.needsUpdate = true;
    }
    if (materials.mat_taillight) {
      materials.mat_taillight.emissiveIntensity = headlightsEnabled ? 2.8 : 0.25;
      materials.mat_taillight.needsUpdate = true;
    }

    invalidate();
  }, [
    materials,
    nodes,
    selectedPaint,
    selectedWheelSet,
    selectedCaliperColour,
    selectedWindowTint,
    selectedInteriorMaterial,
    selectedSeatColour,
    selectedDashboardFinish,
    headlightsEnabled,
    invalidate,
  ]);

  // Smooth frame-by-frame kinematic interpolation for rigged pivots
  const progressRef = useRef({
    door_driver: 0,
    door_passenger: 0,
    hood_front: 0,
    engine_cover: 0,
    windows: 0,
    spoiler: 0,
    mirrors: 0,
    fuel_cap: 0,
  });

  useEffect(() => {
    invalidate();
  }, [openComponents, selectedPartId, invalidate]);

  useFrame((_, delta) => {
    const p = progressRef.current;
    const immediate = prefersReducedMotion();
    const speed = immediate ? 1 : Math.min(1, delta * 5.2);
    let moving = false;

    for (const key of Object.keys(p)) {
      const target = openComponents[key] ? 1 : 0;
      const diff = target - p[key];
      if (Math.abs(diff) > 0.002) {
        p[key] = immediate ? target : p[key] + diff * speed;
        moving = true;
      } else {
        p[key] = target;
      }
    }

    // Apply authored hinge transforms
    if (nodes.Pivot_Door_Driver) {
      const t = p.door_driver;
      nodes.Pivot_Door_Driver.rotation.set(0.2 * t, -0.78 * t, 0.16 * t);
    }
    if (nodes.Pivot_Door_Passenger) {
      const t = p.door_passenger;
      nodes.Pivot_Door_Passenger.rotation.set(0.2 * t, 0.78 * t, -0.16 * t);
    }
    if (nodes.Pivot_Hood_Front) {
      nodes.Pivot_Hood_Front.rotation.x = -0.68 * p.hood_front;
    }
    if (nodes.Pivot_Engine_Cover) {
      nodes.Pivot_Engine_Cover.rotation.x = 0.76 * p.engine_cover;
    }
    if (nodes.Pivot_Spoiler) {
      nodes.Pivot_Spoiler.position.y = 0.78 + 0.16 * p.spoiler;
      nodes.Pivot_Spoiler.rotation.x = 0.22 * p.spoiler;
    }
    if (nodes.Pivot_Mirror_Left) {
      nodes.Pivot_Mirror_Left.rotation.y = 0.88 * p.mirrors;
    }
    if (nodes.Pivot_Mirror_Right) {
      nodes.Pivot_Mirror_Right.rotation.y = -0.88 * p.mirrors;
    }
    if (nodes.Window_Driver) {
      nodes.Window_Driver.position.y = 0.02 - 0.26 * p.windows;
    }
    if (nodes.Window_Passenger) {
      nodes.Window_Passenger.position.y = 0.02 - 0.26 * p.windows;
    }
    if (nodes.Pivot_Fuel_Cap) {
      nodes.Pivot_Fuel_Cap.rotation.y = -1.15 * p.fuel_cap;
    }

    if (moving) {
      invalidate();
    }
  });

  return (
    <primitive
      object={clonedScene}
      onClick={
        interactive
          ? (e) => {
              e.stopPropagation();
              const objName = e.object?.name || '';
              if (objName.includes('Door_Driver') || objName.includes('Window_Driver')) {
                useCarStore.getState().setSelectedPartId('door_driver');
              } else if (objName.includes('Door_Passenger') || objName.includes('Window_Passenger')) {
                useCarStore.getState().setSelectedPartId('door_passenger');
              } else if (objName.includes('Hood_Front')) {
                useCarStore.getState().setSelectedPartId('hood_front');
              } else if (objName.includes('Engine_Cover') || objName.includes('Engine_Assembly')) {
                useCarStore.getState().setSelectedPartId('engine_cover');
              } else if (objName.includes('Spoiler')) {
                useCarStore.getState().setSelectedPartId('spoiler');
              } else if (objName.includes('Fuel_Cap')) {
                useCarStore.getState().setSelectedPartId('fuel_cap');
              }
            }
          : undefined
      }
    />
  );
}

useGLTF.preload('/models/car/aurora.glb');
