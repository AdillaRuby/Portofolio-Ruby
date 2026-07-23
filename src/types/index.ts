import type { ComponentType } from 'react'
import type { StaticImageData } from 'next/image'

// ─── Core Data Types ──────────────────────────────────────────────────

export interface Project {
  id: string
  title: string
  desc: string
  tech: string[]
  category: string
  image: StaticImageData | string
  github: string
  demo: string
  featured?: boolean
}

export interface Certificate {
  id: string
  title: string
  issuer: string
  year: string
  image: string
  credential?: string
}

export interface Skill {
  name: string
  logo: string
  color: string
  category: 'Frontend' | 'Backend' | 'Mobile' | 'Tools' | '3D' | 'State' | 'Forms' | 'Deployment'
}

export interface EducationItem {
  level: string
  school: string
  period: string
  logo: StaticImageData | string
  description?: string
}

export interface ExperienceItem {
  role: string
  company: string
  period: string
  description: string
  tech: string[]
  type: 'work' | 'project' | 'organization'
}

export interface SocialLink {
  icon: ComponentType<{ size?: number; className?: string }>
  label: string
  value?: string
  href: string
}

// ─── Form Types ──────────────────────────────────────────────────────

export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
}

// ─── UI Types ────────────────────────────────────────────────────────

export type Theme = 'light' | 'dark'
export type FormStatus = 'idle' | 'sending' | 'success' | 'error'

export interface NavLink {
  label: string
  href: string
}

// ─── Store Types ─────────────────────────────────────────────────────

export interface PortfolioStore {
  theme: Theme
  isLoading: boolean
  activeSection: string
  selectedProject: Project | null
  selectedCertificate: Certificate | null
  setTheme: (theme: Theme) => void
  setIsLoading: (loading: boolean) => void
  setActiveSection: (section: string) => void
  setSelectedProject: (project: Project | null) => void
  setSelectedCertificate: (cert: Certificate | null) => void
  toggleTheme: () => void
}
