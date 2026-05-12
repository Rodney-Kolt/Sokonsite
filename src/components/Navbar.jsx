import { useState, useEffect } from 'react'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setMenuOpen(false)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Features', href: '#features' },
    { label: 'For Vendors', href: '#vendors' },
    { label: 'Team', href: '#team' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#0A0E14]/95 shadow-lg shadow-black/20' : 'bg-[#0A0E14]/80'
      } backdrop-blur-xl border-b border-slate-800/50`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 sm:h-16">

          {/* Logo */}
          <a href="#" className="flex items-center gap-2 sm:gap-2.5 group flex-shrink-0">
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center text-base sm:text-lg shadow-lg shadow-orange-500/30 group-hover:shadow-orange-500/50 transition-all duration-300">
              🛍️
            </div>
            <span className="font-heading font-bold text-base sm:text-lg text-slate-100 tracking-tight">
              Sokoni <span className="gradient-text">Smart</span>
            </span>
          </a>

          {/* Desktop nav links */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-400 hover:text-slate-100 transition-all duration-300 font-medium whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop CTA buttons */}
          <div className="hidden md:flex items-center gap-2 sm:gap-3">
            <a
              href="#vendors"
              className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-slate-300 border border-slate-600 rounded-xl hover:border-slate-400 hover:text-slate-100 transition-all duration-300 active:scale-[0.98] whitespace-nowrap"
            >
              For Vendors
            </a>
            <a
              href="https://sokosmart-two.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-xl hover:from-orange-600 hover:to-red-600 shadow-lg shadow-orange-500/25 hover:shadow-orange-500/40 transition-all duration-300 active:scale-[0.98] whitespace-nowrap"
            >
              Open the App
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-all duration-300 flex-shrink-0"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <div className="w-5 h-4 flex flex-col justify-between">
              <span
                className={`block h-0.5 bg-current rounded transition-all duration-300 origin-center ${
                  menuOpen ? 'rotate-45 translate-y-[7px]' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current rounded transition-all duration-300 ${
                  menuOpen ? 'opacity-0 scale-x-0' : ''
                }`}
              />
              <span
                className={`block h-0.5 bg-current rounded transition-all duration-300 origin-center ${
                  menuOpen ? '-rotate-45 -translate-y-[9px]' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu dropdown */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 pb-5 pt-2 space-y-1 border-t border-slate-800/50 bg-[#0A0E14]/98">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="block px-3 py-3 text-sm text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 rounded-lg transition-all duration-300"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 flex flex-col gap-2.5">
            <a
              href="#vendors"
              onClick={() => setMenuOpen(false)}
              className="px-4 py-3 text-sm font-semibold text-center text-slate-300 border border-slate-600 rounded-xl hover:border-slate-400 transition-all duration-300 active:scale-[0.98]"
            >
              For Vendors
            </a>
            <a
              href="https://sokosmart-two.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 text-sm font-semibold text-center text-white bg-gradient-to-r from-orange-500 to-red-500 rounded-xl shadow-lg shadow-orange-500/25 transition-all duration-300 active:scale-[0.98]"
            >
              Open the App
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}
