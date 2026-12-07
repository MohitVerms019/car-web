import { useEffect, useMemo, useRef } from 'react';
import { Environment, Lightformer, ContactShadows, MeshReflectorMaterial } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { useCarStore } from '../store/carStore';
import { prefersReducedMotion } from '../utils/webgl';

const GOLD = '#C69A45';
const GOLD_BRIGHT = '#F5D27A';
const SOFT_WHITE = '#E8E5DF';
const BACKDROP_IMAGE = '/images/showroom-reference.png';

function createHazeTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, 'rgba(255,255,255,0.55)');
  gradient.addColorStop(0.4, 'rgba(255,255,255,0.16)');
  gradient.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 256, 256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

// The supplied showroom image is used as a matte backdrop behind the live 3D car.
function ReferenceBackdrop() {
  const { scene, invalidate } = useThree();

  useEffect(() => {
    let disposed = false;
    scene.background = new THREE.Color('#050505');
    const texture = new THREE.TextureLoader().load(BACKDROP_IMAGE, () => {
      if (disposed) return;
      scene.background = texture;
      scene.backgroundIntensity = 0.95;
      invalidate();
    });
    texture.colorSpace = THREE.SRGBColorSpace;

    return () => {
      disposed = true;
      if (scene.background === texture) scene.background = null;
      texture.dispose();
    };
  }, [scene, invalidate]);

  return null;
}

// Floor light ring from the reference image, kept clear of the vehicle body.
function GoldFloorRing() {
  return (
    <group rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}>
      <mesh>
        <ringGeometry args={[3.9, 3.925, 96]} />
        <meshBasicMaterial
          color={GOLD}
          transparent
          opacity={0.95}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
      <mesh>
        <ringGeometry args={[3.96, 3.972, 96]} />
        <meshBasicMaterial
          color={SOFT_WHITE}
          transparent
          opacity={0.25}
          toneMapped={false}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function CinematicAmbience({ animated }) {
  const lightRef = useRef(null);
  const hazeRefs = useRef([]);
  const { invalidate } = useThree();

  const hazeTexture = useMemo(() => createHazeTexture(), []);
  useEffect(() => () => hazeTexture.dispose(), [hazeTexture]);

  const hazePlanes = useMemo(
    () => [
      { position: [0, 1.7, -7.2], scale: [15, 7, 1], rotation: [0, 0, 0] },
      { position: [-7.1, 1.6, 0], scale: [13, 6.5, 1], rotation: [0, Math.PI / 2, 0] },
      { position: [7.1, 1.6, 0], scale: [13, 6.5, 1], rotation: [0, -Math.PI / 2, 0] },
    ],
    []
  );

  // Throttled (~11fps) updates: slow cinematic shifts without a heavy render loop.
  // The scene uses frameloop="demand", so a scheduler drives the subtle motion.
  useEffect(() => {
    if (!animated) return undefined;
    const startedAt = performance.now();
    const timer = window.setInterval(() => {
      const time = (performance.now() - startedAt) / 1000;
      if (lightRef.current) {
        lightRef.current.intensity = 0.45 + Math.sin(time * 0.32) * 0.07;
      }
      hazeRefs.current.forEach((mesh, index) => {
        if (!mesh) return;
        mesh.position.x = mesh.userData.baseX + Math.sin(time * 0.14 + index * 1.6) * 0.22;
        mesh.material.opacity = 0.045 + Math.sin(time * 0.2 + index * 1.2) * 0.012;
      });
      invalidate();
    }, 90);
    return () => window.clearInterval(timer);
  }, [animated, invalidate]);

  return (
    <group>
      <pointLight
        ref={lightRef}
        position={[0, 4.6, -3.2]}
        color={GOLD_BRIGHT}
        intensity={0.45}
        distance={11}
        decay={2}
      />
      {hazePlanes.map((plane, index) => (
        <mesh
          key={`haze-${index}`}
          ref={(element) => {
            hazeRefs.current[index] = element;
          }}
          position={plane.position}
          rotation={plane.rotation}
          userData={{ baseX: plane.position[0] }}
          renderOrder={2}
        >
          <planeGeometry args={plane.scale} />
          <meshBasicMaterial
            map={hazeTexture}
            color={GOLD}
            transparent
            opacity={0.045}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
            toneMapped={false}
            side={THREE.DoubleSide}
          />
        </mesh>
      ))}
    </group>
  );
}

function ShowroomFloor({ reflective, resolution }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.002, 0]} receiveShadow>
      <planeGeometry args={[36, 36]} />
      {reflective ? (
        <MeshReflectorMaterial
          resolution={resolution}
          blur={[260, 90]}
          mixBlur={0.85}
          mixStrength={0.08}
          mirror={0.03}
          depthScale={0.15}
          minDepthThreshold={0.65}
          maxDepthThreshold={1.2}
          color="#050505"
          metalness={0.15}
          roughness={0.75}
        />
      ) : (
        <meshStandardMaterial color="#1A1A1A" roughness={0.3} metalness={0.3} />
      )}
    </mesh>
  );
}

