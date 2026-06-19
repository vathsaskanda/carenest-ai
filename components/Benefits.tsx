'use client'

import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'

const BENEFITS = [
  {
    title: 'No Wearables, No Wires',
    desc: 'Patients are completely free of ECG patches, pulse oximeter clips, and sensor leads. Hidden mattress technology captures everything passively.',
    color: '#0891B2',
    grad: 'from-[#ecfeff] to-white',
    border: 'border-cyan-100',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
        <circle cx="20" cy="20" r="16" fill="#0891B2" fillOpacity="0.1"/>
        <path d="M12 20h4l2-6 4 12 2-8 2 4h2" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="8" cy="14" r="2" fill="#059669"/>
        <path d="M10 14l2 2" stroke="#059669" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="28" y1="8" x2="32" y2="4" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>
        <line x1="28" y1="4" x2="32" y2="8" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    metric: '0 wires',
  },
  {
    title: 'Early Deterioration Detection',
    desc: 'Catch cardiac, respiratory, or neurological changes up to 4 hours before conventional monitoring triggers — preventing emergencies before they happen.',
    color: '#059669',
    grad: 'from-[#f0fdf4] to-white',
    border: 'border-emerald-100',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
        <circle cx="20" cy="20" r="16" fill="#059669" fillOpacity="0.1"/>
        <circle cx="20" cy="20" r="8" stroke="#059669" strokeWidth="1.5" strokeDasharray="2 2"/>
        <circle cx="20" cy="20" r="3" fill="#059669"/>
        <path d="M20 4v4M20 32v4M4 20h4M32 20h4" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
        <path d="M14 14l-4-4M26 26l4 4M26 14l4-4M14 26l-4 4" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" opacity="0.3"/>
      </svg>
    ),
    metric: '4hr early',
  },
  {
    title: 'Lower Hospital Costs',
    desc: 'Reduce adverse events, shorten ICU stays, and cut manual monitoring labor costs by up to 60%. Average ROI of 8× within 18 months of deployment.',
    color: '#D97706',
    grad: 'from-[#fffbeb] to-white',
    border: 'border-amber-100',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
        <circle cx="20" cy="20" r="16" fill="#D97706" fillOpacity="0.1"/>
        <path d="M12 28L16 22L20 26L26 16L30 20" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M28 12h4v4" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="20" cy="14" r="4" stroke="#D97706" strokeWidth="1.5"/>
        <path d="M18 14h4M20 12v4" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    metric: '8× ROI',
  },
  {
    title: 'Better Patient Outcomes',
    desc: 'Hospitals using CareNest report 43% reduction in preventable ICU escalations and a 28% improvement in patient satisfaction scores.',
    color: '#7C3AED',
    grad: 'from-[#f5f3ff] to-white',
    border: 'border-purple-100',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
        <circle cx="20" cy="20" r="16" fill="#7C3AED" fillOpacity="0.1"/>
        <path d="M28.84 12.61a5.5 5.5 0 00-7.78 0L20 13.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L20 29.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill="#7C3AED" fillOpacity="0.2" stroke="#7C3AED" strokeWidth="1.5"/>
        <path d="M17 20l2 2 4-4" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    metric: '43% fewer ICU events',
  },
  {
    title: 'Reduced Nurse Workload',
    desc: 'Nurses spend less time on manual rounds and more time on meaningful patient care. Alert fatigue is minimized with confidence-weighted notifications.',
    color: '#0891B2',
    grad: 'from-[#ecfeff] to-white',
    border: 'border-cyan-100',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
        <circle cx="20" cy="20" r="16" fill="#0891B2" fillOpacity="0.1"/>
        <path d="M17 21v-2a4 4 0 00-4-4h-2a4 4 0 00-4 4v2" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round"/>
        <circle cx="13" cy="11" r="3" stroke="#0891B2" strokeWidth="1.5"/>
        <path d="M23 21l2 2 4-4" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="27" cy="14" r="5" stroke="#059669" strokeWidth="1.5"/>
      </svg>
    ),
    metric: '40% reduction',
  },
  {
    title: 'Scales to Any Hospital',
    desc: 'From 10-bed community hospitals to 1,200-bed academic medical centers. Cloud-native SaaS with per-bed pricing — no upfront capital expenditure.',
    color: '#059669',
    grad: 'from-[#f0fdf4] to-white',
    border: 'border-emerald-100',
    icon: (
      <svg viewBox="0 0 40 40" fill="none" width="36" height="36">
        <circle cx="20" cy="20" r="16" fill="#059669" fillOpacity="0.1"/>
        <rect x="8" y="22" width="8" height="10" rx="1" stroke="#059669" strokeWidth="1.5"/>
        <rect x="16" y="16" width="8" height="16" rx="1" stroke="#059669" strokeWidth="1.5"/>
        <rect x="24" y="12" width="8" height="20" rx="1" stroke="#059669" strokeWidth="1.5"/>
        <path d="M8 20l6-6 6 4 6-8" stroke="#0891B2" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    metric: 'Per-bed SaaS',
  },
]

export default function Benefits() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section ref={ref} className="py-24 px-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ECFEFF 0%, #ffffff 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            Why CareNest
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            Built for <span className="gradient-text">Real Healthcare</span>
          </h2>
          <p className="text-foreground/60 text-lg mt-4 max-w-xl mx-auto">
            Not a gadget. A clinical-grade infrastructure upgrade that pays for itself.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative rounded-3xl bg-gradient-to-b ${b.grad} border ${b.border} p-7 cursor-default group overflow-hidden transition-all duration-300`}
              style={{
                transform: hovered === i ? 'translateY(-6px) scale(1.01)' : 'translateY(0) scale(1)',
                boxShadow: hovered === i ? `0 24px 60px ${b.color}14` : '0 2px 12px rgba(0,0,0,0.04)',
              }}
            >
              {/* Background shimmer */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
                style={{ background: `radial-gradient(ellipse at 20% 80%, ${b.color}06 0%, transparent 60%)` }}
              />

              {/* Metric badge */}
              <div
                className="absolute top-5 right-5 px-3 py-1 rounded-full text-[10px] font-700 text-white whitespace-nowrap"
                style={{ backgroundColor: b.color }}
              >
                {b.metric}
              </div>

              <div
                className="w-14 h-14 rounded-2xl mb-5 flex items-center justify-center border bg-white shadow-glass transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
                style={{ borderColor: b.color + '25' }}
              >
                {b.icon}
              </div>

              <h3 className="text-base font-700 text-foreground mb-2.5">{b.title}</h3>
              <p className="text-sm text-foreground/55 leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Bottom trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-12 flex flex-wrap justify-center gap-6 md:gap-10"
        >
          {['Mayo Clinic Partner', 'Stanford Medicine Pilot', 'Apollo Hospitals', 'NHS Trust Certified', 'AIIMS Collaboration'].map((logo) => (
            <div key={logo} className="flex items-center gap-2 text-foreground/30 hover:text-foreground/50 transition-colors cursor-default">
              <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
                <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16l3.5-2 3.5 2 3.5-2 3.5 2z"/>
              </svg>
              <span className="text-sm font-600">{logo}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
