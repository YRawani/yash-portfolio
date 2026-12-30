import type { ComponentType } from 'react'

export type IconComponent = ComponentType<{ className?: string; size?: number | string }>

export interface NavItem {
  id: string
  label: string
}

export interface Skill {
  name: string
  icon?: IconComponent
}

export interface SkillCategory {
  id: string
  title: string
  icon: IconComponent
  skills: Skill[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  current?: boolean
  responsibilities: string[]
}

export type ProjectKind = 'mobile' | 'web'

export type ProjectFilterId = 'all' | 'mobile' | 'iot' | 'healthcare' | 'commerce' | 'web'

export type MockupVariant =
  | 'enterprise'
  | 'logistics'
  | 'ecommerce'
  | 'healthcare'
  | 'wearable'
  | 'foodtruck'
  | 'laundry'
  | 'web'

export interface Project {
  id: string
  name: string
  /** Display category shown on the card and in the modal. */
  category: string
  /** Mobile app or website. Drives the "Mobile Applications" / "Web Development" filters. */
  kind: ProjectKind
  /** Extra filter groups this project belongs to (besides the kind). */
  tags: Exclude<ProjectFilterId, 'all' | 'mobile' | 'web'>[]
  description: string
  features: string[]
  technologies: string[]
  contribution: string
  mockup: MockupVariant
}

export interface ExpertiseItem {
  title: string
  description: string
  icon: IconComponent
}
