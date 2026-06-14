import type { Config } from 'tailwindcss'

// Tailwind v4: most configuration lives in CSS via @theme
// This file handles content scanning only
const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
}

export default config
