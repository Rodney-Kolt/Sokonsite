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
    <section id="how-it-works" className="py-16 sm:py-20 lg:py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] sm:w-[600px] lg:w-[800px] h-[200px] sm:h-[300px] lg:h-[400px] bg-orange-500/3 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-10 sm:mb-14 lg:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs sm:text-sm font-medium mb-4">
              The Solution
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-100 mb-3 sm:mb-4">
              Meet Sokoni — your personal
              <br className="hidden sm:block" />
              <span className="gradient-text"> market assistant.</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto px-2">
              Three simple steps to connect you with the best local vendors in your neighbourhood.
            </p>
          </div>
        </AnimatedSection>

        {/* Steps — stack on mobile, 3-col on md+ */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-8">
          {steps.map((step, i) => (
            <AnimatedSection key={step.number} delay={i * 150}>
              <div className="relative group">
                {/* Step number */}
                <div className="flex sm:justify-center mb-3 sm:mb-0">
                  <span className="sm:hidden text-xs font-bold text-slate-500 bg-[#0A0E14] pr-2">
                    Step {step.number}
                  </span>
                </div>

                {/* Mobile: horizontal layout */}
                <div className="flex sm:block items-start gap-4 sm:gap-0 bg-[#141920] border border-slate-800 rounded-2xl p-5 sm:p-6 lg:p-8 hover:-translate-y-1 sm:hover:-translate-y-2 hover:border-slate-700 hover:shadow-2xl transition-all duration-300 group-hover:shadow-black/50 sm:text-center">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 sm:mx-auto sm:mb-5 rounded-xl sm:rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center text-xl sm:text-2xl lg:text-3xl shadow-xl ${step.glow}`}>
                    {step.icon}
                  </div>

                  <div className="flex-1 sm:flex-none">
                    {/* Step number badge — desktop only */}
                    <div className="hidden sm:block absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                      <span className="text-xs font-bold text-slate-500 bg-[#0A0E14] px-2">{step.number}</span>
                    </div>
                    <h3 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-slate-100 mb-1.5 sm:mb-3">{step.title}</h3>
                    <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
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
