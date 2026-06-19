'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { href: '#problem', label: 'Why CareNest' },
    { href: '#how-it-works', label: 'How It Works' },
    { href: '#simulation', label: 'Live Demo' },
    { href: '#dashboard', label: 'Dashboard' },
  ]

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-4 left-4 right-4 z-50 max-w-7xl mx-auto"
    >
      <div
        className={`rounded-2xl px-5 py-3 flex items-center justify-between transition-all duration-500 ${
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border border-white/70 shadow-glass-lg'
            : 'bg-white/60 backdrop-blur-md border border-white/50 shadow-glass'
        }`}
      >
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow-sm">
            <svg viewBox="0 0 24 24" fill="none" className="w-4.5 h-4.5" width="18" height="18">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" fill="white" opacity="0.3"/>
              <path d="M8 12h2l1.5-3 2 6 1.5-4H17" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="5" cy="12" r="1.5" fill="white"/>
              <circle cx="19" cy="12" r="1.5" fill="white"/>
            </svg>
          </div>
          <div>
            <span className="text-[15px] font-700 text-foreground tracking-tight">
              Care<span className="text-primary">Nest</span>
            </span>
            <span className="block text-[9px] font-500 text-primary/70 tracking-widest uppercase -mt-0.5">
              AI Smart Beds
            </span>
          </div>
        </a>

        {/* Desktop nav links */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-2 rounded-xl text-sm font-500 text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all duration-200 cursor-pointer"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-600 shadow-glow-sm hover:shadow-glow-cyan transition-all duration-300 cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" fill="none" width="14" height="14">
              <path d="M8 2v3M16 2v3M3 8h18M5 4h14a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V6a2 2 0 012-2z" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            Request Demo
          </a>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-xl text-foreground/70 hover:bg-primary/5 transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            <svg viewBox="0 0 24 24" fill="none" width="20" height="20">
              {mobileOpen ? (
                <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="mt-2 rounded-2xl bg-white/90 backdrop-blur-xl border border-white/70 shadow-glass-lg p-4 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-500 text-foreground/70 hover:text-primary hover:bg-primary/5 transition-all cursor-pointer"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="mt-2 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-600 cursor-pointer"
          >
            Request Demo
          </a>
        </motion.div>
      )}
    </motion.header>
  )
}
