// store/authStore.js
import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isLoggedIn: false,
  savedJobs: [],

  login: (userData) => set({
    user: userData,
    isLoggedIn: true,
  }),

  logout: () => set({
    user: null,
    isLoggedIn: false,
    savedJobs: [],
  }),

  saveJob: (job) => set(state => ({
    savedJobs: state.savedJobs.find(j => j.id === job.id)
      ? state.savedJobs                            // already saved, don't duplicate
      : [...state.savedJobs, job],                 // add new job
  })),

  removeJob: (jobId) => set(state => ({
    savedJobs: state.savedJobs.filter(j => j.id !== jobId),
  })),
}));