import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080808] py-10 text-sm text-[#A09C94]">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2.5 text-[#F5F2EA]">
            <span className="font-display text-sm font-semibold tracking-[0.28em]">AURORA</span>
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#C6A15B]">V12-E Concept</span>
          </div>
          <p className="mt-3 max-w-md text-xs leading-relaxed text-[#A09C94]">
            Frontend-only digital showroom built around a fictional flagship supercar concept. All specifications,
            telemetry figures, and marque details are fictional design studies.
          </p>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F2EA]">Experience</h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link to="/" className="hover:text-[#C6A15B]">Home</Link></li>
            <li><Link to="/configurator" className="hover:text-[#C6A15B]">Configurator</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5F2EA]">Marque</h3>
          <ul className="mt-3 space-y-2 text-xs">
            <li><Link to="/performance" className="hover:text-[#C6A15B]">Performance</Link></li>
            <li><Link to="/gallery" className="hover:text-[#C6A15B]">Gallery</Link></li>
            <li><Link to="/about" className="hover:text-[#C6A15B]">About AURORA</Link></li>
          </ul>
        </div>
      </div>

      <div className="mx-auto mt-8 flex max-w-7xl flex-col items-start justify-between gap-2 border-t border-white/10 px-4 pt-6 text-[11px] text-[#A09C94]/80 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <span>AURORA Automotive Concept Study — Static Local Showcase</span>
        <span>Local configuration storage only • No external tracking</span>
      </div>
    </footer>
  );
}
