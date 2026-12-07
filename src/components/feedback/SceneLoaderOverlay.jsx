import { useProgress } from '@react-three/drei';

export default function SceneLoaderOverlay() {
  const { active, progress } = useProgress();
  if (!active && progress >= 100) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#080808]/85 backdrop-blur-sm"
    >
      <span className="font-display text-xs uppercase tracking-[0.3em] text-[#C6A15B]">
        Loading AURORA 3D Chassis
      </span>
      <div className="mt-4 h-0.5 w-56 overflow-hidden bg-white/10">
        <div
          className="h-full bg-[#C6A15B] transition-all duration-200"
          style={{ width: `${Math.max(8, Math.round(progress))}%` }}
        />
      </div>
      <span className="mt-2 text-[11px] tabular-nums text-[#A09C94]">
        {Math.round(progress)}%
      </span>
    </div>
  );
}
