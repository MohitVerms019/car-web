import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  RotateCcw,
  Bookmark,
  Camera,
  Share2,
  Check,
  GitCompare,
  Sparkles,
} from 'lucide-react';
import CarScene from '../scenes/CarScene';
import { useCarStore } from '../store/carStore';
import {
  PAINT_OPTIONS,
  WHEEL_OPTIONS,
  CALIPER_OPTIONS,
  WINDOW_TINT_OPTIONS,
  INTERIOR_MATERIAL_OPTIONS,
  SEAT_COLOUR_OPTIONS,
  DASHBOARD_FINISH_OPTIONS,
} from '../data/configurations';
import { CINEMATIC_CLIPS } from '../data/clips';
import { playUiClickCue } from '../utils/sound';
import { prefersReducedMotion } from '../utils/webgl';

const TABS = [
  { id: 'exterior', label: 'Exterior' },
  { id: 'wheels', label: 'Wheels' },
  { id: 'details', label: 'Details' },
  { id: 'interior', label: 'Interior' },
];

function ClipPreview({ clip }) {
  return (
    <div className="mb-5 overflow-hidden rounded-sm border border-white/10 bg-[#080808]">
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
      <p className="px-3 py-2 text-[10px] uppercase tracking-[0.18em] text-[#A09C94]">
        Cinematic 3D Study — {clip.label}
      </p>
    </div>
  );
}

