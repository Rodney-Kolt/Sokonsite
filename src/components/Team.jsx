import AnimatedSection from './AnimatedSection'

const team = [
  {
    initials: 'AK',
    name: 'Alex Kato',
    role: 'Co-Founder & CEO',
    bio: "Visionary leader driving Sokoni Smart's mission to transform local commerce in Uganda.",
    gradient: 'from-orange-500 to-red-500',
    emoji: '🚀',
  },
  {
    initials: 'SM',
    name: 'Sarah Mukasa',
    role: 'Co-Founder & CTO',
    bio: 'Full-stack engineer building the AI backbone and privacy architecture of Sokoni Smart.',
    gradient: 'from-blue-500 to-purple-500',
    emoji: '💻',
  },
  {
    initials: 'DO',
    name: 'David Okello',
    role: 'Co-Founder & Head of Design',
    bio: "UX designer crafting intuitive experiences for Uganda's diverse user base.",
    gradient: 'from-green-500 to-teal-500',
    emoji: '🎨',
  },
  {
    initials: 'GN',
    name: 'Grace Nakato',
    role: 'Co-Founder & Head of Growth',
    bio: 'Marketing strategist connecting Sokoni Smart with vendors and customers across Uganda.',
    gradient: 'from-pink-500 to-rose-500',
    emoji: '📈',
  },
]

export default function Team() {
  return (
    <section id="team" className="py-16 sm:py-20 lg:py-28 relative">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <div className="text-center mb-10 sm:mb-14">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs sm:text-sm font-medium mb-4">
              Our Team
            </div>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-slate-100">
              The Team Behind
              <span className="gradient-text"> Sokoni Smart.</span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mx-auto mt-3 sm:mt-4 px-2">
              A passionate group of young Ugandan innovators on a mission to transform local commerce.
            </p>
          </div>
        </AnimatedSection>

        {/* 2 cols on mobile, 4 on lg */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
          {team.map((member, i) => (
            <AnimatedSection key={member.name} delay={i * 100}>
              <div className="group bg-[#141920] border border-slate-800 rounded-2xl p-4 sm:p-5 lg:p-6 text-center hover:-translate-y-1 hover:border-slate-700 hover:shadow-xl hover:shadow-black/40 transition-all duration-300 h-full">
                {/* Avatar */}
                <div className="relative mx-auto mb-3 sm:mb-4 w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20">
                  <div className={`w-14 h-14 sm:w-16 sm:h-16 lg:w-20 lg:h-20 rounded-full bg-gradient-to-br ${member.gradient} flex items-center justify-center shadow-xl`}>
                    <span className="font-heading text-lg sm:text-xl lg:text-2xl font-bold text-white">{member.initials}</span>
                  </div>
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7 rounded-full bg-[#141920] border border-slate-700 flex items-center justify-center text-xs sm:text-sm">
                    {member.emoji}
                  </div>
                </div>

                <h3 className="font-heading text-sm sm:text-base font-bold text-slate-100 mb-0.5">{member.name}</h3>
                <p className={`text-[10px] sm:text-xs font-semibold bg-gradient-to-r ${member.gradient} bg-clip-text text-transparent mb-2 sm:mb-3 leading-tight`}>
                  {member.role}
                </p>
                <p className="text-slate-500 text-[10px] sm:text-xs leading-relaxed hidden sm:block">{member.bio}</p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  )
}
