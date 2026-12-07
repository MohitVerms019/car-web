import { useState } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { Menu, X, Volume2, VolumeX, SlidersHorizontal, Sparkles } from 'lucide-react';
import { useCarStore } from '../../store/carStore';
import { playUiClickCue } from '../../utils/sound';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/performance', label: 'Performance' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const location = useLocation();
  const soundEnabled = useCarStore((s) => s.soundEnabled);
  const setSoundEnabled = useCarStore((s) => s.setSoundEnabled);
  const graphicsQuality = useCarStore((s) => s.graphicsQuality);
  const setGraphicsQuality = useCarStore((s) => s.setGraphicsQuality);

  const handleToggleSound = () => {
    const next = !soundEnabled;
    setSoundEnabled(next);
    if (next) playUiClickCue(true);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080808]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 text-[#F5F2EA] focus-visible:outline-2"
          aria-label="AURORA Home"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-[#C6A15B]/60 bg-[#C6A15B]/10 text-xs font-semibold tracking-widest text-[#C6A15B] transition group-hover:border-[#C6A15B]">
            A
          </span>
          <div className="flex flex-col leading-none">
            <span className="font-display text-sm font-semibold tracking-[0.28em]">AURORA</span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#A09C94]">V12-E Concept</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `px-3.5 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                  isActive
                    ? 'border-b-2 border-[#C6A15B] text-[#F5F2EA]'
                    : 'text-[#A09C94] hover:text-[#F5F2EA]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleToggleSound}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            aria-pressed={soundEnabled}
            title={soundEnabled ? 'Sound On' : 'Sound Muted'}
            className={`hidden h-9 w-9 items-center justify-center rounded-sm border transition sm:inline-flex ${
              soundEnabled
                ? 'border-[#C6A15B]/60 bg-[#C6A15B]/15 text-[#C6A15B]'
                : 'border-white/10 bg-white/5 text-[#A09C94] hover:text-[#F5F2EA]'
            }`}
          >
            {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>

          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => setSettingsOpen((v) => !v)}
              aria-label="Graphics quality settings"
              aria-expanded={settingsOpen}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm border border-white/10 bg-white/5 px-2.5 text-[11px] uppercase tracking-[0.14em] text-[#A09C94] transition hover:border-white/25 hover:text-[#F5F2EA]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>{graphicsQuality}</span>
            </button>
            {settingsOpen && (
              <div
                role="menu"
                aria-label="Graphics quality presets"
                className="panel-surface absolute right-0 mt-2 w-44 rounded-sm p-2 shadow-2xl"
              >
                <p className="px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-[#A09C94]">
                  3D Quality
                </p>
                {['low', 'medium', 'high'].map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    role="menuitemradio"
                    aria-checked={graphicsQuality === tier}
                    onClick={() => {
                      setGraphicsQuality(tier);
                      setSettingsOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-sm px-2.5 py-1.5 text-left text-xs capitalize transition ${
                      graphicsQuality === tier
                        ? 'bg-[#C6A15B]/20 text-[#D8B774]'
                        : 'text-[#F5F2EA] hover:bg-white/5'
                    }`}
                  >
                    <span>{tier}</span>
                    {graphicsQuality === tier && <span className="text-[10px]">Active</span>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            to="/configurator"
            onClick={() => setMobileOpen(false)}
            aria-current={location.pathname === '/configurator' ? 'page' : undefined}
            className={`inline-flex h-9 items-center gap-2 rounded-sm px-4 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              location.pathname === '/configurator'
                ? 'bg-[#D8B774] text-[#080808]'
                : 'border border-[#C6A15B] bg-[#C6A15B]/15 text-[#D8B774] hover:bg-[#C6A15B] hover:text-[#080808]'
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            <span>Configure</span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/10 bg-white/5 text-[#F5F2EA] lg:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="border-t border-white/10 bg-[#0C0C0C] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-sm px-3 py-2.5 text-sm font-medium uppercase tracking-[0.14em] ${
                    isActive
                      ? 'bg-[#C6A15B]/15 text-[#D8B774]'
                      : 'text-[#A09C94] hover:bg-white/5 hover:text-[#F5F2EA]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
            <button
              type="button"
              onClick={handleToggleSound}
              className="inline-flex items-center gap-2 rounded-sm border border-white/10 px-3 py-2 text-xs text-[#F5F2EA]"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4 text-[#C6A15B]" /> : <VolumeX className="h-4 w-4" />}
              <span>{soundEnabled ? 'Audio Enabled' : 'Audio Muted'}</span>
            </button>
            <div className="flex items-center gap-1">
              {['low', 'medium', 'high'].map((tier) => (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setGraphicsQuality(tier)}
                  className={`rounded-sm px-2.5 py-1.5 text-[11px] uppercase ${
                    graphicsQuality === tier
                      ? 'bg-[#C6A15B] text-[#080808] font-semibold'
                      : 'bg-white/5 text-[#A09C94]'
                  }`}
                >
                  {tier}
                </button>
              ))}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
