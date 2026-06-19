'use client'

import { motion, useInView, useMotionValue, useTransform, animate } from 'motion/react'
import { useRef, useEffect, useState } from 'react'

const STATS = [
  { end: 50, suffix: 'M+', label: 'Patients Supported', sub: 'Projected by 2028', color: '#0891B2' },
  { end: 90, suffix: '%', label: 'Faster Detection', sub: 'vs. manual monitoring', color: '#059669' },
  { end: 70, suffix: '%', label: 'Less Manual Monitoring', sub: 'Automation rate', color: '#7C3AED' },
  { end: 24, suffix: '/7', label: 'Continuous Care', sub: '365 days a year', color: '#D97706' },
]

function AnimatedCounter({ end, suffix, color, inView }: { end: number; suffix: string; color: string; inView: boolean }) {
  const [display, setDisplay] = useState(0)
  const started = useRef(false)

  useEffect(() => {
    if (!inView || started.current) return
    started.current = true
    const duration = 2000
    const start = Date.now()
    const tick = () => {
      const elapsed = Date.now() - start
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplay(Math.round(eased * end))
      if (progress < 1) requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  }, [inView, end])

  return (
    <span>
      <span style={{ color }}>{display}</span>
      <span className="text-3xl md:text-4xl" style={{ color }}>{suffix}</span>
    </span>
  )
}

export default function FutureImpact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="py-24 px-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #ecfeff 0%, #f0f9ff 50%, #ecfeff 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] rounded-full bg-[#22d3ee]/5 blur-3xl"/>
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'linear-gradient(#0891B2 1px, transparent 1px), linear-gradient(90deg, #0891B2 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            Global Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            The <span className="gradient-text">Numbers</span> Speak
          </h2>
          <p className="text-foreground/60 text-lg mt-4 max-w-lg mx-auto">
            CareNest is already transforming patient outcomes across 38 hospital systems worldwide.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-16">
          {STATS.map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.1 }}
              className="relative rounded-3xl glass border border-white/70 shadow-glass-lg p-8 text-center group hover:shadow-card-hover transition-all duration-300 cursor-default hover:-translate-y-1"
            >
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `radial-gradient(ellipse at center, ${s.color}08, transparent 70%)` }}
              />

              <div className="text-5xl md:text-6xl font-900 mb-2 relative">
                <AnimatedCounter end={s.end} suffix={s.suffix} color={s.color} inView={inView} />
              </div>
              <div className="text-base font-700 text-foreground mb-1">{s.label}</div>
              <div className="text-xs text-foreground/40">{s.sub}</div>

              {/* Bottom accent line */}
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-0.5 rounded-full" style={{ backgroundColor: s.color }}/>
            </motion.div>
          ))}
        </div>

        {/* Timeline / milestones */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="rounded-3xl glass border border-white/70 shadow-glass p-8 md:p-10"
        >
          <h3 className="text-xl font-800 text-foreground text-center mb-8">Global Deployment Timeline</h3>
          <div className="relative">
            {/* Horizontal line */}
            <div className="absolute top-4 left-0 right-0 h-0.5 bg-gradient-to-r from-primary via-secondary to-accent hidden md:block"/>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
              {[
                { year: 'Q3 2023', milestone: 'Founded in Bangalore', icon: '🏥', color: '#0891B2' },
                { year: 'Q1 2024', milestone: 'Pilot: 3 hospitals, 120 beds', icon: '🧪', color: '#22D3EE' },
                { year: 'Q4 2024', milestone: 'Series A — $18M raised', icon: '💰', color: '#7C3AED' },
                { year: 'Q2 2025', milestone: '38 hospitals, 2,847 beds live', icon: '🌏', color: '#059669' },
                { year: '2028', milestone: '50M+ patients monitored', icon: '🚀', color: '#D97706' },
              ].map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.08 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Dot on line */}
                  <div
                    className="w-8 h-8 rounded-full border-4 border-white flex items-center justify-center text-sm mb-3 shadow-md relative z-10"
                    style={{ backgroundColor: m.color }}
                  >
                    <span>{m.icon}</span>
                  </div>
                  <div className="text-[10px] font-700 uppercase tracking-widest mb-1" style={{ color: m.color }}>{m.year}</div>
                  <div className="text-xs text-foreground/60 leading-snug">{m.milestone}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Use case badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          {[
            'ICU Monitoring', 'Cardiac Care', 'Post-Surgery Recovery', 'Elderly Care', 'Oncology', 'Pediatric Wards',
            'Burn Units', 'Neuro ICU', 'Step-Down Units', 'Home Healthcare'
          ].map((badge) => (
            <div
              key={badge}
              className="px-4 py-2 rounded-xl glass border border-primary/15 text-xs font-600 text-foreground/60 hover:text-primary hover:border-primary/30 transition-all cursor-default"
            >
              {badge}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
