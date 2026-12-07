import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import { CAMERA_PRESETS } from '../data/configurations';
import { useCarStore } from '../store/carStore';
import { prefersReducedMotion } from '../utils/webgl';

export default function CameraRig({ enableControls = true, autoRotateOverride = false }) {
  const controlsRef = useRef(null);
  const { camera, invalidate } = useThree();

  const selectedCameraPreset = useCarStore((s) => s.selectedCameraPreset);
  const cameraCommandNonce = useCarStore((s) => s.cameraCommandNonce);
  const autoRotate = useCarStore((s) => s.autoRotate);

  const animRef = useRef({
    active: false,
    targetPos: new THREE.Vector3(4.2, 1.75, 4.35),
    targetLook: new THREE.Vector3(0, 0.52, 0),
  });

  useEffect(() => {
    const preset = CAMERA_PRESETS[selectedCameraPreset] || CAMERA_PRESETS.threeQuarter;
    animRef.current.targetPos.set(...preset.position);
    animRef.current.targetLook.set(...preset.target);

    if (prefersReducedMotion()) {
      camera.position.copy(animRef.current.targetPos);
      if (controlsRef.current) {
        controlsRef.current.target.copy(animRef.current.targetLook);
        controlsRef.current.update();
      }
      animRef.current.active = false;
    } else {
      animRef.current.active = true;
    }
    invalidate();
  }, [selectedCameraPreset, cameraCommandNonce, camera, invalidate]);

  useFrame((_, delta) => {
    const anim = animRef.current;
    if (anim.active) {
      const step = Math.min(1, delta * 4.5);
      camera.position.lerp(anim.targetPos, step);
      if (controlsRef.current) {
        controlsRef.current.target.lerp(anim.targetLook, step);
        controlsRef.current.update();
      }
      const dist = camera.position.distanceTo(anim.targetPos);
      // Threshold must exceed the equilibrium distance where auto-rotate's
      // per-frame tangential drift balances the lerp pull (~0.09 units);
      // otherwise this animation never completes and pins the camera,
      // cancelling auto-rotate entirely.
      if (dist < 0.15) {
        camera.position.copy(anim.targetPos);
        if (controlsRef.current) {
          controlsRef.current.target.copy(anim.targetLook);
          controlsRef.current.update();
        }
        anim.active = false;
      }
      invalidate();
    } else if ((autoRotate || autoRotateOverride) && controlsRef.current) {
      invalidate();
    }
  });

  const handleUserInteractStart = () => {
    animRef.current.active = false;
  };

  return (
    <OrbitControls
      ref={controlsRef}
      enabled={enableControls}
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={2.2}
      maxDistance={9.2}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI / 2 - 0.06}
      autoRotate={autoRotate || autoRotateOverride}
      autoRotateSpeed={0.65}
      onStart={handleUserInteractStart}
    />
  );
}
