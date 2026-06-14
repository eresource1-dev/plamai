import { CreditPackage } from '@/types'

export const CREDIT_PACKAGES: CreditPackage[] = [
  {
    id: 'soul-seeker',
    name: 'Soul Seeker',
    label: 'Essential',
    readings: 1,
    price: 2.99,
    badge: 'Essential',
    featured: false,
  },
  {
    id: 'fate-weaver',
    name: 'Fate Weaver',
    label: 'Most Divine',
    readings: 5,
    price: 9.99,
    badge: 'Most Divine',
    featured: true,
  },
  {
    id: 'oracle-access',
    name: 'Oracle Access',
    label: 'Premium',
    readings: 'unlimited',
    price: 24.99,
    badge: 'Premium',
    featured: false,
  },
]

export const PALM_LINE_LABELS = {
  life_line: { color: '#f59e0b', icon: '◉', label: 'Life Path' },
  heart_line: { color: '#6001d1', icon: '♥', label: 'Love & Relationships' },
  head_line: { color: '#3f3d56', icon: '◈', label: 'Career & Mind' },
} as const
