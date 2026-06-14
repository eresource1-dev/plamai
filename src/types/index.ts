export type PalmReading = {
  id: string
  user_id: string
  image_url: string
  life_line: LineReading
  heart_line: LineReading
  head_line: LineReading
  career_insight: string
  overall_summary: string
  vitality_score: string
  dominant_theme: string
  created_at: string
}

export type LineReading = {
  title: string
  description: string
  theme: string
  tags: string[]
}

export type CreditPackage = {
  id: string
  name: string
  label: string
  readings: number | 'unlimited'
  price: number
  badge: string
  featured: boolean
}

export type UserProfile = {
  id: string
  email: string
  credits: number
  created_at: string
}
