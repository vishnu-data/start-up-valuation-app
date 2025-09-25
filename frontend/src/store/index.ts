import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { AppState, Scenario } from '@/types';

export const useAppStore = create<AppState>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        currentScenario: null,
        scenarios: [],
        isLoading: false,
        isCalculating: false,
        isSaving: false,
        activeTab: 'setup',
        showMobileMenu: false,
        error: null,
        validationErrors: [],

        // Actions
        setCurrentScenario: (scenario) => set({ currentScenario: scenario }),
        
        setScenarios: (scenarios) => set({ scenarios }),
        
        addScenario: (scenario) => 
          set((state) => ({ 
            scenarios: [scenario, ...state.scenarios],
            currentScenario: scenario 
          })),
        
        updateScenario: (updatedScenario) => 
          set((state) => ({
            scenarios: state.scenarios.map(s => 
              s.id === updatedScenario.id ? updatedScenario : s
            ),
            currentScenario: state.currentScenario?.id === updatedScenario.id 
              ? updatedScenario 
              : state.currentScenario
          })),
        
        deleteScenario: (id) => 
          set((state) => ({
            scenarios: state.scenarios.filter(s => s.id !== id),
            currentScenario: state.currentScenario?.id === id 
              ? null 
              : state.currentScenario
          })),
        
        setLoading: (loading) => set({ isLoading: loading }),
        
        setCalculating: (calculating) => set({ isCalculating: calculating }),
        
        setSaving: (saving) => set({ isSaving: saving }),
        
        setActiveTab: (tab) => set({ activeTab: tab }),
        
        setShowMobileMenu: (show) => set({ showMobileMenu: show }),
        
        setError: (error) => set({ error }),
        
        setValidationErrors: (errors) => set({ validationErrors: errors }),
        
        clearErrors: () => set({ error: null, validationErrors: [] }),
      }),
      {
        name: 'startup-simulator-storage',
        partialize: (state) => ({
          currentScenario: state.currentScenario,
          scenarios: state.scenarios,
          activeTab: state.activeTab,
        }),
      }
    ),
    { name: 'startup-simulator' }
  )
);

// Computed selectors
export const useCurrentScenario = () => useAppStore((state) => state.currentScenario);
export const useScenarios = () => useAppStore((state) => state.scenarios);
export const useIsLoading = () => useAppStore((state) => state.isLoading);
export const useIsCalculating = () => useAppStore((state) => state.isCalculating);
export const useIsSaving = () => useAppStore((state) => state.isSaving);
export const useActiveTab = () => useAppStore((state) => state.activeTab);
export const useError = () => useAppStore((state) => state.error);
export const useValidationErrors = () => useAppStore((state) => state.validationErrors);

// Action selectors
export const useScenarioActions = () => useAppStore((state) => ({
  setCurrentScenario: state.setCurrentScenario,
  addScenario: state.addScenario,
  updateScenario: state.updateScenario,
  deleteScenario: state.deleteScenario,
}));

export const useLoadingActions = () => useAppStore((state) => ({
  setLoading: state.setLoading,
  setCalculating: state.setCalculating,
  setSaving: state.setSaving,
}));

export const useUIActions = () => useAppStore((state) => ({
  setActiveTab: state.setActiveTab,
  setShowMobileMenu: state.setShowMobileMenu,
}));

export const useErrorActions = () => useAppStore((state) => ({
  setError: state.setError,
  setValidationErrors: state.setValidationErrors,
  clearErrors: state.clearErrors,
}));