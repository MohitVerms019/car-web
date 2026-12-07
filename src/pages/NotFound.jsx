import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section
      aria-label="Page not found"
      className="mx-auto flex min-h-[65vh] max-w-2xl flex-col items-center justify-center px-4 text-center"
    >
      <span className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">404 — Route Not Found</span>
      <h1 className="mt-3 font-display text-3xl font-semibold text-[#F5F2EA]">
        This showroom bay is empty.
      </h1>
      <p className="mt-2 text-xs leading-relaxed text-[#A09C94]">
        The requested route does not exist. Return to the main AURORA pavilion or launch the 3D configurator.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-sm bg-[#C6A15B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] hover:bg-[#D8B774]"
        >
          Return Home
        </Link>
        <Link
          to="/configurator"
          className="rounded-sm border border-white/15 bg-white/5 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F5F2EA] hover:border-[#C6A15B]"
        >
          Configurator
        </Link>
      </div>
    </section>
  );
}