export default function EnvironmentRig() {
  const environmentPreset = useCarStore((s) => s.environmentPreset);
  const graphicsQuality = useCarStore((s) => s.graphicsQuality);

  const isAtelier = environmentPreset === 'atelier';
  const isDaylight = environmentPreset === 'daylight';

  const keyColor = isDaylight ? '#FFF3E2' : isAtelier ? GOLD_BRIGHT : '#FFF1D6';
  const rimColor = isDaylight ? '#E8CF9A' : GOLD;
  const ambientIntensity = isDaylight ? 0.22 : 0.08;

  const reflective = graphicsQuality === 'high';
  const animated = graphicsQuality === 'high' && !prefersReducedMotion();
  const resolution = typeof window !== 'undefined' && window.innerWidth < 768 ? 128 : 256;

  return (
    <>
      <ReferenceBackdrop />
      <fog attach="fog" args={['#050505', 18, 42]} />

      <ambientLight intensity={ambientIntensity} color={SOFT_WHITE} />
      <hemisphereLight args={[SOFT_WHITE, '#050505', 0.14]} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={isDaylight ? 2.2 : 1.5}
        color={keyColor}
        castShadow={graphicsQuality !== 'low'}
        shadow-mapSize-width={graphicsQuality === 'high' ? 1024 : 512}
        shadow-mapSize-height={graphicsQuality === 'high' ? 1024 : 512}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={4}
        shadow-camera-bottom={-4}
      />
      <directionalLight position={[-6, 4, -5]} intensity={0.85} color={rimColor} />
      <directionalLight position={[-4, 3, 6]} intensity={0.5} color={SOFT_WHITE} />
      <spotLight
        position={[0, 6.5, 0]}
        angle={0.55}
        penumbra={0.8}
        intensity={0.9}
        color={keyColor}
      />

      {/* Warm studio softbox reflections for the golden paint (no external HDR fetch) */}
      <Environment resolution={graphicsQuality === 'low' ? 128 : 256} frames={1}>
        <group rotation={[-Math.PI / 3, 0, 0]}>
          <Lightformer
            form="rect"
            intensity={isDaylight ? 2.4 : 2.1}
            color={keyColor}
            position={[0, 5, -2]}
            scale={[10, 3, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color={rimColor}
            position={[-6, 2, 1]}
            rotation={[0, Math.PI / 2, 0]}
            scale={[8, 2, 1]}
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            color={SOFT_WHITE}
            position={[6, 2, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            scale={[8, 2, 1]}
          />
          <Lightformer
            form="ring"
            intensity={0.6}
            color={rimColor}
            position={[0, 3, 5]}
            scale={[6, 6, 1]}
          />
        </group>
      </Environment>

      <ShowroomFloor reflective={reflective} resolution={resolution} />
      <GoldFloorRing />
      <CinematicAmbience animated={animated} />

      {graphicsQuality !== 'low' && (
        <ContactShadows
          position={[0, 0.002, 0]}
          opacity={0.78}
          scale={10}
          blur={2.2}
          far={3.4}
          frames={1}
          resolution={graphicsQuality === 'high' ? 512 : 256}
        />
      )}
    </>
  );
}
