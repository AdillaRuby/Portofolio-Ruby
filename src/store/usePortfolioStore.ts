'use client'

import { create } from 'zustand'
import type { PortfolioStore, Theme, Project, Certificate } from '@/types'

export const usePortfolioStore = create<PortfolioStore>((set, get) => ({
  theme: 'dark',
  isLoading: true,
  activeSection: 'hero',
  selectedProject: null,
  selectedCertificate: null,

  setTheme: (theme: Theme) => {
    set({ theme })
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-theme', theme)
      if (theme === 'dark') {
        document.documentElement.classList.add('dark')
      } else {
        document.documentElement.classList.remove('dark')
      }
      localStorage.setItem('theme', theme)
    }
  },

  toggleTheme: () => {
    const current = get().theme
    get().setTheme(current === 'dark' ? 'light' : 'dark')
  },

  setIsLoading: (loading: boolean) => set({ isLoading: loading }),

  setActiveSection: (section: string) => set({ activeSection: section }),

  setSelectedProject: (project: Project | null) => set({ selectedProject: project }),

  setSelectedCertificate: (cert: Certificate | null) => set({ selectedCertificate: cert }),
}))
