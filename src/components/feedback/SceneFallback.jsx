import { Link } from 'react-router-dom';
import { AlertTriangle, RotateCcw } from 'lucide-react';

export default function SceneFallback({
  title = 'Interactive 3D Fallback View',
  message = 'Hardware-accelerated WebGL is unavailable or disabled in this browser. Explore the static vehicle study and technical pages below.',
  onRetry,
}) {
  return (
    <div className="relative flex min-h-[420px] w-full flex-col items-center justify-center overflow-hidden rounded-sm border border-white/10 bg-[#0C0C0C] p-6 text-center">
      <img
        src="/images/aurora-studio.jpg"
        alt="AURORA V12-E static studio fallback profile"
        className="mb-6 max-h-72 w-full max-w-2xl rounded-sm object-cover opacity-95"
      />
      <div className="flex items-center gap-2 text-[#C6A15B]">
        <AlertTriangle className="h-4 w-4" />
        <span className="text-xs font-semibold uppercase tracking-[0.18em]">{title}</span>
      </div>
      <p className="mt-2 max-w-lg text-xs leading-relaxed text-[#A09C94]">{message}</p>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#C6A15B]/60 bg-[#C6A15B]/15 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#D8B774] hover:bg-[#C6A15B] hover:text-[#080808]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Retry 3D View</span>
          </button>
        )}
        <Link
          to="/performance"
          className="rounded-sm border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#F5F2EA] hover:border-white/30"
        >
          View Specifications
        </Link>
        <Link
          to="/gallery"
          className="rounded-sm border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.14em] text-[#F5F2EA] hover:border-white/30"
        >
          Open Gallery
        </Link>
      </div>
    </div>
  );
}
