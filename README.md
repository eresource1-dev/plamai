# AetherPalm AI

AI-powered celestial palmistry web application built with Next.js, Supabase, and Claude claude-sonnet-4-6 via OpenRouter.

## Stack

| Layer | Technology |
|-------|------------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Auth & DB | Supabase |
| AI Vision | Claude claude-sonnet-4-6 via OpenRouter |
| Deployment | Vercel |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── login/page.tsx        # Auth (sign up / sign in)
│   ├── upload/page.tsx       # Palm image upload
│   ├── reading/[id]/page.tsx # AI reading results
│   ├── credits/page.tsx      # Credit packages / paywall
│   └── api/
│       └── analyze-palm/route.ts  # AI analysis endpoint
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── palm/
│       └── ReadingResults.tsx
├── lib/
│   ├── supabase/
│   │   ├── client.ts         # Browser Supabase client
│   │   └── server.ts         # Server Supabase client
│   ├── palm-ai.ts            # OpenRouter / Claude integration
│   └── constants.ts          # Credit packages, palm line config
├── types/index.ts
└── middleware.ts              # Auth route protection
supabase/
└── schema.sql                 # Run this in Supabase SQL Editor
```

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up environment variables
```bash
cp .env.example .env.local
# Fill in your keys
```

### 3. Set up Supabase
- Create a project at https://supabase.com
- Run `supabase/schema.sql` in the SQL Editor
- Create a storage bucket named `palm-images` (public)
- Copy your project URL and anon key to `.env.local`

### 4. Get OpenRouter API Key
- Sign up at https://openrouter.ai
- Create an API key and add to `.env.local`
- Model used: `anthropic/claude-sonnet-4-6`

### 5. Run development server
```bash
npm run dev
```

## Deploy to Vercel

```bash
npx vercel
# Add all environment variables in Vercel Dashboard > Settings > Environment Variables
```

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with hero, features, how-it-works |
| `/login` | Sign up / Sign in + credit package preview |
| `/upload` | Palm image upload with drag & drop |
| `/reading/[id]` | AI-generated reading results |
| `/credits` | Credit package selection (paywall) |
