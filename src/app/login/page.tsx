'use client'
import { useState, useEffect, Suspense } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { CREDIT_PACKAGES } from '@/lib/constants'

function LoginForm() {
  const searchParams = useSearchParams()
  const reason = searchParams.get('reason')       // 'free_used'
  const modeParam = searchParams.get('mode')      // 'signup' | null

  const [mode, setMode] = useState<'login' | 'signup'>(
    modeParam === 'signup' || reason === 'free_used' ? 'signup' : 'login'
  )
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const supabase = createClient()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setMessage('')

    if (mode === 'signup') {
      const { error } = await supabase.auth.signUp({ email, password })
      if (error) setError(error.message)
      else setMessage('✦ Check your email to confirm your account, then come back to sign in.')
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) setError(error.message)
      else router.push('/upload')
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#f8f9fa]/80 backdrop-blur-md border-b border-[#3f3d56]/10">
        <div className="flex justify-between items-center h-20 px-6 md:px-16 max-w-[1200px] mx-auto">
          <Link href="/" className="font-playfair text-2xl font-bold text-[#3f3d56] flex items-center gap-2">
            <span className="text-[#f59e0b]">✦</span> AetherPalm
          </Link>
        </div>
      </nav>

      <main className="flex-grow w-full max-w-[1200px] mx-auto mt-32 px-6 md:px-16 flex flex-col lg:flex-row gap-16 mb-20">

        {/* Left: Form */}
        <section className="w-full lg:w-1/2 flex flex-col justify-center">

          {/* Context banner when arriving after free reading */}
          {reason === 'free_used' && (
            <div className="mb-8 p-5 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30">
              <p className="text-[#3f3d56] font-semibold text-sm">
                🔮 You've used your free reading
              </p>
              <p className="text-[#44474e] text-sm mt-1">
                Create a free account — you'll get <strong>1 free credit</strong> to use immediately.
              </p>
            </div>
          )}

          <div className="mb-10">
            <h1 className="font-playfair text-5xl font-semibold text-[#1a1c1e] mb-4">
              {mode === 'signup' ? 'Create Account' : 'Welcome Back'}
            </h1>
            <p className="text-[#44474e] max-w-md leading-relaxed">
              {mode === 'signup'
                ? 'Join AetherPalm and get your first credit free to unlock a full reading.'
                : 'Sign in to access your readings and credits.'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 max-w-md">
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#44474e] uppercase tracking-wider" htmlFor="email">
                Email
              </label>
              <input
                id="email" type="email" required
                value={email} onChange={e => setEmail(e.target.value)}
                placeholder="astrea@cosmos.ai"
                className="w-full bg-white border border-[#c4c6cf]/50 rounded-lg py-3 px-4 input-clean text-[#1a1c1e] placeholder-[#44474e]/40 focus:border-[#3f3d56]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-medium text-[#44474e] uppercase tracking-wider" htmlFor="password">
                Password
              </label>
              <input
                id="password" type="password" required minLength={6}
                value={password} onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white border border-[#c4c6cf]/50 rounded-lg py-3 px-4 input-clean text-[#1a1c1e] focus:border-[#3f3d56]"
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3">
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}
            {message && (
              <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                <p className="text-green-700 text-sm">{message}</p>
              </div>
            )}

            <div className="pt-2 space-y-4">
              <button
                type="submit" disabled={loading}
                className="w-full py-4 bg-[#3f3d56] text-white text-sm font-bold tracking-widest rounded-lg hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-60"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    {mode === 'signup' ? 'Creating account...' : 'Signing in...'}
                  </span>
                ) : mode === 'signup' ? 'CREATE ACCOUNT — GET 1 FREE CREDIT' : 'SIGN IN'}
              </button>

              <p className="text-center text-sm text-[#44474e]">
                {mode === 'signup' ? 'Already a seeker?' : 'New to AetherPalm?'}{' '}
                <button
                  type="button"
                  onClick={() => { setMode(mode === 'signup' ? 'login' : 'signup'); setError(''); setMessage('') }}
                  className="text-[#3f3d56] font-semibold hover:underline"
                >
                  {mode === 'signup' ? 'Sign In' : 'Create Account'}
                </button>
              </p>
            </div>
          </form>
        </section>

        {/* Right: Credit Packages */}
        <section className="w-full lg:w-1/2 flex flex-col">
          <div className="mb-10">
            <h2 className="font-playfair text-3xl font-medium text-[#1a1c1e] mb-2">Celestial Credits</h2>
            <p className="text-[#44474e]">Choose your gateway to deeper cosmic insights.</p>
          </div>
          <div className="grid grid-cols-1 gap-5">
            {CREDIT_PACKAGES.map(pkg => (
              <Link
                href="/credits"
                key={pkg.id}
                className={`card-hover cursor-pointer p-7 rounded-xl flex justify-between items-center transition-all no-underline ${
                  pkg.featured
                    ? 'bg-[#3f3d56] text-white border border-[#3f3d56] shadow-xl scale-[1.02]'
                    : 'bg-white border border-[#e2e3e4] hover:border-[#3f3d56]/40'
                }`}
              >
                <div>
                  <h3 className={`font-playfair text-xl font-medium ${pkg.featured ? 'text-white' : 'text-[#1a1c1e]'}`}>
                    {pkg.name}
                  </h3>
                  <p className={`text-sm mt-1 ${pkg.featured ? 'text-white/70' : 'text-[#44474e]'}`}>
                    {pkg.readings === 'unlimited' ? 'Unlimited 30-Day Pass' : `${pkg.readings} reading${Number(pkg.readings) > 1 ? 's' : ''}`}
                  </p>
                </div>
                <div className="text-right">
                  <div className={`font-playfair text-2xl font-semibold ${pkg.featured ? 'text-white' : 'text-[#3f3d56]'}`}>
                    ${pkg.price}
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full uppercase tracking-tight ${
                    pkg.featured ? 'bg-white/20 text-white' : 'bg-[#f0f1f2] text-[#44474e]'
                  }`}>
                    {pkg.badge}
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-[#44474e]/40 text-center">
            New accounts receive 1 free credit automatically
          </p>
        </section>

      </main>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-[#3f3d56]/20 border-t-[#3f3d56] rounded-full animate-spin" />
    </div>}>
      <LoginForm />
    </Suspense>
  )
}
