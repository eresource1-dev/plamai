'use client'
import { useState, useCallback, useEffect } from 'react'
import { useDropzone } from 'react-dropzone'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { createClient } from '@/lib/supabase/client'

const FREE_READING_KEY = 'aetherpalm_free_used'

// ─── State machine ────────────────────────────────────────────
// 'free'       → guest, first reading, no login/credits needed
// 'need_login' → free reading used, must sign in first
// 'need_credit'→ signed in but 0 credits, must purchase
// 'ready'      → signed in + has credits, can run
type Stage = 'free' | 'need_login' | 'need_credit' | 'ready'

export default function UploadPage() {
  const [file, setFile] = useState<File | null>(null)
  const [preview, setPreview] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [loadingStep, setLoadingStep] = useState('')
  const [error, setError] = useState('')
  const [stage, setStage] = useState<Stage>('free')
  const [credits, setCredits] = useState<number | null>(null)
  const [user, setUser] = useState<any>(null)
  const [pageReady, setPageReady] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  // ── Resolve stage on mount + auth change ──────────────────────
  useEffect(() => {
    const resolve = async () => {
      const freeUsed = localStorage.getItem(FREE_READING_KEY) === 'true'
      const { data: { user: u } } = await supabase.auth.getUser()
      setUser(u)

      if (!u) {
        // Not logged in
        setStage(freeUsed ? 'need_login' : 'free')
        setPageReady(true)
        return
      }

      // Logged in → fetch credits
      const { data: profile } = await supabase
        .from('profiles')
        .select('credits')
        .eq('id', u.id)
        .single()

      const c = profile?.credits ?? 0
      setCredits(c)
      setStage(c > 0 ? 'ready' : 'need_credit')
      setPageReady(true)
    }

    resolve()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(() => resolve())
    return () => subscription.unsubscribe()
  }, [])

  // ── Dropzone ──────────────────────────────────────────────────
  const onDrop = useCallback((accepted: File[]) => {
    const f = accepted[0]
    if (!f) return
    setFile(f)
    setPreview(URL.createObjectURL(f))
    setError('')
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': ['.jpeg', '.jpg', '.png', '.webp'] },
    maxFiles: 1,
    disabled: stage === 'need_login' || stage === 'need_credit',
  })

  // ── Canvas compress → base64 ──────────────────────────────────
  const toBase64 = (f: File): Promise<string> =>
    new Promise((resolve, reject) => {
      const img = new Image()
      const objectUrl = URL.createObjectURL(f)
      img.onload = () => {
        URL.revokeObjectURL(objectUrl)
        const MAX = 1200
        let { width, height } = img
        if (width > MAX || height > MAX) {
          if (width > height) { height = Math.round((height * MAX) / width); width = MAX }
          else { width = Math.round((width * MAX) / height); height = MAX }
        }
        const canvas = document.createElement('canvas')
        canvas.width = width; canvas.height = height
        canvas.getContext('2d')!.drawImage(img, 0, 0, width, height)
        resolve(canvas.toDataURL('image/jpeg', 0.85).split(',')[1])
      }
      img.onerror = reject
      img.src = objectUrl
    })

  // ── Main action ────────────────────────────────────────────────
  const handleAnalyze = async () => {
    // Gate: redirect instead of run
    if (stage === 'need_login') { router.push('/login?reason=free_used'); return }
    if (stage === 'need_credit') { router.push('/credits'); return }
    if (!file) return

    setLoading(true)
    setError('')
    try {
      setLoadingStep('Preparing your palm image...')
      const base64 = await toBase64(file)

      setLoadingStep('Consulting the celestial archives...')
      const response = await fetch('/api/analyze-palm', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: base64,
          userId: user?.id ?? null,
          isGuest: stage === 'free',
        }),
      })

      const json = await response.json()

      // Special case: server says no credits → redirect to purchase
      if (response.status === 402 || json.error === 'INSUFFICIENT_CREDITS') {
        router.push('/credits?reason=no_credits')
        return
      }

      if (!response.ok) throw new Error(json.error || 'Analysis failed. Please try again.')

      // Mark guest free reading consumed
      if (stage === 'free') {
        localStorage.setItem(FREE_READING_KEY, 'true')
      }

      setLoadingStep('Almost there...')

      if (json.readingId) {
        router.push(`/reading/${json.readingId}`)
      } else if (json.reading) {
        sessionStorage.setItem('guest_reading', JSON.stringify(json.reading))
        router.push('/reading/preview')
      } else {
        throw new Error('No reading returned. Please try again.')
      }
    } catch (err: any) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
      setLoadingStep('')
    }
  }
  // ── Stage-aware UI helpers ────────────────────────────────────
  const buttonLabel = () => {
    if (loading) return null
    if (stage === 'need_login') return 'Sign In to Continue ✦'
    if (stage === 'need_credit') return 'Get Credits to Continue ✦'
    return 'Reveal My Destiny ✦'
  }

  const buttonDisabled = loading || (!file && stage === 'free') || (!file && stage === 'ready')

  if (!pageReady) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-10 h-10 border-2 border-[#3f3d56]/20 border-t-[#3f3d56] rounded-full animate-spin" />
        </div>
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 md:px-16 max-w-[1200px] mx-auto">

        {/* Page header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3f3d56]/5 border border-[#3f3d56]/10 mb-6">
            <span className="text-[#f59e0b] text-sm">✦</span>
            <span className="text-xs font-medium text-[#3f3d56] uppercase tracking-widest">Palm Reading</span>
          </div>
          <h1 className="font-playfair text-5xl font-bold text-[#1a1c1e] mb-4">Show Us Your Hand</h1>
          <p className="text-[#44474e] text-lg">
            Upload a clear photo of your dominant hand palm. Natural lighting works best.
          </p>

          {/* Stage badge */}
          {stage === 'free' && (
            <p className="mt-3 text-sm text-[#f59e0b] font-medium">
              ✦ Your first reading is completely free — no account needed
            </p>
          )}
          {stage === 'ready' && credits !== null && (
            <p className="mt-3 text-sm text-[#3f3d56] font-medium">
              ✦ You have <span className="font-bold">{credits} credit{credits !== 1 ? 's' : ''}</span> remaining
            </p>
          )}
        </div>

        <div className="max-w-xl mx-auto space-y-6">

          {/* ── STAGE: need_login ── */}
          {stage === 'need_login' && (
            <div className="rounded-2xl overflow-hidden border-2 border-[#3f3d56]">
              <div className="bg-[#3f3d56] p-8 text-center space-y-3">
                <div className="text-4xl">🔮</div>
                <h2 className="font-playfair text-2xl font-semibold text-white">
                  You've used your free reading
                </h2>
                <p className="text-white/70 text-sm leading-relaxed">
                  Create a free account to unlock more readings with credits.
                </p>
              </div>
              <div className="bg-white p-8 space-y-3">
                <a href="/login?reason=free_used&mode=signup"
                  className="block w-full text-center bg-[#f59e0b] text-white py-4 rounded-xl font-bold text-lg hover:brightness-110 transition-all">
                  Create Free Account
                </a>
                <a href="/login?reason=free_used"
                  className="block w-full text-center border-2 border-[#3f3d56] text-[#3f3d56] py-4 rounded-xl font-bold hover:bg-[#f3f4f5] transition-all">
                  Sign In
                </a>
                <p className="text-center text-xs text-[#44474e]/50 pt-1">
                  After signing in, 1 free credit is added to your account
                </p>
              </div>
            </div>
          )}

          {/* ── STAGE: need_credit ── */}
          {stage === 'need_credit' && (
            <div className="rounded-2xl overflow-hidden border-2 border-[#f59e0b]">
              <div className="bg-[#f59e0b] p-8 text-center space-y-2">
                <div className="text-4xl">⚡</div>
                <h2 className="font-playfair text-2xl font-semibold text-white">
                  You're out of credits
                </h2>
                <p className="text-white/80 text-sm">
                  Purchase credits to continue your celestial journey
                </p>
              </div>
              <div className="bg-white p-8 space-y-4">
                <div className="grid grid-cols-3 gap-3 text-center text-sm">
                  {[
                    { name: 'Soul Seeker', reads: '1 Reading', price: '$2.99' },
                    { name: 'Fate Weaver', reads: '5 Readings', price: '$9.99', featured: true },
                    { name: 'Oracle', reads: 'Unlimited', price: '$24.99' },
                  ].map(p => (
                    <div key={p.name} className={`rounded-xl p-3 border-2 ${p.featured ? 'border-[#3f3d56] bg-[#3f3d56] text-white' : 'border-[#e2e3e4]'}`}>
                      <div className={`font-bold text-xs ${p.featured ? 'text-white' : 'text-[#3f3d56]'}`}>{p.name}</div>
                      <div className={`text-[10px] mt-0.5 ${p.featured ? 'text-white/70' : 'text-[#44474e]'}`}>{p.reads}</div>
                      <div className={`font-playfair font-bold text-lg mt-1 ${p.featured ? 'text-white' : 'text-[#f59e0b]'}`}>{p.price}</div>
                    </div>
                  ))}
                </div>
                <a href="/credits"
                  className="block w-full text-center bg-[#3f3d56] text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all">
                  Buy Credits ✦
                </a>
              </div>
            </div>
          )}

          {/* ── STAGE: free or ready — show dropzone ── */}
          {(stage === 'free' || stage === 'ready') && (
            <div
              {...getRootProps()}
              className={`relative rounded-2xl border-2 border-dashed transition-all cursor-pointer overflow-hidden
                ${isDragActive ? 'border-[#f59e0b] bg-[#f59e0b]/5' : 'border-[#c4c6cf] bg-white hover:border-[#3f3d56]/40 hover:bg-[#f3f4f5]'}`}
              style={{ minHeight: 320 }}
            >
              <input {...getInputProps()} />
              {preview ? (
                <div className="relative">
                  <img src={preview} alt="Palm preview" className="w-full object-cover rounded-xl" style={{ maxHeight: 400 }} />
                  <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-xl">
                    <div className="absolute inset-0 w-full h-1 bg-gradient-to-r from-transparent via-[#f59e0b]/50 to-transparent scanner-effect" />
                  </div>
                  <div className="absolute top-3 left-3 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-1.5">
                    <p className="text-white text-xs font-mono">SCAN: READY</p>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/40 backdrop-blur-sm rounded-lg px-3 py-1.5">
                    <p className="text-white text-xs">Click to change</p>
                  </div>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-80 gap-4 p-8">
                  <div className="text-6xl opacity-30">🖐️</div>
                  <div className="text-center">
                    <p className="text-[#3f3d56] font-medium">
                      {isDragActive ? 'Drop your palm image here' : 'Drag & drop your palm photo'}
                    </p>
                    <p className="text-sm text-[#44474e]/60 mt-1">or click to browse — JPG, PNG, WebP</p>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tips — always visible */}
          <div className="bg-[#f3f4f5] rounded-xl p-6 space-y-2">
            <p className="text-xs font-bold uppercase tracking-wider text-[#44474e]">📸 Tips for best results</p>
            {[
              'Use natural or bright indoor lighting',
              'Keep your palm flat and fingers together',
              'Ensure lines on the palm are clearly visible',
            ].map(tip => (
              <p key={tip} className="text-sm text-[#44474e] flex items-center gap-2">
                <span className="text-[#f59e0b]">✦</span> {tip}
              </p>
            ))}
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="text-red-600 text-sm text-center">{error}</p>
            </div>
          )}

          {/* CTA Button */}
          <button
            onClick={handleAnalyze}
            disabled={buttonDisabled}
            className="w-full py-4 bg-[#3f3d56] text-white font-bold rounded-xl hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-40 disabled:cursor-not-allowed text-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-3">
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                {loadingStep || 'Reading the cosmos...'}
              </span>
            ) : buttonLabel()}
          </button>

          {/* Footer hint */}
          {stage === 'free' && (
            <p className="text-center text-xs text-[#44474e]/50">
              Already have an account?{' '}
              <a href="/login" className="text-[#3f3d56] underline hover:text-[#f59e0b] transition-colors">Sign in</a>
              {' '}to save your readings
            </p>
          )}
          {stage === 'ready' && credits === 0 && (
            <p className="text-center text-xs text-red-500">Last credit — <a href="/credits" className="underline">get more</a></p>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
