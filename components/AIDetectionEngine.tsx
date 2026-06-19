'use client'

import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'

const FEATURES = [
  {
    title: 'Predictive Alerts',
    desc: 'Detects deterioration up to 4 hours before visible symptoms using LSTM neural networks trained on 2M+ patient episodes.',
    color: '#0891B2',
    grad: 'from-cyan-50 to-blue-50',
    border: 'border-cyan-100',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
        <path d="M16 4L28 22H4L16 4z" stroke="#0891B2" strokeWidth="1.8" strokeLinejoin="round" fill="#0891B2" fillOpacity="0.1"/>
        <path d="M11 22 Q13 14 16 18 Q19 22 21 12" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="24" cy="8" r="4" fill="#DC2626" opacity="0.9"/>
      </svg>
    ),
    stat: '97% accuracy',
  },
  {
    title: 'Fall Detection',
    desc: 'Sudden pressure shift patterns across sensor zones trigger fall alerts in under 0.5 seconds, with body position mapping.',
    color: '#D97706',
    grad: 'from-amber-50 to-orange-50',
    border: 'border-amber-100',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
        <circle cx="16" cy="8" r="4" stroke="#D97706" strokeWidth="1.8"/>
        <path d="M10 16l3 4h6l3-4M13 20l-2 8M19 20l2 8" stroke="#D97706" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M8 26h16" stroke="#D97706" strokeWidth="2" strokeLinecap="round" strokeDasharray="2 2"/>
      </svg>
    ),
    stat: '< 0.5s response',
  },
  {
    title: 'Sleep Monitoring',
    desc: 'Classifies sleep stages (REM, deep, light, awake) using movement micro-patterns and breathing rate variability analysis.',
    color: '#7C3AED',
    grad: 'from-purple-50 to-violet-50',
    border: 'border-purple-100',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
        <path d="M20 6a8 8 0 11-8 13.86A10 10 0 0020 6z" fill="#7C3AED" fillOpacity="0.15" stroke="#7C3AED" strokeWidth="1.8"/>
        <path d="M9 16h5M9 20h3M9 12h7" stroke="#7C3AED" strokeWidth="1.8" strokeLinecap="round" strokeDasharray="1.5 1.5"/>
      </svg>
    ),
    stat: '5 sleep stages',
  },
  {
    title: 'Vital Monitoring',
    desc: '8 vitals tracked simultaneously: HR, SpO₂, respiration, temperature, BP, HRV, skin temp, and body position angle.',
    color: '#059669',
    grad: 'from-emerald-50 to-green-50',
    border: 'border-emerald-100',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
        <polyline points="2,16 6,16 9,8 12,24 15,16 18,20 21,12 24,16 30,16" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    stat: '8 vitals',
  },
  {
    title: 'Emergency Risk Prediction',
    desc: 'Composite risk score (0–100) updated every 500ms. Triggers tiered alerts: observe → notify → emergency.',
    color: '#DC2626',
    grad: 'from-red-50 to-rose-50',
    border: 'border-red-100',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
        <path d="M16 4l12 20H4L16 4z" fill="#DC2626" fillOpacity="0.12" stroke="#DC2626" strokeWidth="1.8" strokeLinejoin="round"/>
        <path d="M16 13v5M16 22v1" stroke="#DC2626" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="22" cy="10" r="6" fill="#DC2626" opacity="0.9"/>
        <path d="M19 7l6 6M25 7l-6 6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    stat: 'Tiered alert system',
  },
  {
    title: 'Recovery Tracking',
    desc: 'Longitudinal trend analysis across days and weeks, generating automated recovery progress reports for clinicians.',
    color: '#0891B2',
    grad: 'from-sky-50 to-cyan-50',
    border: 'border-sky-100',
    icon: (
      <svg viewBox="0 0 32 32" fill="none" width="28" height="28">
        <path d="M4 24 Q8 20 12 22 Q16 24 20 16 Q24 8 28 10" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <circle cx="28" cy="10" r="3" fill="#059669"/>
        <polyline points="26,8 28,10 30,8" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
        <rect x="4" y="24" width="24" height="2" rx="1" fill="#0891B2" opacity="0.15"/>
      </svg>
    ),
    stat: 'Trend reports',
  },
]

export default function AIDetectionEngine() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [hovered, setHovered] = useState<number | null>(null)

  return (
    <section ref={ref} className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] rounded-full bg-background/30 blur-3xl"/>
      </div>

      <div className="max-w-7xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            AI Engine
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            6 Ways AI <span className="gradient-text">Protects Patients</span>
          </h2>
          <p className="text-foreground/60 text-lg mt-4 max-w-xl mx-auto">
            Our proprietary multi-model AI stack runs 24/7 across every connected bed simultaneously.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.08 }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              className={`relative rounded-3xl bg-gradient-to-b ${feature.grad} border ${feature.border} p-6 cursor-default transition-all duration-300 overflow-hidden group`}
              style={{
                boxShadow: hovered === i ? `0 20px 60px ${feature.color}18, 0 0 0 1px ${feature.color}25` : 'none',
                transform: hovered === i ? 'translateY(-4px)' : 'translateY(0)',
              }}
            >
              {/* Background glow on hover */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle at 30% 30%, ${feature.color}08 0%, transparent 60%)`,
                  opacity: hovered === i ? 1 : 0,
                }}
              />

              {/* Stat badge */}
              <div
                className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[10px] font-700 text-white"
                style={{ backgroundColor: feature.color }}
              >
                {feature.stat}
              </div>

              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl mb-4 flex items-center justify-center border bg-white/80 shadow-glass transition-transform duration-300 group-hover:scale-110"
                style={{ borderColor: feature.color + '30' }}
              >
                {feature.icon}
              </div>

              <h3 className="text-base font-700 text-foreground mb-2">{feature.title}</h3>
              <p className="text-sm text-foreground/55 leading-relaxed">{feature.desc}</p>

              {/* Hover arrow */}
              <motion.div
                className="mt-4 flex items-center gap-1 text-xs font-600"
                style={{ color: feature.color }}
                animate={{ x: hovered === i ? 4 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <span>Learn more</span>
                <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" width="12" height="12">
                  <path d="M3 8h10M9 4l4 4-4 4"/>
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
