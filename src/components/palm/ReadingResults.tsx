'use client'
import { PalmReading } from '@/types'
import { PALM_LINE_LABELS } from '@/lib/constants'
import { useState } from 'react'
import Link from 'next/link'

interface Props {
  reading: PalmReading | any
  isGuest?: boolean
}

export default function ReadingResults({ reading, isGuest = false }: Props) {
  const [paywallOpen, setPaywallOpen] = useState(false)

  const lines = [
    { key: 'life_line' as const, data: reading.life_line, ...PALM_LINE_LABELS.life_line },
    { key: 'heart_line' as const, data: reading.heart_line, ...PALM_LINE_LABELS.heart_line },
    { key: 'head_line' as const, data: reading.head_line, ...PALM_LINE_LABELS.head_line },
  ]

  return (
    <main className={`pt-32 pb-20 px-6 md:px-16 max-w-[1200px] mx-auto ${isGuest ? 'pb-32' : ''}`}>
      {/* Header */}
      <header className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3f3d56]/5 border border-[#3f3d56]/10 mb-4">
          <span className="text-[#f59e0b] text-xs">✦</span>
          <span className="text-xs font-medium text-[#3f3d56] uppercase tracking-widest">Analysis Complete</span>
        </div>
        <h1 className="font-playfair text-5xl md:text-6xl font-bold text-[#1a1c1e] mb-4">
          The Cosmos in Your Palm
        </h1>
        <p className="text-lg text-[#44474e] max-w-xl mx-auto">{reading.overall_summary}</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left: Palm Visual */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-4">
          <div className="relative rounded-2xl overflow-hidden bg-[#e8e9ea] border border-[#c4c6cf]/30 shadow-lg group">
            {reading.image_url ? (
              <img src={reading.image_url} alt="Your palm" className="w-full aspect-[4/5] object-cover mix-blend-multiply opacity-90 group-hover:scale-105 transition-transform duration-700" />
            ) : (
              <div className="w-full aspect-[4/5] flex flex-col items-center justify-center gap-4 opacity-30">
                <div className="text-8xl">🖐️</div>
                <p className="text-sm text-[#3f3d56]">Your Palm</p>
              </div>
            )}
            <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 400 500">
              <path d="M100,150 Q180,250 150,450" fill="none" stroke="#f59e0b" strokeWidth="2" opacity="0.4" filter="url(#glow)" />
              <path d="M120,180 Q250,220 320,180" fill="none" stroke="#6001d1" strokeWidth="2" opacity="0.4" filter="url(#glow)" />
              <path d="M110,210 Q220,320 300,420" fill="none" stroke="#3f3d56" strokeWidth="2" opacity="0.4" filter="url(#glow)" />
              <defs>
                <filter id="glow"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
              </defs>
            </svg>
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute inset-0 w-full h-1 bg-gradient-to-r from-transparent via-[#f59e0b]/30 to-transparent scanner-effect" />
            </div>
            <div className="absolute top-4 left-4 text-[#1a1c1e]/30 text-xs font-mono space-y-0.5">
              <div>SCAN: 0x9AF2</div>
              <div>VER: 4.2.0</div>
            </div>
          </div>

          {/* Vitality + Theme chips */}
          <div className="flex gap-3">
            <div className="flex-1 bg-white rounded-xl p-4 border border-[#e2e3e4]">
              <p className="text-[9px] uppercase font-bold text-[#44474e]/50 mb-1">Dominant Theme</p>
              <p className="font-semibold text-[#3f3d56] text-sm">{reading.dominant_theme}</p>
            </div>
            <div className="bg-white rounded-xl p-4 border border-[#e2e3e4] text-center min-w-[80px]">
              <p className="text-[9px] uppercase font-bold text-[#44474e]/50 mb-1">Vitality</p>
              <p className="font-playfair text-2xl font-bold text-[#f59e0b]">{reading.vitality_score}</p>
            </div>
          </div>

          {isGuest ? (
            <a href="/login" className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#f59e0b] text-white font-bold hover:brightness-110 active:scale-[0.98] transition-all">
              ✦ Save This Reading
            </a>
          ) : (
            <button className="w-full flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-[#3f3d56] text-white font-bold hover:opacity-90 active:scale-[0.98] transition-all">
              ★ Get Full PDF Report
            </button>
          )}
          <button
            onClick={() => { if (navigator.share) { navigator.share({ title: 'My AetherPalm Reading', url: window.location.href }) } else { navigator.clipboard.writeText(window.location.href) } }}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-xl border border-[#c4c6cf] text-[#44474e] text-sm hover:bg-[#f3f4f5] transition-all"
          >
            ↑ Share Findings
          </button>
        </div>

        {/* Right: Line Readings */}
        <div className="lg:col-span-7 space-y-6">
          {lines.map(line => (
            <section key={line.key} className="p-8 rounded-xl bg-white border border-[#e2e3e4] shadow-sm hover:border-[#f59e0b]/30 transition-all card-hover">
              <div className="flex items-center gap-2 mb-2" style={{ color: line.color }}>
                <span className="text-lg">{line.icon}</span>
                <span className="text-xs font-bold uppercase tracking-widest">{line.label}</span>
              </div>
              <h2 className="font-playfair text-2xl font-medium text-[#1a1c1e] mb-3">{line.data?.title}</h2>
              <p className="text-[#44474e] leading-relaxed mb-4">{line.data?.description}</p>
              <div className="flex flex-wrap gap-2">
                {line.data?.theme && (
                  <span className="px-3 py-1 bg-[#f3f4f5] text-[#44474e] rounded text-xs font-medium">#{line.data.theme}</span>
                )}
                {line.data?.tags?.map((tag: string) => (
                  <span key={tag} className="px-3 py-1 bg-[#f3f4f5] text-[#44474e] rounded text-xs font-medium">#{tag}</span>
                ))}
              </div>
            </section>
          ))}

          {/* Career */}
          <section className="p-8 rounded-xl bg-white border border-[#e2e3e4] shadow-sm hover:border-[#3f3d56]/30 transition-all card-hover">
            <div className="flex items-center gap-2 text-[#3f3d56] mb-2">
              <span>⚡</span>
              <span className="text-xs font-bold uppercase tracking-widest">Career & Wealth</span>
            </div>
            <h2 className="font-playfair text-2xl font-medium text-[#1a1c1e] mb-3">The Architect's Ascent</h2>
            <p className="text-[#44474e] leading-relaxed">{reading.career_insight}</p>
          </section>

          {/* Upgrade CTA */}
          <div className="p-8 rounded-xl bg-[#dae2fd] border border-[#3f3d56]/20 flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h3 className="font-playfair text-2xl font-medium text-[#3f3d56] mb-1">Deepen the Analysis</h3>
              <p className="text-[#3f3d56]/80 text-sm">Unlock hidden Mount of Mercury insights and your year-by-year predictive calendar.</p>
            </div>
            <button
              onClick={() => setPaywallOpen(true)}
              className="whitespace-nowrap px-8 py-4 bg-[#3f3d56] text-white rounded-xl font-bold hover:shadow-lg transition-all"
            >
              Upgrade Now
            </button>
          </div>
        </div>
      </div>

      {/* Paywall Modal */}
      {paywallOpen && (
        <div className="fixed inset-0 z-[100]">
          <div className="absolute inset-0 bg-[#f8f9fa]/95 backdrop-blur-md" onClick={() => setPaywallOpen(false)} />
          <div className="absolute inset-0 flex items-center justify-center p-6">
            <div className="bg-white max-w-lg w-full p-10 rounded-2xl relative shadow-2xl border border-[#e2e3e4]">
              <button onClick={() => setPaywallOpen(false)} className="absolute top-6 right-6 text-[#44474e]/40 hover:text-[#44474e] text-xl">✕</button>
              <div className="text-center space-y-6">
                <div className="text-5xl">🔓</div>
                <div>
                  <h2 className="font-playfair text-4xl font-semibold mb-2 text-[#1a1c1e]">Reveal the Hidden Seals</h2>
                  <p className="text-[#44474e]">Our Advanced AI is ready to decode your complete ancestral timeline.</p>
                </div>
                <div className="space-y-3">
                  <Link href="/credits" className="block w-full bg-[#3f3d56] text-white py-4 rounded-xl font-bold text-lg hover:opacity-90 transition-all text-center">
                    Unlock Full Reading for $19.99
                  </Link>
                  <p className="text-[10px] text-[#44474e]/50 uppercase tracking-widest">Secure • One-time purchase</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  )
}
