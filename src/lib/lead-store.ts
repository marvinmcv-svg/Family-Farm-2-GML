"use client";

import { create } from "zustand";

type LeadState = {
  open: boolean;
  city: string | null;
  openModal: (city?: string | null) => void;
  closeModal: () => void;
};

export const useLeadStore = create<LeadState>((set) => ({
  open: false,
  city: null,
  openModal: (city = null) => set({ open: true, city }),
  closeModal: () => set({ open: false, city: null }),
}));
