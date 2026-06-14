import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Link from 'next/link'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main className="relative overflow-x-hidden">

        {/* HERO */}
        <section className="relative min-h-screen flex items-center pt-20">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-r from-[#f8f9fa] via-[#f8f9fa]/70 to-transparent z-10" />
            <div
              className="w-full h-full opacity-20"
              style={{
                background: 'radial-gradient(ellipse at 70% 50%, #f59e0b22 0%, transparent 60%), radial-gradient(ellipse at 30% 80%, #3f3d5622 0%, transparent 60%)'
              }}
            />
          </div>
          <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-16">
            <div className="max-w-2xl space-y-6 animate-fadeInUp">
              <div className="inline-flex items-center gap-2 bg-[#f0f1f2] px-4 py-1.5 rounded-full text-[#3f3d56] text-xs font-medium uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b] pulse-glow" />
                Celestial Scanning Active
              </div>
              <h1 className="font-playfair text-5xl md:text-7xl font-bold text-[#1a1c1e] leading-tight">
                The Universe Is Written In{' '}
                <span className="text-[#f59e0b] italic">Your Palm.</span>
              </h1>
              <p className="text-lg text-[#44474e] leading-relaxed max-w-lg">
                Unlock clarity and purpose. Our AI merges ancient palmistry wisdom with modern precision to reveal your celestial path.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 items-start pt-4">
                <Link href="/upload" className="bg-[#3f3d56] text-white px-10 py-4 rounded-full font-semibold hover:bg-[#3f3d56]/90 active:scale-95 transition-all shadow-lg shadow-[#3f3d56]/10">
                  Upload Your Palm
                </Link>
                <p className="text-sm text-[#44474e]/70 italic self-center">First reading is free</p>
              </div>
            </div>
          </div>
        </section>

        {/* GUIDED DISCOVERY */}
        <section className="py-32 bg-white">
          <div className="max-w-[1200px] mx-auto px-6 md:px-16">
            <div className="mb-20 text-center">
              <h2 className="font-playfair text-4xl font-semibold text-[#3f3d56] mb-4">Guided Discovery</h2>
              <div className="w-16 h-1 bg-[#f59e0b] mx-auto" />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              {[
                { icon: '♥', title: 'Heart Line', desc: 'Clarity on your emotional resonance and romantic depth. Understand your capacity for love and connection.' },
                { icon: '◉', title: 'Life Line', desc: 'Analysis of your vitality and your journey\'s shifts. Decode the chapters written in your most prominent line.' },
                { icon: '◈', title: 'Head Line', desc: 'Insights into your focus and creative drive. Uncover your analytical strengths and thought patterns.' },
              ].map(card => (
                <div key={card.title} className="card-hover p-12 rounded-xl border border-[#e2e3e4] text-center space-y-6 cursor-pointer">
                  <div className="text-[#f59e0b] text-4xl">{card.icon}</div>
                  <h3 className="font-playfair text-2xl font-medium text-[#3f3d56]">{card.title}</h3>
                  <p className="text-[#44474e] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-32 bg-[#f3f4f5]">
          <div className="max-w-[1200px] mx-auto px-6 md:px-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <h2 className="font-playfair text-4xl font-semibold text-[#3f3d56]">How It Works</h2>
                <div className="space-y-12">
                  {[
                    { n: '01', title: 'Capture', desc: 'Photograph your dominant palm in soft, natural lighting. Our AI adapts to any quality.' },
                    { n: '02', title: 'Align', desc: 'Your unique palm patterns are mapped against our celestial knowledge archives.' },
                    { n: '03', title: 'Reveal', desc: 'Receive a full dossier of cosmic insights: Life, Heart, and Head line readings.' },
                  ].map(step => (
                    <div key={step.n} className="flex gap-8 items-start">
                      <span className="font-playfair text-3xl text-[#f59e0b] opacity-50 shrink-0">{step.n}</span>
                      <div>
                        <h4 className="text-lg font-semibold text-[#3f3d56] mb-1">{step.title}</h4>
                        <p className="text-[#44474e]">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex justify-center">
                <div className="relative bg-white p-16 rounded-full border border-[#e2e3e4] shadow-2xl shadow-[#3f3d56]/5">
                  <div className="text-8xl text-center">🌙</div>
                  <div className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-[#f59e0b]/20 pulse-glow" />
                  <div className="absolute -bottom-2 -left-6 w-5 h-5 rounded-full bg-[#3f3d56]/10 pulse-glow" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SOCIAL PROOF STATS */}
        <section className="py-24 bg-[#3f3d56] text-white">
          <div className="max-w-[1200px] mx-auto px-6 md:px-16">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { n: '150K+', label: 'Seekers Enlightened' },
                { n: '99%', label: 'Reading Accuracy' },
                { n: '3', label: 'Line Insights' },
                { n: '∞', label: 'Cosmic Depth' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="font-playfair text-4xl font-bold text-[#f59e0b]">{stat.n}</div>
                  <div className="text-sm text-white/60 mt-2 uppercase tracking-wide">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32">
          <div className="max-w-3xl mx-auto px-6 text-center space-y-8">
            <h2 className="font-playfair text-4xl font-semibold text-[#3f3d56]">The stars are aligned for you.</h2>
            <p className="text-lg text-[#44474e]">Join 150,000 seekers who have uncovered their celestial path.</p>
            <Link href="/upload" className="inline-block bg-[#f59e0b] text-white px-12 py-5 rounded-full font-playfair text-xl font-semibold hover:scale-105 hover:shadow-xl active:scale-95 transition-all">
              Start Free Reading
            </Link>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
