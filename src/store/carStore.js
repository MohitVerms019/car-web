import { create } from 'zustand';

const STORAGE_KEY = 'aurora_config_v1';

export const DEFAULT_CONFIG = {
  version: 1,
  selectedPaint: 'champagne-gold',
  selectedWheelSet: 'forged',
  selectedCaliperColour: 'champagne',
  selectedWindowTint: 'smoke',
  selectedInteriorMaterial: 'obsidian-leather',
  selectedSeatColour: 'espresso',
  selectedDashboardFinish: 'forged-carbon',
};

const DEFAULT_OPEN_COMPONENTS = {
  door_driver: false,
  door_passenger: false,
  hood_front: false,
  engine_cover: false,
  windows: false,
  spoiler: false,
  mirrors: false,
  fuel_cap: false,
};

function readSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.version === 1) return parsed;
    return null;
  } catch {
    return null;
  }
}

function writeSavedState(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const initialSaved = typeof window !== 'undefined' ? readSavedState() : null;

export const useCarStore = create((set, get) => ({
  // Navigation & viewer control
  selectedCameraPreset: 'threeQuarter',
  cameraCommandNonce: 0,
  viewerInteractionEnabled: true,
  selectedPartId: null,
  environmentPreset: 'studio',
  graphicsQuality: 'high',
  soundEnabled: false,
  headlightsEnabled: true,
  autoRotate: false,

  // Loading & WebGL state
  modelLoadProgress: 0,
  modelLoaded: false,
  sceneError: null,

  // Mechanical open state (serialisable booleans only)
  openComponents: { ...DEFAULT_OPEN_COMPONENTS },

  // Configurator selections (restored from localStorage if available)
  selectedPaint: initialSaved?.activeConfig?.selectedPaint ?? DEFAULT_CONFIG.selectedPaint,
  selectedWheelSet: initialSaved?.activeConfig?.selectedWheelSet ?? DEFAULT_CONFIG.selectedWheelSet,
  selectedCaliperColour:
    initialSaved?.activeConfig?.selectedCaliperColour ?? DEFAULT_CONFIG.selectedCaliperColour,
  selectedWindowTint:
    initialSaved?.activeConfig?.selectedWindowTint ?? DEFAULT_CONFIG.selectedWindowTint,
  selectedInteriorMaterial:
    initialSaved?.activeConfig?.selectedInteriorMaterial ?? DEFAULT_CONFIG.selectedInteriorMaterial,
  selectedSeatColour:
    initialSaved?.activeConfig?.selectedSeatColour ?? DEFAULT_CONFIG.selectedSeatColour,
  selectedDashboardFinish:
    initialSaved?.activeConfig?.selectedDashboardFinish ?? DEFAULT_CONFIG.selectedDashboardFinish,

  savedBuilds: initialSaved?.savedBuilds ?? [],
  lastSavedAt: initialSaved?.lastSavedAt ?? null,

  setCameraPreset: (preset) =>
    set((s) => ({
      selectedCameraPreset: preset,
      cameraCommandNonce: s.cameraCommandNonce + 1,
    })),

  resetCamera: () =>
    set((s) => ({
      selectedCameraPreset: 'threeQuarter',
      selectedPartId: null,
      cameraCommandNonce: s.cameraCommandNonce + 1,
    })),

  setSelectedPartId: (id) => set({ selectedPartId: id }),
  setEnvironmentPreset: (environmentPreset) => set({ environmentPreset }),
  setGraphicsQuality: (graphicsQuality) => set({ graphicsQuality }),
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
  toggleHeadlights: () => set((s) => ({ headlightsEnabled: !s.headlightsEnabled })),
  toggleAutoRotate: () => set((s) => ({ autoRotate: !s.autoRotate })),
  setModelLoadProgress: (modelLoadProgress) => set({ modelLoadProgress }),
  setModelLoaded: (modelLoaded) => set({ modelLoaded }),
  setSceneError: (sceneError) => set({ sceneError }),

  toggleComponent: (id) =>
    set((s) => ({
      openComponents: {
        ...s.openComponents,
        [id]: !s.openComponents[id],
      },
    })),

  setComponentOpen: (id, isOpen) =>
    set((s) => ({
      openComponents: {
        ...s.openComponents,
        [id]: isOpen,
      },
    })),

  openAllSupported: () =>
    set({
      openComponents: {
        door_driver: true,
        door_passenger: true,
        hood_front: true,
        engine_cover: true,
        windows: true,
        spoiler: true,
        mirrors: false, // keep mirrors unfolded when doors are open for realism
        fuel_cap: true,
      },
    }),

  closeAllComponents: () =>
    set({
      openComponents: { ...DEFAULT_OPEN_COMPONENTS },
    }),

  resetMechanicalState: () =>
    set((s) => ({
      openComponents: { ...DEFAULT_OPEN_COMPONENTS },
      selectedPartId: null,
      selectedCameraPreset: 'threeQuarter',
      cameraCommandNonce: s.cameraCommandNonce + 1,
    })),

  setConfigOption: (key, value) => set({ [key]: value }),

  resetConfig: () =>
    set({
      selectedPaint: DEFAULT_CONFIG.selectedPaint,
      selectedWheelSet: DEFAULT_CONFIG.selectedWheelSet,
      selectedCaliperColour: DEFAULT_CONFIG.selectedCaliperColour,
      selectedWindowTint: DEFAULT_CONFIG.selectedWindowTint,
      selectedInteriorMaterial: DEFAULT_CONFIG.selectedInteriorMaterial,
      selectedSeatColour: DEFAULT_CONFIG.selectedSeatColour,
      selectedDashboardFinish: DEFAULT_CONFIG.selectedDashboardFinish,
    }),

  saveCurrentConfig: (label) => {
    const state = get();
    const activeConfig = {
      version: 1,
      selectedPaint: state.selectedPaint,
      selectedWheelSet: state.selectedWheelSet,
      selectedCaliperColour: state.selectedCaliperColour,
      selectedWindowTint: state.selectedWindowTint,
      selectedInteriorMaterial: state.selectedInteriorMaterial,
      selectedSeatColour: state.selectedSeatColour,
      selectedDashboardFinish: state.selectedDashboardFinish,
    };
    const now = new Date().toISOString();
    const newBuild = {
      id: `build-${Date.now()}`,
      label: label || `AURORA Spec #${state.savedBuilds.length + 1}`,
      createdAt: now,
      config: activeConfig,
    };
    const nextBuilds = [newBuild, ...state.savedBuilds].slice(0, 5);
    writeSavedState({ version: 1, activeConfig, savedBuilds: nextBuilds, lastSavedAt: now });
    set({ savedBuilds: nextBuilds, lastSavedAt: now });
    return newBuild;
  },

  restoreBuild: (build) => {
    if (!build?.config) return;
    set({
      selectedPaint: build.config.selectedPaint,
      selectedWheelSet: build.config.selectedWheelSet,
      selectedCaliperColour: build.config.selectedCaliperColour,
      selectedWindowTint: build.config.selectedWindowTint,
      selectedInteriorMaterial: build.config.selectedInteriorMaterial,
      selectedSeatColour: build.config.selectedSeatColour,
      selectedDashboardFinish: build.config.selectedDashboardFinish,
    });
  },
}));
