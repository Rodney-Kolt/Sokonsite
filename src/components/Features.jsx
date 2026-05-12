import AnimatedSection from './AnimatedSection'

const features = [
  {
    icon: '🤖',
    title: 'Conversational AI',
    description:
      'Forget complicated menus. Just talk to Sokoni in English, Luganda, or Swahili, and get instant, accurate results.',
    color: 'from-orange-500 to-red-500',
    glow: 'shadow-orange-500/20',
    tag: 'Powered by Gemini',
  },
  {
    icon: '📍',
    title: 'Hyperlocal Discovery',
    description:
      'We use GPS to show you vendors within your neighbourhood. No more irrelevant results from across the city.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/20',
    tag: 'GPS-Powered',
  },
  {
    icon: '🔒',
    title: 'Privacy by Design',
    description:
      'All communication happens inside the app. Your personal phone number or email is never shared with anyone.',
    color: 'from-green-500 to-emerald-500',
    glow: 'shadow-green-500/20',
    tag: 'Zero Exposure',
  },
  {
    icon: '🎤',
    title: 'Voice-First & Offline-Ready',
    description:
      'Built for Uganda. Voice input, low data usage, and support for local dialects make Sokoni accessible to everyone.',
    color: 'from-purple-500 to-pink-500',
    glow: 'shadow-purple-500/20',
    tag: 'Built for Uganda',
  },
]

export default function Features() {
  return (
    <section id="features" className="py-16 sm:py-20 lg:py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs sm:text-sm font-medium mb-4">
              Key Features
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-100 mb-3 sm:mb-4">
              Privacy-first, AI-powered,
              <br className="hidden sm:block" />
              <span className="gradient-text"> built for your community.</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto px-2">
              Every feature is designed with the Ugandan market in mind — accessible, fast, and secure.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6">
          {features.map((feature, i) => (
            <AnimatedSection key={feature.title} delay={i * 100}>
              <div className="group relative bg-[#141920] border border-slate-800 rounded-2xl p-5 sm:p-6 lg:p-8 hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl hover:shadow-black/40 transition-all duration-300 h-full">
                {/* Top accent line on hover */}
                <div className={`absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

                <div className="flex items-start gap-4 sm:gap-5">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center text-xl sm:text-2xl shadow-lg ${feature.glow}`}>
                    {feature.icon}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start sm:items-center gap-2 mb-1.5 sm:mb-2 flex-wrap">
                      <h3 className="font-heading text-base sm:text-lg font-bold text-slate-100">{feature.title}</h3>
                      <span className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full bg-gradient-to-r ${feature.color} text-white opacity-80 whitespace-nowrap`}>
                        {feature.tag}
                      </span>
                    </div>
                    <p className="text-slate-400 leading-relaxed text-sm">{feature.description}</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
