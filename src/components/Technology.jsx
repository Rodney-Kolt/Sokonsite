import AnimatedSection from './AnimatedSection'

const technologies = [
  {
    icon: '🧠',
    name: 'Gemini AI',
    description: 'Natural language understanding & multilingual responses in English, Luganda, and Swahili.',
    color: 'from-orange-500 to-amber-500',
    glow: 'shadow-orange-500/20',
  },
  {
    icon: '🗄️',
    name: 'Supabase',
    description: 'Secure, real-time database with authentication and row-level security for data protection.',
    color: 'from-green-500 to-emerald-500',
    glow: 'shadow-green-500/20',
  },
  {
    icon: '🎙️',
    name: 'Web Speech API',
    description: 'Voice input & output for hands-free interaction, making Sokoni accessible to all users.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/20',
  },
  {
    icon: '🛡️',
    name: 'Privacy Architecture',
    description: 'Zero personal contact exposure. All communication stays in-app — your data is yours.',
    color: 'from-purple-500 to-pink-500',
    glow: 'shadow-purple-500/20',
  },
]

export default function Technology() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs sm:text-sm font-medium mb-4">
              Technology
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-100 mb-3 sm:mb-4">
              AI Augmenting Innovation,
              <br className="hidden sm:block" />
              <span className="gradient-text"> Powering Local Commerce.</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto px-2">
              Built on a modern, scalable stack designed for reliability, speed, and security.
            </p>
          </div>
        </AnimatedSection>

        {/* Tech grid — 2 cols on mobile, 4 on lg */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
          {technologies.map((tech, i) => (
            <AnimatedSection key={tech.name} delay={i * 100}>
              <div className="group bg-[#141920] border border-slate-800 rounded-2xl p-4 sm:p-5 lg:p-6 text-center hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl hover:shadow-black/40 transition-all duration-300 h-full flex flex-col items-center">
                <div className={`w-11 h-11 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl sm:rounded-2xl bg-gradient-to-br ${tech.color} flex items-center justify-center text-xl sm:text-2xl shadow-lg ${tech.glow} mb-3 sm:mb-4`}>
                  {tech.icon}
                </div>
                <h3 className="font-heading text-sm sm:text-base font-bold text-slate-100 mb-1.5 sm:mb-2">{tech.name}</h3>
                <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">{tech.description}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* JA Company Program note */}
        <AnimatedSection delay={400}>
          <div className="mt-8 sm:mt-12">
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 px-5 sm:px-6 py-4 sm:py-5 rounded-2xl bg-[#141920] border border-slate-800 max-w-2xl mx-auto">
              <span className="text-2xl sm:text-3xl flex-shrink-0">🏆</span>
              <div>
                <p className="text-sm font-semibold text-slate-200 mb-0.5">JA Company Program</p>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  Sokoni Smart is a student-led innovation built under the JA Company Program — empowering young entrepreneurs to solve real local problems with technology.
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  )
}
