import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="w-full py-12 border-t border-[#3f3d56]/5 bg-[#f8f9fa]">
      <div className="flex flex-col md:flex-row justify-between items-center px-6 md:px-16 max-w-[1200px] mx-auto gap-6">
        <div className="font-playfair text-xl font-bold text-[#3f3d56] flex items-center gap-2">
          <span className="text-[#f59e0b]">✦</span> AetherPalm AI
        </div>
        <div className="flex gap-8 text-sm text-[#44474e]/60">
          <Link href="#" className="hover:text-[#3f3d56] transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-[#3f3d56] transition-colors">Terms of Service</Link>
          <Link href="#" className="hover:text-[#3f3d56] transition-colors">Help Center</Link>
        </div>
        <p className="text-sm text-[#44474e]/50">© 2024 AetherPalm AI. All rights reserved.</p>
      </div>
    </footer>
  )
}
