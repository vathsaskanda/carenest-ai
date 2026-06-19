'use client'

import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'

export default function FinalCTA() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [userType, setUserType] = useState<'personal' | 'hospital' | null>(null)
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section
      id="contact"
      ref={ref}
      className="relative py-32 px-4 overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 30% 0%, #e0f7fa 0%, transparent 50%), radial-gradient(ellipse at 70% 0%, #cffafe 0%, transparent 40%), linear-gradient(180deg, #f0f9ff 0%, #ffffff 60%, #ecfeff 100%)',
      }}
    >
      {/* Cloud shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-20 left-[10%] w-[500px] h-[300px] rounded-full bg-white/70 blur-3xl"/>
        <div className="absolute -top-10 right-[5%] w-[400px] h-[250px] rounded-full bg-[#e0f7fa]/60 blur-3xl"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] rounded-full bg-[#22d3ee]/5 blur-3xl"/>
        {/* Light rays */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-[60%] bg-gradient-to-b from-primary/20 to-transparent"/>
        <div className="absolute top-0 left-[40%] w-px h-[40%] bg-gradient-to-b from-secondary/10 to-transparent rotate-12"/>
        <div className="absolute top-0 right-[40%] w-px h-[40%] bg-gradient-to-b from-secondary/10 to-transparent -rotate-12"/>
      </div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 shadow-glass mb-8"
        >
          <span className="relative flex w-2 h-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"/>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"/>
          </span>
          <span className="text-xs font-700 text-primary">Now accepting hospital partnerships for 2025</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-6xl lg:text-7xl font-900 text-foreground tracking-tight leading-[1.0] mb-6"
        >
          The Future of Patient{' '}
          <br className="hidden sm:block"/>
          <span className="gradient-text">Monitoring Starts Here</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-xl text-foreground/60 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Join 38 hospital systems already using CareNest AI to deliver safer, smarter, more compassionate patient care.
          No capital expenditure. Per-bed SaaS pricing. Live in 30 days.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <motion.button
  onClick={() => {
    setShowForm(true)
    setUserType(null)
    setSubmitted(false)
  }}         
            whileHover={{ scale: 1.03, boxShadow: '0 0 50px rgba(8,145,178,0.4)' }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-700 text-base shadow-glow-cyan transition-all cursor-pointer"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18M10 16h4M12 14v4"/>
            </svg>
            Request a Demo
          </motion.button>

          <motion.button
  onClick={() => {
    setShowForm(true)
    setUserType(null)
    setSubmitted(false)
  }}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl glass border border-primary/25 text-foreground font-700 text-base hover:bg-white/90 hover:border-primary/40 transition-all cursor-pointer shadow-glass"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/>
            </svg>
            Contact Hospital Team
          </motion.button>
        </motion.div>

        {/* Email capture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="max-w-md mx-auto"
        >
          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="your@hospital.org"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="flex-1 px-4 py-3 rounded-xl border border-border bg-white/80 text-sm text-foreground placeholder:text-foreground/35 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
              />
              <button
                type="submit"
                className="px-5 py-3 rounded-xl bg-primary text-white text-sm font-600 hover:bg-primary-dark transition-all cursor-pointer whitespace-nowrap shadow-glow-sm"
              >
                Get Early Access
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center justify-center gap-2 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-sm font-600"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="16" height="16">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              You're on the list! We'll be in touch soon.
            </motion.div>
          )}
          <p className="text-xs text-foreground/35 mt-3">No spam. HIPAA-compliant. Unsubscribe any time.</p>
        </motion.div>
        {showForm && (
  <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4">
    <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
      
      {!userType && (
        <>
          <h3 className="text-2xl font-bold mb-4">
            Who is this for?
          </h3>

          <div className="grid gap-3">
            <button
              onClick={() => setUserType('personal')}
              className="rounded-xl border p-4 hover:bg-slate-50"
            >
              Personal Use
            </button>

            <button
              onClick={() => setUserType('hospital')}
              className="rounded-xl border p-4 hover:bg-slate-50"
            >
              Hospital / Organization
            </button>
          </div>
        </>
      )}

      {userType === 'personal' && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
          className="space-y-3"
        >
          <h3 className="text-2xl font-bold mb-2">
            Personal Inquiry
          </h3>

          <input
            placeholder="Full Name"
            required
            className="w-full border rounded-xl p-3"
          />

          <input
            placeholder="Mobile Number"
            required
            className="w-full border rounded-xl p-3"
          />

          <textarea
            placeholder="Address"
            required
            className="w-full border rounded-xl p-3"
          />

          {!submitted ? (
            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-600 text-white p-3"
            >
              Submit
            </button>
          ) : (
            <div className="w-full rounded-xl bg-green-100 text-green-700 p-3 text-center font-semibold">
              Sent ✓
            </div>
          )}
        </form>
      )}

      {userType === 'hospital' && (
        <form
          onSubmit={(e) => {
            e.preventDefault()
            setSubmitted(true)
          }}
          className="space-y-3"
        >
          <h3 className="text-2xl font-bold mb-2">
            Hospital / Organization Inquiry
          </h3>

          <input
            placeholder="Hospital / Organization Name"
            required
            className="w-full border rounded-xl p-3"
          />

          <input
            placeholder="Contact Person Name"
            required
            className="w-full border rounded-xl p-3"
          />

          <textarea
            placeholder="Address"
            required
            className="w-full border rounded-xl p-3"
          />

          <input
            placeholder="Mobile Number"
            required
            className="w-full border rounded-xl p-3"
          />

          {!submitted ? (
            <button
              type="submit"
              className="w-full rounded-xl bg-cyan-600 text-white p-3"
            >
              Submit
            </button>
          ) : (
            <div className="w-full rounded-xl bg-green-100 text-green-700 p-3 text-center font-semibold">
              Sent ✓
            </div>
          )}
        </form>
      )}

      <button
        onClick={() => {
          setShowForm(false)
          setUserType(null)
          setSubmitted(false)
        }}
        className="mt-4 text-sm text-slate-500"
      >
        Close
      </button>
    </div>
  </div>
)}
        {/* Social proof row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="mt-14 pt-10 border-t border-foreground/8"
        >
          <p className="text-xs text-foreground/35 uppercase tracking-widest font-600 mb-6">Trusted by clinicians across</p>
          <div className="flex flex-wrap justify-center gap-6 text-foreground/25">
            {['Apollo Hospitals', 'AIIMS', 'Manipal Health', 'Fortis', 'Max Healthcare', 'NUINS Group'].map(name => (
              <span key={name} className="text-sm font-600 hover:text-foreground/40 transition-colors cursor-default">{name}</span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative mt-24 max-w-7xl mx-auto px-4">
        <div className="border-t border-foreground/8 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-glow-sm">
              <svg viewBox="0 0 24 24" fill="none" width="16" height="16">
                <path d="M8 12h2l1.5-3 2 6 1.5-4H17" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <span className="text-sm font-700 text-foreground">Care<span className="text-primary">Nest</span> AI</span>
              <span className="block text-[9px] text-foreground/40 tracking-widest uppercase">Smart Beds Platform</span>
            </div>
          </div>

          <p className="text-xs text-foreground/35 text-center">
            © 2025 CareNest AI Technologies Pvt. Ltd. · Bangalore, India · HIPAA · GDPR · CE · ISO 13485
          </p>

          <div className="flex items-center gap-4">
            {['Privacy', 'Security', 'Compliance', 'Contact'].map(link => (
              <span key={link} className="text-xs text-foreground/40 hover:text-primary transition-colors cursor-pointer">{link}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
