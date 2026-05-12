import AnimatedSection from './AnimatedSection'

const consumerPains = [
  { icon: '📞', text: 'Endless calls to find a reliable vendor' },
  { icon: '🤷', text: 'No way to verify trust or quality' },
  { icon: '💸', text: 'Exhausting price haggling every time' },
  { icon: '🗺️', text: 'No idea who is nearby and available' },
]

const vendorPains = [
  { icon: '👻', text: 'Hard to get discovered beyond word-of-mouth' },
  { icon: '🔓', text: 'Forced to expose personal phone numbers' },
  { icon: '📉', text: 'No data or insights on your customers' },
  { icon: '💬', text: 'Scattered across WhatsApp groups with no order' },
]

function PainCard({ icon, title, pains, delay }) {
  return (
    <AnimatedSection delay={delay}>
      <div className="group relative bg-[#141920] border border-slate-800 rounded-2xl p-5 sm:p-6 lg:p-8 hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl hover:shadow-black/40 transition-all duration-300 h-full">
        <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
        <div className="text-2xl sm:text-3xl mb-3 sm:mb-4">{icon}</div>
        <h3 className="font-heading text-lg sm:text-xl font-bold text-slate-100 mb-3 sm:mb-4">{title}</h3>
        <ul className="space-y-2.5 sm:space-y-3">
          {pains.map((pain, i) => (
            <li key={i} className="flex items-start gap-2.5 sm:gap-3">
              <span className="text-sm sm:text-base mt-0.5 flex-shrink-0">{pain.icon}</span>
              <span className="text-slate-400 text-sm leading-relaxed">{pain.text}</span>
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  )
}

export default function Problem() {
  return (
    <section className="py-16 sm:py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs sm:text-sm font-medium mb-4">
              The Problem
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-100">
              Local commerce shouldn't
              <br className="hidden sm:block" />
              <span className="gradient-text"> be this hard.</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
          <PainCard icon="🛒" title="For Consumers" pains={consumerPains} delay={100} />
          <PainCard icon="🏪" title="For Vendors" pains={vendorPains} delay={200} />
        </div>
      </div>
    </section>
  )
}
