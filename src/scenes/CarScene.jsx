import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import * as THREE from 'three';
import CarModel from './CarModel';
import CameraRig from './CameraRig';
import EnvironmentRig from './EnvironmentRig';
import ErrorBoundary from '../components/feedback/ErrorBoundary';
import SceneFallback from '../components/feedback/SceneFallback';
import SceneLoaderOverlay from '../components/feedback/SceneLoaderOverlay';
import { isWebGLAvailable } from '../utils/webgl';
import { useCarStore } from '../store/carStore';

function HotspotMarkers({ hotspots = [], activeId, onSelect }) {
  if (!hotspots.length) return null;
  return (
    <group>
      {hotspots.map((spot) => {
        if (!spot.position) return null;
        const isActive = activeId === spot.id;
        return (
          <Html key={spot.id} position={spot.position} center distanceFactor={7}>
            <button
              type="button"
              onClick={() => onSelect?.(spot)}
              aria-label={`Inspect ${spot.label}`}
              className={`group flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] transition ${
                isActive
                  ? 'border-[#D8B774] bg-[#C6A15B] text-[#080808] shadow-lg'
                  : 'border-white/25 bg-[#080808]/85 text-[#F5F2EA] hover:border-[#C6A15B] hover:text-[#D8B774]'
              }`}
            >
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  isActive ? 'bg-[#080808]' : 'bg-[#C6A15B]'
                }`}
              />
              <span className="whitespace-nowrap">{spot.label}</span>
            </button>
          </Html>
        );
      })}
    </group>
  );
}

export default function CarScene({
  className = 'h-[520px] w-full',
  enableControls = true,
  autoRotateOverride = false,
  hotspots = [],
  activeHotspotId = null,
  onHotspotSelect,
  interactiveModel = true,
  canvasRefExternal,
}) {
  const [webglSupported, setWebglSupported] = useState(true);
  const [contextLost, setContextLost] = useState(false);
  const graphicsQuality = useCarStore((s) => s.graphicsQuality);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
  }, []);

  if (!webglSupported || contextLost) {
    return (
      <SceneFallback
        title={contextLost ? 'WebGL Context Lost' : 'WebGL Unsupported'}
        message="Hardware 3D acceleration is unavailable right now. You can retry or browse the non-3D views below."
        onRetry={() => {
          setContextLost(false);
          setWebglSupported(isWebGLAvailable());
        }}
      />
    );
  }

  const dpr =
    graphicsQuality === 'low' ? [1, 1] : graphicsQuality === 'medium' ? [1, 1.5] : [1, 2];

  return (
    <ErrorBoundary>
      <div className={`relative overflow-hidden rounded-sm border border-white/10 bg-[#080808] ${className}`}>
        <SceneLoaderOverlay />
        <Canvas
          shadows={graphicsQuality !== 'low'}
          dpr={dpr}
          frameloop="always"
          camera={{ position: [4.2, 1.75, 4.35], fov: 38, near: 0.1, far: 60 }}
          gl={{
            antialias: graphicsQuality !== 'low',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
            preserveDrawingBuffer: true,
          }}
          onCreated={({ gl }) => {
            if (canvasRefExternal) canvasRefExternal.current = gl.domElement;
            gl.domElement.addEventListener(
              'webglcontextlost',
              (e) => {
                e.preventDefault();
                setContextLost(true);
              },
              false
            );
          }}
        >
          <EnvironmentRig />
          <Suspense fallback={null}>
            <CarModel interactive={interactiveModel} />
            <HotspotMarkers
              hotspots={hotspots}
              activeId={activeHotspotId}
              onSelect={onHotspotSelect}
            />
          </Suspense>
          <CameraRig
            enableControls={enableControls}
            autoRotateOverride={autoRotateOverride}
          />
        </Canvas>
      </div>
    </ErrorBoundary>
  );
}
