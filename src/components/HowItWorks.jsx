import AnimatedSection from './AnimatedSection'

const steps = [
  {
    number: '01',
    icon: '💬',
    title: 'Ask',
    description: "Simply tell Sokoni what you need, like 'a plumber near Nakawa' — in English, Luganda, or Swahili.",
    color: 'from-orange-500 to-amber-500',
    glow: 'shadow-orange-500/20',
  },
  {
    number: '02',
    icon: '🔍',
    title: 'Discover',
    description: 'Sokoni instantly finds the best-rated, nearest vendors. No scrolling, no noise — just the right results.',
    color: 'from-blue-500 to-cyan-500',
    glow: 'shadow-blue-500/20',
  },
  {
    number: '03',
    icon: '🛡️',
    title: 'Connect',
    description: 'Chat and book directly in the app. Your privacy is 100% protected — your number is never shared.',
    color: 'from-green-500 to-emerald-500',
    glow: 'shadow-green-500/20',
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28 relative">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-orange-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-sm font-medium mb-4">
              The Solution
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-100 mb-4">
              Meet Sokoni — your personal
              <br className="hidden sm:block" />
              <span className="gradient-text"> market assistant.</span>
            </h2>
            <p className="text-slate-400 text-lg max-w-2xl mx-auto">
              Three simple steps to connect you with the best local vendors in your neighbourhood.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-px bg-gradient-to-r from-orange-500/30 via-blue-500/30 to-green-500/30" />

          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 150}>
              <div className="relative group text-center">
                {/* Step number badge */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                  <span className="text-xs font-bold text-slate-500 bg-[#0A0E14] px-2">{step.number}</span>
                </div>

                <div className="bg-[#141920] border border-slate-800 rounded-2xl p-8 hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl transition-all duration-300 group-hover:shadow-black/50">
                  {/* Icon */}
                  <div className={`w-16 h-16 mx-auto mb-6 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-3xl shadow-xl ${step.glow}`}>
                    {step.icon}
                  </div>

                  <h3 className="font-heading text-2xl font-bold text-slate-100 mb-3">{step.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{step.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
