import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Film, Sparkles, ZoomIn, ZoomOut } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HERO_METRICS, VEHICLE_META } from '../data/vehicleSpecs';
import { CINEMATIC_CLIPS } from '../data/clips';
import { prefersReducedMotion } from '../utils/webgl';

gsap.registerPlugin(ScrollTrigger);

const FILM_CHAPTERS = [
  {
    id: 'doors',
    eyebrow: '01 / Dihedral Kinematics',
    title: 'Doors Engineered to Rise.',
    body: 'Twin A-pillar dihedral doors swing outward and upward in one fluid motion, opening the espresso leather and forged-carbon cockpit.',
    videoSrc: '/videos/aurora-doors.mp4',
    poster: '/images/aurora-cockpit.jpg',
    ctaTo: '/configurator',
    ctaLabel: 'Configure Cockpit',
  },
  {
    id: 'engine',
    eyebrow: '02 / 6.5L V12-E Powertrain',
    title: 'Exposed Mechanical Theatre.',
    body: 'The louvered forged-carbon clamshell rises to reveal twin carbon intake plenums, titanium X-bracing, and 24k gold thermal shielding.',
    videoSrc: '/videos/aurora-engine.mp4',
    poster: '/images/aurora-powertrain.jpg',
    ctaTo: '/performance',
    ctaLabel: 'Read Powertrain Specs',
  },
  {
    id: 'aero',
    eyebrow: '03 / Active Aerodynamics',
    title: '640 kg of Sculpted Downforce.',
    body: 'The swan-neck carbon rear wing deploys smoothly into high-downforce alignment above the Venturi diffuser and crimson LED blade.',
    videoSrc: '/videos/aurora-aero.mp4',
    poster: '/images/aurora-aero.jpg',
    ctaTo: '/performance',
    ctaLabel: 'Explore Aero Specs',
  },
  {
    id: 'alpine',
    eyebrow: '04 / Road Presence',
    title: 'Poised Beyond the Studio.',
    body: 'Low-slung ground-effect proportions and axial-flux front torque vectoring translate studio sculpture to open alpine asphalt.',
    videoSrc: '/videos/aurora-driving.mp4',
    poster: '/images/aurora-studio.jpg',
    ctaTo: '/gallery',
    ctaLabel: 'Explore Full Gallery',
  },
];

