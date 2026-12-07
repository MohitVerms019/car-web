import { Link } from 'react-router-dom';
import { ArrowRight, Info } from 'lucide-react';
import { HERO_METRICS, PERFORMANCE_SECTIONS, VEHICLE_META } from '../data/vehicleSpecs';

export default function Performance() {
  return (
    <section
      aria-label="Performance Specifications"
      className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8"
    >
      {/* Vertical Centered Editorial Intro */}
      <div className="border-b border-white/10 pb-12 text-center">
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">
          Engineering &amp; Telemetry Study
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold text-[#F5F2EA] sm:text-5xl">
          {VEHICLE_META.marque} {VEHICLE_META.model} Performance
        </h1>
        <div className="mx-auto mt-6 inline-flex items-start gap-2 rounded-sm border border-[#C6A15B]/30 bg-[#C6A15B]/10 px-4 py-2.5 text-left text-xs text-[#D8B774]">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{VEHICLE_META.disclaimer}</span>
        </div>
      </div>

      {/* Vertical Stacked Hero Figures */}
      <div className="divide-y divide-white/10 border-b border-white/10">
        {HERO_METRICS.map((item, idx) => (
          <div key={item.label} className="flex flex-col items-center py-12 text-center">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#A09C94]">
              0{idx + 1} / {item.label}
            </span>
            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-display text-5xl font-semibold tabular-nums text-[#F5F2EA] sm:text-6xl">
                {item.value}
              </span>
              <span className="text-sm uppercase tracking-[0.16em] text-[#C6A15B]">{item.unit}</span>
            </div>
            <p className="mt-2 text-xs text-[#A09C94] sm:text-sm">{item.note}</p>
          </div>
        ))}
      </div>

      {/* Vertical Stacked Engineering Chapters */}
      <div className="mt-14 space-y-12">
        {PERFORMANCE_SECTIONS.map((sec) => (
          <article
            key={sec.id}
            className="rounded-sm border border-white/10 bg-[#0F0F0F] p-7 sm:p-9"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#C6A15B]">
              {sec.category}
            </span>
            <h2 className="mt-2 font-display text-2xl font-semibold text-[#F5F2EA] sm:text-3xl">
              {sec.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#A09C94]">{sec.summary}</p>

            <div className="mt-6 divide-y divide-white/10 border-t border-white/10">
              {sec.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center"
                >
                  <span className="text-xs uppercase tracking-[0.16em] text-[#A09C94]">
                    {spec.label}
                  </span>
                  <span className="text-sm font-medium text-[#F5F2EA]">{spec.value}</span>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-14 flex flex-col items-center gap-4 rounded-sm border border-white/10 bg-[#0F0F0F] p-8 text-center">
        <h2 className="font-display text-2xl font-semibold text-[#F5F2EA]">
          Tailor Your Specification
        </h2>
        <p className="max-w-lg text-xs leading-relaxed text-[#A09C94]">
          Select exterior finishes, forged or aero wheel sets, caliper tones, and cabin materials in the Configurator.
        </p>
        <Link
          to="/configurator"
          className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#080808] hover:bg-[#D8B774]"
        >
          <span>Launch Configurator</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
