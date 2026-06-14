'use client'
import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { CREDIT_PACKAGES } from '@/lib/constants'
import Link from 'next/link'

function CreditsContent() {
  const searchParams = useSearchParams()
  const reason = searchParams.get('reason') // 'no_credits'

  return (
    <>
      <Navbar />
      <main className="pt-32 pb-20 px-6 md:px-16 max-w-[1200px] mx-auto">

        {/* Context banner */}
        {reason === 'no_credits' && (
          <div className="max-w-2xl mx-auto mb-8 p-5 rounded-xl bg-[#f59e0b]/10 border border-[#f59e0b]/30 text-center">
            <p className="text-[#3f3d56] font-semibold">⚡ You're out of credits</p>
            <p className="text-[#44474e] text-sm mt-1">
              Purchase a pack below to continue your celestial journey
            </p>
          </div>
        )}

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#3f3d56]/5 border border-[#3f3d56]/10 mb-4">
            <span className="text-[#f59e0b]">✦</span>
            <span className="text-xs font-medium text-[#3f3d56] uppercase tracking-widest">Credits</span>
          </div>
          <h1 className="font-playfair text-5xl font-bold text-[#1a1c1e] mb-4">Celestial Credits</h1>
          <p className="text-lg text-[#44474e]">
            Choose your gateway to deeper cosmic insights.
          </p>
        </div>

        <div className="max-w-2xl mx-auto space-y-5">
          {CREDIT_PACKAGES.map(pkg => (
            <div
              key={pkg.id}
              className={`relative p-10 rounded-2xl flex flex-col md:flex-row justify-between items-center gap-6 transition-all card-hover
                ${pkg.featured
                  ? 'bg-[#3f3d56] text-white border-2 border-[#3f3d56] shadow-2xl'
                  : 'bg-white text-[#1a1c1e] border border-[#e2e3e4] hover:border-[#3f3d56]/40'
                }`}
            >
              {pkg.featured && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#f59e0b] text-white text-xs font-bold px-5 py-1 rounded-full uppercase tracking-wider">
                  Most Popular
                </div>
              )}
              <div>
                <h3 className={`font-playfair text-3xl font-semibold ${pkg.featured ? 'text-white' : 'text-[#3f3d56]'}`}>
                  {pkg.name}
                </h3>
                <p className={`mt-1 ${pkg.featured ? 'text-white/70' : 'text-[#44474e]'}`}>
                  {pkg.readings === 'unlimited'
                    ? 'Unlimited readings for 30 days'
                    : `${pkg.readings} palm reading${Number(pkg.readings) > 1 ? 's' : ''}`}
                </p>
              </div>
              <div className="flex items-center gap-5">
                <div className="text-right">
                  <div className={`font-playfair text-4xl font-bold ${pkg.featured ? 'text-white' : 'text-[#3f3d56]'}`}>
                    ${pkg.price}
                  </div>
                  <span className={`text-[10px] px-3 py-0.5 rounded-full uppercase tracking-wider ${
                    pkg.featured ? 'bg-white/20 text-white' : 'bg-[#f0f1f2] text-[#44474e]'
                  }`}>
                    {pkg.badge}
                  </span>
                </div>
                <button className={`px-6 py-3 rounded-xl font-bold text-sm transition-all whitespace-nowrap ${
                  pkg.featured
                    ? 'bg-[#f59e0b] text-white hover:brightness-110'
                    : 'bg-[#3f3d56] text-white hover:opacity-90'
                }`}>
                  Choose Plan
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="flex items-center justify-center gap-10 mt-14 opacity-30">
          <span className="text-2xl">🔒</span>
          <span className="text-2xl">✅</span>
          <span className="text-2xl">💳</span>
        </div>
        <p className="text-center text-xs text-[#44474e]/40 mt-3 uppercase tracking-wider">
          Secure • Encrypted • Instant Access
        </p>

        <div className="text-center mt-10">
          <Link href="/upload" className="text-sm text-[#44474e] hover:text-[#3f3d56] underline transition-colors">
            ← Back to Palm Reading
          </Link>
        </div>
      </main>
      <Footer />
    </>
  )
}

export default function CreditsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">
      <div className="w-10 h-10 border-2 border-[#3f3d56]/20 border-t-[#3f3d56] rounded-full animate-spin" />
    </div>}>
      <CreditsContent />
    </Suspense>
  )
}