export default function Home() {
  const rootRef = useRef(null);
  const [showcaseZoom, setShowcaseZoom] = useState(1);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from('.apple-hero-item', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.vertical-reveal').forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="cinematic-page">
      {/* 1. VERTICAL APPLE-STYLE HERO WITH CONTINUOUS LAUNCH FILM */}
      <section
        aria-label="AURORA Vertical Hero Reveal"
        className="cinematic-hero relative flex min-h-[calc(100vh-4rem)] flex-col items-center justify-between border-b border-white/10 px-4 pt-10 pb-8 text-center sm:px-6 lg:pt-14"
      >
        <div className="mx-auto max-w-4xl">
          <p className="apple-hero-item text-[11px] font-semibold uppercase tracking-[0.34em] text-[#C6A15B]">
            {VEHICLE_META.year} Flagship Concept • {VEHICLE_META.marque} {VEHICLE_META.model}
          </p>
          <h1 className="apple-hero-item mt-4 font-display text-4xl font-semibold leading-[1.03] tracking-tight text-[#F5F2EA] sm:text-6xl lg:text-7xl">
            Pure Airflow.
            <span className="block bg-gradient-to-r from-[#F5F2EA] via-[#D8B774] to-[#C6A15B] bg-clip-text text-transparent">
              Sculpted in Motion.
            </span>
          </h1>
          <p className="apple-hero-item mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A09C94] sm:text-base">
            A mid-engine V12 hybrid concept built around an autoclaved carbon monocoque,
            dihedral kinematics, and active ground-effect aerodynamics.
          </p>

          <div className="apple-hero-item mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              to="/configurator"
              className="inline-flex items-center gap-2 rounded-full bg-[#C6A15B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#080808] transition hover:bg-[#D8B774]"
            >
              <Sparkles className="h-4 w-4" />
              <span>Configure</span>
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EA] transition hover:border-[#C6A15B] hover:text-[#D8B774]"
            >
              <Film className="h-4 w-4 text-[#C6A15B]" />
              <span>View Gallery</span>
            </Link>
          </div>
        </div>

        {/* Unmodified Hero Launch Video (Looping) */}
        <div className="apple-hero-item relative mx-auto mt-8 w-full max-w-6xl overflow-hidden rounded-sm border border-white/10 bg-[#080808] shadow-[0_32px_100px_rgba(0,0,0,0.9)]">
          <video
            src={CINEMATIC_CLIPS.exterior.src}
            poster={CINEMATIC_CLIPS.exterior.poster}
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            className="block h-auto w-full"
          />
          <div className="hero-film-grade absolute inset-0" aria-hidden="true" />
        </div>

        <div className="apple-hero-item mt-7 flex flex-col items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#A09C94]">
          <span>Scroll vertically to continue</span>
          <ArrowDown className="h-4 w-4 animate-bounce text-[#C6A15B]" />
        </div>
      </section>

      {/* 2. VERTICAL APPLE-STYLE CINEMA CHAPTERS (ALL LOOPING UNMODIFIED) */}
      {FILM_CHAPTERS.map((chapter) => (
        <section
          key={chapter.id}
          aria-label={chapter.title}
          className="cinematic-section border-b border-white/10 px-4 py-20 sm:px-6 lg:py-24 lg:px-8"
        >
          <div className="vertical-reveal mx-auto max-w-6xl text-center">
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#C6A15B]">
              {chapter.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#F5F2EA] sm:text-5xl">
              {chapter.title}
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#A09C94] sm:text-base">
              {chapter.body}
            </p>

            <div className="mt-10 overflow-hidden rounded-sm border border-white/10 bg-[#080808] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
              <video
                src={chapter.videoSrc}
                poster={chapter.poster}
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                className="block h-auto w-full"
              />
            </div>

            <div className="mt-7 flex justify-center">
              <Link
                to={chapter.ctaTo}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F5F2EA] transition hover:border-[#C6A15B] hover:text-[#D8B774]"
              >
                <span>{chapter.ctaLabel}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#C6A15B]" />
              </Link>
            </div>
          </div>
        </section>
      ))}

      {/* 3. VERTICAL EDITORIAL STAT REVEALS */}
      <section aria-label="Concept Performance Figures" className="border-b border-white/10 px-4 py-24 sm:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="vertical-reveal text-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">
              Fictional Concept Figures
            </p>
            <h2 className="mt-3 font-display text-3xl font-semibold text-[#F5F2EA] sm:text-5xl">
              Engineered Without Compromise.
            </h2>
          </div>

          <div className="mt-14 divide-y divide-white/10">
            {HERO_METRICS.map((metric, index) => (
              <div
                key={metric.label}
                className="vertical-reveal flex flex-col items-center py-12 text-center"
              >
                <span className="text-[11px] uppercase tracking-[0.24em] text-[#A09C94]">
                  0{index + 1} / {metric.label}
                </span>
                <div className="mt-3 flex items-baseline justify-center gap-3">
                  <span className="font-display text-5xl font-semibold tabular-nums text-[#F5F2EA] sm:text-7xl">
                    {metric.value}
                  </span>
                  <span className="text-base font-medium uppercase tracking-[0.16em] text-[#C6A15B] sm:text-xl">
                    {metric.unit}
                  </span>
                </div>
                <p className="mt-3 max-w-md text-xs text-[#A09C94] sm:text-sm">{metric.note}</p>
              </div>
            ))}
          </div>

          <div className="vertical-reveal mt-8 flex justify-center">
            <Link
              to="/performance"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-xs uppercase tracking-[0.16em] text-[#F5F2EA] transition hover:border-[#C6A15B]"
            >
              <span>Explore Full Engineering Specs</span>
              <ArrowRight className="h-4 w-4 text-[#C6A15B]" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE 3D STUDIO & BESPOKE ATELIER */}
      <section aria-label="Interactive 3D Showroom and Configurator" className="cinematic-section px-4 py-24 text-center sm:px-6 lg:px-8">
        <div className="vertical-reveal mx-auto max-w-6xl">
          <p className="text-[11px] uppercase tracking-[0.28em] text-[#C6A15B]">
            Interactive 3D Showroom
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-[#F5F2EA] sm:text-5xl">
            Take Control in Real Time.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#A09C94]">
            Orbit the 3D chassis or customise metallic paints, wheels, calipers, and cabin hides in the
            Configurator.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {Object.values(CINEMATIC_CLIPS).map((clip) => (
              <figure
                key={clip.label}
                className="overflow-hidden rounded-sm border border-white/10 bg-[#080808] text-left"
              >
                <video
                  src={clip.src}
                  poster={clip.poster}
                  aria-label={clip.alt}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="block aspect-video w-full object-cover"
                />
                <figcaption className="px-4 py-3">
                  <span className="text-[10px] uppercase tracking-[0.22em] text-[#C6A15B]">
                    Cinematic 3D Study
                  </span>
                  <p className="mt-1 text-xs font-medium text-[#F5F2EA]">{clip.title}</p>
                </figcaption>
              </figure>
            ))}
          </div>

          <div className="relative mt-10 overflow-hidden rounded-sm border border-white/10 bg-[#080808] shadow-[0_32px_90px_rgba(0,0,0,0.85)]">
            <video
              src="/videos/aurora-showcase-360.mp4"
              poster="/images/aurora-studio.jpg"
              aria-label="AURORA 360-degree studio film"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              style={{ transform: `scale(${showcaseZoom})` }}
              className="block h-auto w-full transition-transform duration-300 ease-out"
            />
            <div className="absolute bottom-4 right-4 flex gap-2">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setShowcaseZoom((z) => Math.max(1, Math.round((z - 0.2) * 10) / 10))}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080808]/85 text-[#F5F2EA] backdrop-blur-sm transition hover:border-[#C6A15B] hover:text-[#D8B774]"
              >
                <ZoomOut className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setShowcaseZoom((z) => Math.min(2, Math.round((z + 0.2) * 10) / 10))}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-[#080808]/85 text-[#F5F2EA] backdrop-blur-sm transition hover:border-[#C6A15B] hover:text-[#D8B774]"
              >
                <ZoomIn className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EA] hover:border-[#C6A15B]"
            >
              <Film className="h-4 w-4 text-[#C6A15B]" />
              <span>Open Gallery</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
