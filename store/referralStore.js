import { create } from 'zustand';

export const useReferralStore = create((set, get) => ({
  referralCode: null, // initial state

  setReferral: (ref) => set({ referralCode: ref }),
  getReferral: () => get().referralCode,
  clearReferral: () => set({ referralCode: null }),
}));
