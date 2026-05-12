import { VendorPhone } from './PhoneMockup'
import AnimatedSection from './AnimatedSection'

const benefits = [
  {
    icon: '⚡',
    text: 'Create your free digital storefront in under 2 minutes.',
  },
  {
    icon: '🎯',
    text: 'Get discovered by customers actively searching for what you sell.',
  },
  {
    icon: '🔐',
    text: 'Receive orders and chat with customers safely, without exposing your personal number.',
  },
  {
    icon: '📊',
    text: 'Get AI-powered insights to help your business grow.',
  },
]

export default function ForVendors() {
  return (
    <section id="vendors" className="py-16 sm:py-20 lg:py-28 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 right-0 w-48 sm:w-96 h-48 sm:h-96 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs sm:text-sm font-medium mb-4">
              For Vendors
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-100">
              Grow your business with
              <span className="gradient-text"> Sokoni Smart.</span>
            </h2>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Phone mockup — shows below text on mobile, left on desktop */}
          <AnimatedSection delay={100} className="flex justify-center order-2 lg:order-1">
            <VendorPhone />
          </AnimatedSection>

          {/* Benefits list */}
          <div className="order-1 lg:order-2">
            <div className="space-y-4 sm:space-y-5 mb-7 sm:mb-8">
              {benefits.map((benefit, i) => (
                <AnimatedSection key={i} delay={i * 100 + 150}>
                  <div className="flex items-start gap-3 sm:gap-4 group">
                    <div className="flex-shrink-0 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/20 flex items-center justify-center text-base sm:text-lg group-hover:from-orange-500/30 group-hover:to-red-500/30 transition-all duration-300">
                      {benefit.icon}
                    </div>
                    <p className="text-slate-300 leading-relaxed text-sm sm:text-base pt-1.5">{benefit.text}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>

            <AnimatedSection delay={600}>
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4">
                <a
                  href="https://sokosmart-two.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 text-sm sm:text-base font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-xl hover:from-orange-600 hover:to-red-600 shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 transition-all duration-300 active:scale-[0.98] w-full sm:w-auto"
                >
                  <span>🏪</span>
                  Register Your Business
                </a>
                <div className="flex items-center justify-center sm:justify-start gap-3 text-slate-500 text-xs sm:text-sm">
                  <span className="flex items-center gap-1"><span className="text-green-400">✓</span> Free to join</span>
                  <span className="flex items-center gap-1"><span className="text-green-400">✓</span> No hidden fees</span>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  )
}
