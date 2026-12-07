import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section
      aria-label="About AURORA"
      className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8"
    >
      <div className="border-b border-white/10 pb-10 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">The Fictional Marque</p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[#F5F2EA] sm:text-5xl">
          About AURORA
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A09C94]">
          AURORA is a fictional flagship automotive marque conceived as a study in interactive 3D
          industrial design, real-time mechanical articulation, and restrained luxury editorial
          presentation.
        </p>
      </div>

      <div className="mt-12 space-y-10">
        <article className="rounded-sm border border-white/10 bg-[#0F0F0F] p-7">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">01 / Origin</span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EA]">Origin &amp; Vision</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A09C94]">
            Designed from the ground up as a digital-first supercar showcase, AURORA pairs classic
            naturally aspirated V12 theatre with compact axial-flux hybrid responsiveness — presented
            without server dependencies or synthetic cloud telemetry.
          </p>
        </article>

        <article className="rounded-sm border border-white/10 bg-[#0F0F0F] p-7">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">02 / Form</span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EA]">Design Philosophy</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#A09C94]">
            Every crease serves pressure management: a low front splitter feeds underbody Venturi
            tunnels, sculpted haunch blades channel intake charge air, and dihedral A-pillar doors
            lift clear of narrow studio bays.
          </p>
        </article>

        <article className="rounded-sm border border-white/10 bg-[#0F0F0F] p-7">
          <span className="text-[10px] uppercase tracking-[0.2em] text-[#C6A15B]">03 / Craft</span>
          <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EA]">Engineering Principles</h2>
          <ul className="mt-3 space-y-2.5 text-sm text-[#A09C94]">
            <li>• Authentic pivot kinematics — zero floating or detached geometry.</li>
            <li>• Demand-driven WebGL rendering with adaptive graphics quality tiers.</li>
            <li>• Graceful non-3D fallbacks and keyboard-accessible controls across all screens.</li>
          </ul>
        </article>

        <article className="rounded-sm border border-white/10 bg-[#0F0F0F] p-7 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#F5F2EA]">Showroom Navigation</h2>
          <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#A09C94]">
            This is a fictional frontend-only concept study; no external dealership contacts or
            commercial accounts exist. Jump directly to any showroom experience:
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/configurator"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#C6A15B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] hover:bg-[#D8B774]"
            >
              <span>Configurator</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F5F2EA] hover:border-[#C6A15B]"
            >
              <span>Gallery</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
            <Link
              to="/performance"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-5 py-2.5 text-xs uppercase tracking-[0.14em] text-[#F5F2EA] hover:border-[#C6A15B]"
            >
              <span>Performance</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </article>
      </div>
    </section>
  );
}
