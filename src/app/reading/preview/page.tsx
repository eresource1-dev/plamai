'use client'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ReadingResults from '@/components/palm/ReadingResults'

export default function PreviewReadingPage() {
  const [reading, setReading] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const raw = sessionStorage.getItem('guest_reading')
    if (!raw) {
      router.replace('/upload')
      return
    }
    try {
      const parsed = JSON.parse(raw)
      // Shape it to match PalmReading type (guest has no id/user_id/image_url)
      setReading({
        id: 'preview',
        user_id: 'guest',
        image_url: null,
        created_at: new Date().toISOString(),
        ...parsed,
      })
    } catch {
      router.replace('/upload')
    } finally {
      setLoading(false)
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 border-3 border-[#3f3d56]/20 border-t-[#3f3d56] rounded-full animate-spin mx-auto" />
          <p className="text-[#44474e] font-playfair text-xl">Unveiling your destiny...</p>
        </div>
      </div>
    )
  }

  if (!reading) return null

  return (
    <>
      <Navbar />
      {/* Guest banner */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#3f3d56] text-white py-3 px-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-2xl">
        <p className="text-sm text-white/80">
          ✦ <span className="font-semibold text-white">Save your reading forever</span> — create a free account
        </p>
        <div className="flex gap-3 shrink-0">
          <a href="/login" className="bg-[#f59e0b] text-white px-5 py-1.5 rounded-full text-sm font-bold hover:brightness-110 transition-all">
            Create Account
          </a>
          <a href="/login" className="border border-white/30 text-white px-5 py-1.5 rounded-full text-sm hover:bg-white/10 transition-all">
            Sign In
          </a>
        </div>
      </div>
      <div className="pb-20">
        <ReadingResults reading={reading} isGuest={true} />
      </div>
      <Footer />
    </>
  )
}