export default function Configurator() {
  const [activeTab, setActiveTab] = useState('exterior');
  const [savedNotice, setSavedNotice] = useState('');
  const [compareIds, setCompareIds] = useState([]);
  const [searchParams, setSearchParams] = useSearchParams();
  const canvasRef = useRef(null);

  const selectedPaint = useCarStore((s) => s.selectedPaint);
  const selectedWheelSet = useCarStore((s) => s.selectedWheelSet);
  const selectedCaliperColour = useCarStore((s) => s.selectedCaliperColour);
  const selectedWindowTint = useCarStore((s) => s.selectedWindowTint);
  const selectedInteriorMaterial = useCarStore((s) => s.selectedInteriorMaterial);
  const selectedSeatColour = useCarStore((s) => s.selectedSeatColour);
  const selectedDashboardFinish = useCarStore((s) => s.selectedDashboardFinish);
  const savedBuilds = useCarStore((s) => s.savedBuilds);
  const setConfigOption = useCarStore((s) => s.setConfigOption);
  const resetConfig = useCarStore((s) => s.resetConfig);
  const saveCurrentConfig = useCarStore((s) => s.saveCurrentConfig);
  const restoreBuild = useCarStore((s) => s.restoreBuild);
  const setCameraPreset = useCarStore((s) => s.setCameraPreset);
  const soundEnabled = useCarStore((s) => s.soundEnabled);

  // Hydrate configurator from URL search params if shared
  useEffect(() => {
    const paint = searchParams.get('paint');
    const wheel = searchParams.get('wheel');
    const caliper = searchParams.get('caliper');
    const tint = searchParams.get('tint');
    const interior = searchParams.get('interior');
    const seat = searchParams.get('seat');
    const dash = searchParams.get('dash');

    if (paint && PAINT_OPTIONS.some((p) => p.id === paint)) setConfigOption('selectedPaint', paint);
    if (wheel && WHEEL_OPTIONS.some((w) => w.id === wheel)) setConfigOption('selectedWheelSet', wheel);
    if (caliper && CALIPER_OPTIONS.some((c) => c.id === caliper))
      setConfigOption('selectedCaliperColour', caliper);
    if (tint && WINDOW_TINT_OPTIONS.some((t) => t.id === tint))
      setConfigOption('selectedWindowTint', tint);
    if (interior && INTERIOR_MATERIAL_OPTIONS.some((m) => m.id === interior))
      setConfigOption('selectedInteriorMaterial', interior);
    if (seat && SEAT_COLOUR_OPTIONS.some((s) => s.id === seat))
      setConfigOption('selectedSeatColour', seat);
    if (dash && DASHBOARD_FINISH_OPTIONS.some((d) => d.id === dash))
      setConfigOption('selectedDashboardFinish', dash);
  }, [searchParams, setConfigOption]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'interior') setCameraPreset('interior');
    else if (tabId === 'wheels') setCameraPreset('sideLeft');
    else setCameraPreset('threeQuarter');
    playUiClickCue(soundEnabled);
  };

  const handleSaveBuild = () => {
    const paintName = PAINT_OPTIONS.find((p) => p.id === selectedPaint)?.name || 'AURORA';
    saveCurrentConfig(`${paintName} Spec`);
    setSavedNotice('Configuration saved locally');
    playUiClickCue(soundEnabled);
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleShareUrl = async () => {
    const params = {
      paint: selectedPaint,
      wheel: selectedWheelSet,
      caliper: selectedCaliperColour,
      tint: selectedWindowTint,
      interior: selectedInteriorMaterial,
      seat: selectedSeatColour,
      dash: selectedDashboardFinish,
    };
    setSearchParams(params);
    try {
      await navigator.clipboard.writeText(window.location.href);
      setSavedNotice('Shareable link copied');
    } catch {
      setSavedNotice('Shareable URL updated');
    }
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleScreenshot = () => {
    if (!canvasRef.current) return;
    try {
      const dataUrl = canvasRef.current.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `aurora-${selectedPaint}.png`;
      link.href = dataUrl;
      link.click();
      setSavedNotice('Snapshot downloaded');
      setTimeout(() => setSavedNotice(''), 2500);
    } catch {
      setSavedNotice('Snapshot unavailable');
    }
  };

  const toggleCompare = (id) => {
    setCompareIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id].slice(-2)
    );
  };

  const activePaintObj = PAINT_OPTIONS.find((p) => p.id === selectedPaint) || PAINT_OPTIONS[0];
  const activeWheelObj = WHEEL_OPTIONS.find((w) => w.id === selectedWheelSet) || WHEEL_OPTIONS[0];
  const activeCaliperObj =
    CALIPER_OPTIONS.find((c) => c.id === selectedCaliperColour) || CALIPER_OPTIONS[0];
  const activeTintObj =
    WINDOW_TINT_OPTIONS.find((t) => t.id === selectedWindowTint) || WINDOW_TINT_OPTIONS[1];
  const activeInteriorObj =
    INTERIOR_MATERIAL_OPTIONS.find((m) => m.id === selectedInteriorMaterial) ||
    INTERIOR_MATERIAL_OPTIONS[0];
  const activeSeatObj =
    SEAT_COLOUR_OPTIONS.find((s) => s.id === selectedSeatColour) || SEAT_COLOUR_OPTIONS[0];
  const activeDashObj =
    DASHBOARD_FINISH_OPTIONS.find((d) => d.id === selectedDashboardFinish) ||
    DASHBOARD_FINISH_OPTIONS[0];

  const comparedBuilds = savedBuilds.filter((b) => compareIds.includes(b.id));

  return (
    <section
      aria-label="AURORA Bespoke Configurator"
      className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8"
    >
      {/* Top Bar */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A15B]">Atelier Bespoke</p>
          <h1 className="font-display text-2xl font-semibold text-[#F5F2EA] sm:text-3xl">
            AURORA Configurator
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {savedNotice && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 rounded-sm border border-[#C6A15B]/50 bg-[#C6A15B]/15 px-3 py-1.5 text-xs text-[#D8B774]"
            >
              <Check className="h-3.5 w-3.5" />
              {savedNotice}
            </span>
          )}
          <button
            type="button"
            onClick={handleScreenshot}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F2EA] hover:border-[#C6A15B]"
          >
            <Camera className="h-3.5 w-3.5" />
            <span>Snapshot</span>
          </button>
          <button
            type="button"
            onClick={handleShareUrl}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#F5F2EA] hover:border-[#C6A15B]"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span>Share URL</span>
          </button>
          <button
            type="button"
            onClick={handleSaveBuild}
            className="inline-flex items-center gap-1.5 rounded-sm border border-[#C6A15B] bg-[#C6A15B]/15 px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] text-[#D8B774] hover:bg-[#C6A15B] hover:text-[#080808]"
          >
            <Bookmark className="h-3.5 w-3.5" />
            <span>Save Locally</span>
          </button>
          <button
            type="button"
            onClick={() => {
              resetConfig();
              setSearchParams({});
              playUiClickCue(soundEnabled);
            }}
            className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.12em] text-[#A09C94] hover:text-[#F5F2EA]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* 3D Preview + Active Summary */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          <CarScene
            className="h-[46vh] min-h-[380px] w-full lg:h-[58vh]"
            canvasRefExternal={canvasRef}
            interactiveModel={false}
            autoRotateOverride={!prefersReducedMotion()}
          />

          <div className="rounded-sm border border-white/10 bg-[#0F0F0F] p-4">
            <div className="flex items-center gap-2 text-[#C6A15B]">
              <Sparkles className="h-3.5 w-3.5" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">
                Current Specification Summary
              </span>
            </div>
            <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A09C94]">Paint</span>
                <p className="mt-0.5 font-medium text-[#F5F2EA]">{activePaintObj.name}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A09C94]">Wheels</span>
                <p className="mt-0.5 font-medium text-[#F5F2EA]">{activeWheelObj.name}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A09C94]">Calipers</span>
                <p className="mt-0.5 font-medium text-[#F5F2EA]">{activeCaliperObj.name}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A09C94]">Glass</span>
                <p className="mt-0.5 font-medium text-[#F5F2EA]">{activeTintObj.name}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A09C94]">Trim</span>
                <p className="mt-0.5 font-medium text-[#F5F2EA]">{activeInteriorObj.name}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A09C94]">Seats</span>
                <p className="mt-0.5 font-medium text-[#F5F2EA]">{activeSeatObj.name}</p>
              </div>
              <div className="col-span-2">
                <span className="text-[10px] uppercase tracking-[0.14em] text-[#A09C94]">Dashboard</span>
                <p className="mt-0.5 font-medium text-[#F5F2EA]">{activeDashObj.name}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Controls Panel */}
        <aside aria-label="Configuration Options" className="flex flex-col gap-4 lg:col-span-5">
          {/* Category Tabs */}
          <div role="tablist" className="grid grid-cols-4 gap-1 rounded-sm border border-white/10 bg-[#0F0F0F] p-1.5">
            {TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`rounded-sm py-2 text-xs font-medium uppercase tracking-[0.12em] transition ${
                  activeTab === tab.id
                    ? 'bg-[#C6A15B] text-[#080808]'
                    : 'text-[#A09C94] hover:bg-white/5 hover:text-[#F5F2EA]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="rounded-sm border border-white/10 bg-[#0F0F0F] p-5">
            {activeTab === 'exterior' && (
              <div>
                <ClipPreview clip={CINEMATIC_CLIPS.exterior} />
                <h2 className="font-display text-base font-semibold text-[#F5F2EA]">
                  Exterior Paint — {activePaintObj.name}
                </h2>
                <p className="mt-1 text-xs text-[#A09C94]">{activePaintObj.finish}</p>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {PAINT_OPTIONS.map((paint) => {
                    const active = paint.id === selectedPaint;
                    return (
                      <button
                        key={paint.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setConfigOption('selectedPaint', paint.id);
                          playUiClickCue(soundEnabled);
                        }}
                        className={`flex items-center gap-3 rounded-sm border p-3 text-left transition ${
                          active
                            ? 'border-[#C6A15B] bg-[#C6A15B]/10'
                            : 'border-white/10 bg-white/5 hover:border-white/25'
                        }`}
                      >
                        <span
                          className="h-7 w-7 shrink-0 rounded-full border border-white/25"
                          style={{ backgroundColor: paint.hex }}
                        />
                        <div>
                          <div className="text-xs font-medium text-[#F5F2EA]">{paint.name}</div>
                          <div className="text-[10px] text-[#A09C94]">{paint.finish}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'wheels' && (
              <div className="space-y-6">
                <div>
                  <h2 className="font-display text-base font-semibold text-[#F5F2EA]">
                    Wheel Architecture — {activeWheelObj.name}
                  </h2>
                  <div className="mt-3 space-y-2.5">
                    {WHEEL_OPTIONS.map((wheel) => {
                      const active = wheel.id === selectedWheelSet;
                      return (
                        <button
                          key={wheel.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setConfigOption('selectedWheelSet', wheel.id);
                            playUiClickCue(soundEnabled);
                          }}
                          className={`flex w-full items-center justify-between rounded-sm border p-3.5 text-left transition ${
                            active
                              ? 'border-[#C6A15B] bg-[#C6A15B]/10'
                              : 'border-white/10 bg-white/5 hover:border-white/25'
                          }`}
                        >
                          <div>
                            <div className="text-xs font-semibold text-[#F5F2EA]">{wheel.name}</div>
                            <div className="mt-0.5 text-[11px] text-[#A09C94]">{wheel.spec}</div>
                          </div>
                          {active && (
                            <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#C6A15B]">
                              Selected
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EA]">
                    Brake Calipers — {activeCaliperObj.name}
                  </h3>
                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    {CALIPER_OPTIONS.map((cal) => {
                      const active = cal.id === selectedCaliperColour;
                      return (
                        <button
                          key={cal.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setConfigOption('selectedCaliperColour', cal.id);
                            playUiClickCue(soundEnabled);
                          }}
                          className={`flex items-center gap-2.5 rounded-sm border p-2.5 text-left transition ${
                            active
                              ? 'border-[#C6A15B] bg-[#C6A15B]/10'
                              : 'border-white/10 bg-white/5 hover:border-white/25'
                          }`}
                        >
                          <span
                            className="h-5 w-5 shrink-0 rounded-full border border-white/25"
                            style={{ backgroundColor: cal.hex }}
                          />
                          <span className="text-xs text-[#F5F2EA]">{cal.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'details' && (
              <div>
                <ClipPreview clip={CINEMATIC_CLIPS.details} />
                <h2 className="font-display text-base font-semibold text-[#F5F2EA]">
                  Glazing Tint — {activeTintObj.name}
                </h2>
                <p className="mt-1 text-xs text-[#A09C94]">
                  Adjusts windshield, rear glass, and frameless door glazing opacity without affecting headlights.
                </p>
                <div className="mt-4 space-y-2.5">
                  {WINDOW_TINT_OPTIONS.map((tint) => {
                    const active = tint.id === selectedWindowTint;
                    return (
                      <button
                        key={tint.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setConfigOption('selectedWindowTint', tint.id);
                          playUiClickCue(soundEnabled);
                        }}
                        className={`flex w-full items-center justify-between rounded-sm border p-3.5 text-left transition ${
                          active
                            ? 'border-[#C6A15B] bg-[#C6A15B]/10'
                            : 'border-white/10 bg-white/5 hover:border-white/25'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className="h-6 w-6 rounded-sm border border-white/25"
                            style={{ backgroundColor: tint.hex, opacity: Math.min(1, tint.opacity + 0.25) }}
                          />
                          <span className="text-xs font-medium text-[#F5F2EA]">{tint.name}</span>
                        </div>
                        <span className="text-[11px] text-[#A09C94]">
                          {Math.round(tint.opacity * 100)}% Tint
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {activeTab === 'interior' && (
              <div className="space-y-5">
                <ClipPreview clip={CINEMATIC_CLIPS.interior} />
                <div>
                  <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EA]">
                    Cabin Material — {activeInteriorObj.name}
                  </h2>
                  <div className="mt-2.5 space-y-2">
                    {INTERIOR_MATERIAL_OPTIONS.map((mat) => {
                      const active = mat.id === selectedInteriorMaterial;
                      return (
                        <button
                          key={mat.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setConfigOption('selectedInteriorMaterial', mat.id);
                            playUiClickCue(soundEnabled);
                          }}
                          className={`flex w-full items-center justify-between rounded-sm border p-2.5 text-left transition ${
                            active
                              ? 'border-[#C6A15B] bg-[#C6A15B]/10'
                              : 'border-white/10 bg-white/5 hover:border-white/25'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span
                              className="h-5 w-5 rounded-full border border-white/20"
                              style={{ backgroundColor: mat.hex }}
                            />
                            <span className="text-xs text-[#F5F2EA]">{mat.name}</span>
                          </div>
                          {active && <span className="text-[10px] text-[#C6A15B]">Selected</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EA]">
                    Seat Upholstery — {activeSeatObj.name}
                  </h3>
                  <div className="mt-2.5 grid grid-cols-2 gap-2">
                    {SEAT_COLOUR_OPTIONS.map((seat) => {
                      const active = seat.id === selectedSeatColour;
                      return (
                        <button
                          key={seat.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setConfigOption('selectedSeatColour', seat.id);
                            playUiClickCue(soundEnabled);
                          }}
                          className={`flex items-center gap-2 rounded-sm border p-2.5 text-left transition ${
                            active
                              ? 'border-[#C6A15B] bg-[#C6A15B]/10'
                              : 'border-white/10 bg-white/5 hover:border-white/25'
                          }`}
                        >
                          <span
                            className="h-5 w-5 rounded-full border border-white/20"
                            style={{ backgroundColor: seat.hex }}
                          />
                          <span className="text-xs text-[#F5F2EA]">{seat.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EA]">
                    Dashboard Finish — {activeDashObj.name}
                  </h3>
                  <div className="mt-2.5 space-y-2">
                    {DASHBOARD_FINISH_OPTIONS.map((dash) => {
                      const active = dash.id === selectedDashboardFinish;
                      return (
                        <button
                          key={dash.id}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setConfigOption('selectedDashboardFinish', dash.id);
                            playUiClickCue(soundEnabled);
                          }}
                          className={`flex w-full items-center justify-between rounded-sm border p-2.5 text-left transition ${
                            active
                              ? 'border-[#C6A15B] bg-[#C6A15B]/10'
                              : 'border-white/10 bg-white/5 hover:border-white/25'
                          }`}
                        >
                          <span className="text-xs text-[#F5F2EA]">{dash.name}</span>
                          {active && <span className="text-[10px] text-[#C6A15B]">Selected</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Saved Local Builds & Comparison */}
          {savedBuilds.length > 0 && (
            <div className="rounded-sm border border-white/10 bg-[#0F0F0F] p-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F2EA]">
                  Saved Local Builds ({savedBuilds.length})
                </h3>
                <span className="text-[10px] text-[#A09C94]">Select up to 2 to compare</span>
              </div>
              <div className="mt-3 space-y-2">
                {savedBuilds.map((build) => {
                  const isComparing = compareIds.includes(build.id);
                  return (
                    <div
                      key={build.id}
                      className="flex items-center justify-between gap-2 rounded-sm border border-white/10 bg-white/5 px-3 py-2"
                    >
                      <div>
                        <div className="text-xs font-medium text-[#F5F2EA]">{build.label}</div>
                        <div className="text-[10px] text-[#A09C94]">
                          {build.config.selectedWheelSet} • {build.config.selectedCaliperColour}
                        </div>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleCompare(build.id)}
                          aria-pressed={isComparing}
                          aria-label={`Compare ${build.label}`}
                          className={`rounded-sm border p-1.5 text-[10px] ${
                            isComparing
                              ? 'border-[#C6A15B] bg-[#C6A15B]/20 text-[#D8B774]'
                              : 'border-white/15 text-[#A09C94] hover:text-[#F5F2EA]'
                          }`}
                        >
                          <GitCompare className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            restoreBuild(build);
                            setSavedNotice(`Loaded ${build.label}`);
                            setTimeout(() => setSavedNotice(''), 2000);
                          }}
                          className="rounded-sm border border-white/15 px-2.5 py-1 text-[10px] uppercase tracking-[0.12em] text-[#F5F2EA] hover:border-[#C6A15B]"
                        >
                          Load
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {comparedBuilds.length === 2 && (
                <div className="mt-3 border-t border-white/10 pt-3 text-[11px]">
                  <div className="mb-1.5 font-semibold uppercase tracking-[0.14em] text-[#C6A15B]">
                    Build Comparison
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[#A09C94]">
                    {comparedBuilds.map((b) => (
                      <div key={b.id} className="rounded-sm bg-black/30 p-2">
                        <div className="font-medium text-[#F5F2EA]">{b.label}</div>
                        <div>Paint: {b.config.selectedPaint}</div>
                        <div>Wheels: {b.config.selectedWheelSet}</div>
                        <div>Calipers: {b.config.selectedCaliperColour}</div>
                        <div>Seats: {b.config.selectedSeatColour}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
