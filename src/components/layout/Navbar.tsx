'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { useEffect, useState } from 'react'

export default function Navbar() {
  const pathname = usePathname()
  const [user, setUser] = useState<any>(null)
  const supabase = createClient()

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user))
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      setUser(session?.user ?? null)
    })
    return () => subscription.unsubscribe()
  }, [])

  const handleSignOut = async () => {
    await supabase.auth.signOut()
    window.location.href = '/'
  }

  const navLinks = [
    { label: 'Palmistry', href: '/' },
    { label: 'Astrology', href: '#' },
    { label: 'Journal', href: '#' },
  ]

  return (
    <nav className="fixed top-0 w-full z-50 bg-[#f8f9fa]/80 backdrop-blur-md border-b border-[#3f3d56]/10">
      <div className="flex justify-between items-center h-20 px-6 md:px-16 max-w-[1200px] mx-auto">
        <Link href="/" className="font-playfair text-2xl font-bold text-[#3f3d56] flex items-center gap-2">
          <span className="text-[#f59e0b]">✦</span> AetherPalm
        </Link>

        <div className="hidden md:flex gap-8 items-center">
          {navLinks.map(link => (
            <Link
              key={link.label}
              href={link.href}
              className={`text-sm uppercase tracking-widest font-medium transition-colors duration-300 ${
                pathname === link.href
                  ? 'text-[#3f3d56] border-b-2 border-[#f59e0b] pb-0.5'
                  : 'text-[#44474e]/70 hover:text-[#3f3d56]'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex gap-4 items-center">
          {user ? (
            <>
              <Link href="/upload" className="bg-[#f59e0b] text-white px-6 py-2 rounded-full text-sm font-bold hover:brightness-105 transition-all">
                Get Prediction
              </Link>
              <button onClick={handleSignOut} className="text-sm text-[#44474e]/70 hover:text-[#3f3d56] transition-colors">
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-sm text-[#44474e]/70 hover:text-[#3f3d56] transition-colors hidden sm:block">
                Login
              </Link>
              <Link href="/login" className="bg-[#f59e0b] text-white px-6 py-2 rounded-full text-sm font-bold hover:brightness-105 transition-all">
                Get Prediction
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}
