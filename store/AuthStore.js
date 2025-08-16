import { create } from "zustand";

export const authStore = create((set) => ({
  isAuthenticated: false,
  user: null,
  login: (user) => set({ isAuthenticated: true, user }),
  logOut: () => set({ isAuthenticated: false, user: null }),
}));

