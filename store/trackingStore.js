import {create} from 'zustand';

// Zustand store to track the current screen
export const useTrackingStore = create((set) => ({
  currentScreen: null,          // state to store current screen
  setCurrentScreen: (screen) => set({ currentScreen: screen }), // action
  
  // Reset tracking store state
  resetTrackingStore: () => set({ currentScreen: null }),
}));
