import { HeroPhone } from './PhoneMockup'
import AnimatedSection from './AnimatedSection'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-red-500/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/3 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#F97316 1px, transparent 1px), linear-gradient(90deg, #F97316 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Text content */}
          <div className="text-center lg:text-left">
            <AnimatedSection delay={0}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
                AI-Powered · Hyperlocal · Privacy-First
              </div>
            </AnimatedSection>

            <AnimatedSection delay={100}>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-100 leading-tight mb-6">
                Your{' '}
                <span className="gradient-text">AI-Powered,</span>
                <br />
                Hyperlocal
                <br />
                Marketplace.
              </h1>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <p className="text-lg text-slate-400 leading-relaxed mb-8 max-w-xl mx-auto lg:mx-0">
                Find trusted plumbers, tailors, food vendors, and more near you — in{' '}
                <span className="text-slate-300 font-medium">English, Luganda, or Swahili.</span>{' '}
                Your privacy is{' '}
                <span className="text-orange-400 font-medium">100% protected.</span>
              </p>
            </AnimatedSection>

            <AnimatedSection delay={300}>
              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <a
                  href="https://sokosmart-two.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-xl hover:from-orange-600 hover:to-red-600 shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 active:scale-[0.98]"
                >
                  <span>🚀</span>
                  Try Sokoni Smart Now
                </a>
                <a
                  href="#how-it-works"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-semibold text-slate-300 border border-slate-600 rounded-xl hover:border-slate-400 hover:text-slate-100 hover:bg-slate-800/50 transition-all duration-300 active:scale-[0.98]"
                >
                  <span>▶</span>
                  See How It Works
                </a>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={400}>
              <div className="mt-10 flex items-center gap-6 justify-center lg:justify-start">
                <div className="flex -space-x-2">
                  {['🧑🏿', '👩🏾', '👨🏽', '👩🏿'].map((emoji, i) => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-slate-700 to-slate-600 border-2 border-[#0A0E14] flex items-center justify-center text-sm">
                      {emoji}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1 text-orange-400 text-sm font-semibold">
                    ⭐⭐⭐⭐⭐
                  </div>
                  <p className="text-xs text-slate-500">Trusted by vendors across Uganda</p>
                </div>
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Phone mockup */}
          <AnimatedSection delay={200} className="flex justify-center lg:justify-end">
            <HeroPhone />
          </AnimatedSection>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-600 animate-bounce">
        <span className="text-xs">Scroll</span>
        <span>↓</span>
      </div>
    </section>
  )
}
