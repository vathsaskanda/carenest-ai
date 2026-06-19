'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const STEPS = [
  {
    n: '01',
    title: 'Patient Rests on Smart Bed',
    desc: 'Patient lies down on the CareNest mattress. No wires, no patches — just a comfortable healthcare-grade bed.',
    color: '#0891B2',
    bg: 'from-blue-50 to-cyan-50',
    border: 'border-blue-100',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="4" y="20" width="40" height="22" rx="4" fill="#0891B2" opacity="0.12"/>
        <rect x="4" y="24" width="40" height="4" rx="2" fill="#0891B2" opacity="0.3"/>
        <ellipse cx="14" cy="22" rx="7" ry="6" fill="#fde8d8" stroke="#f5c5a0" strokeWidth="1.5"/>
        <rect x="10" y="28" width="28" height="12" rx="3" fill="white" stroke="#e2e8f0" strokeWidth="1.5"/>
        <path d="M8 42h32" stroke="#e2e8f0" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    n: '02',
    title: 'Invisible Sensors Collect Data',
    desc: 'Pressure microsensors embedded in the mattress capture heartbeat vibrations, breathing rhythm, and movement patterns at 100Hz.',
    color: '#7C3AED',
    bg: 'from-purple-50 to-violet-50',
    border: 'border-purple-100',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <circle cx="24" cy="24" r="18" fill="#7C3AED" opacity="0.08"/>
        <circle cx="14" cy="24" r="4" fill="#7C3AED" opacity="0.3"/>
        <circle cx="24" cy="24" r="4" fill="#7C3AED" opacity="0.5"/>
        <circle cx="34" cy="24" r="4" fill="#7C3AED" opacity="0.3"/>
        <path d="M14 24q2-6 4 0t4 0 4 0" stroke="#7C3AED" strokeWidth="2" strokeLinecap="round"/>
        {[8,16,24,32,40].map(x => (
          <circle key={x} cx={x} cy="36" r="2" fill="#7C3AED" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.8;0.2" dur="1.5s" begin={`${x*0.05}s`} repeatCount="indefinite"/>
          </circle>
        ))}
      </svg>
    ),
  },
  {
    n: '03',
    title: 'AI Engine Analyzes Signals',
    desc: 'Our proprietary signal processing AI separates noise from clinical data, building a real-time health profile every 500 milliseconds.',
    color: '#0891B2',
    bg: 'from-cyan-50 to-blue-50',
    border: 'border-cyan-100',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="8" y="8" width="32" height="32" rx="8" fill="#0891B2" opacity="0.08"/>
        <circle cx="24" cy="24" r="8" fill="#0891B2" opacity="0.15"/>
        <circle cx="24" cy="24" r="4" fill="#0891B2"/>
        <path d="M24 8v4M24 36v4M8 24h4M36 24h4M12.7 12.7l2.8 2.8M32.5 32.5l2.8 2.8M12.7 35.3l2.8-2.8M32.5 15.5l2.8-2.8" stroke="#0891B2" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
  {
    n: '04',
    title: 'Risk Prediction Engine',
    desc: 'Deep learning models trained on 2M+ patient records detect deterioration patterns up to 4 hours before visible symptoms appear.',
    color: '#D97706',
    bg: 'from-amber-50 to-orange-50',
    border: 'border-amber-100',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <path d="M24 6L44 38H4L24 6z" fill="#D97706" opacity="0.1" stroke="#D97706" strokeWidth="2" strokeLinejoin="round"/>
        <line x1="24" y1="20" x2="24" y2="30" stroke="#D97706" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="24" cy="34" r="2" fill="#D97706"/>
        <path d="M18 38h12" stroke="#D97706" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
      </svg>
    ),
  },
  {
    n: '05',
    title: 'Nurse Receives Instant Alert',
    desc: 'Push notification delivered in under 3 seconds to nurse mobile and dashboard with patient ID, risk score, and recommended action.',
    color: '#059669',
    bg: 'from-emerald-50 to-green-50',
    border: 'border-emerald-100',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" width="40" height="40">
        <rect x="16" y="6" width="16" height="28" rx="3" fill="#059669" opacity="0.1" stroke="#059669" strokeWidth="1.5"/>
        <path d="M20 10h8M20 14h5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
        <circle cx="24" cy="38" r="2" fill="#059669"/>
        <circle cx="36" cy="16" r="8" fill="#DC2626" opacity="0.9"/>
        <line x1="36" y1="12" x2="36" y2="17" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="36" cy="19.5" r="1" fill="white"/>
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="how-it-works" ref={ref} className="py-24 px-4 bg-gradient-to-b from-white to-background relative overflow-hidden">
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
            How It Works
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            AI Monitoring in{' '}
            <span className="gradient-text">5 Steps</span>
          </h2>
          <p className="text-foreground/60 text-lg mt-4 max-w-xl mx-auto">
            From hidden sensor to nurse alert — the entire pipeline completes in under 3 seconds.
          </p>
        </motion.div>

        {/* Horizontal flow — desktop */}
        <div className="hidden lg:flex items-stretch gap-0 relative">
          {/* Connection line */}
          <div className="absolute top-[88px] left-[10%] right-[10%] h-px pointer-events-none">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="h-full origin-left"
              style={{ background: 'linear-gradient(90deg, #0891B2 0%, #22D3EE 50%, #059669 100%)' }}
            />
            {/* Animated pulse dot */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary shadow-glow-sm"
              animate={{ left: ['0%', '100%'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', delay: 1.5 }}
            />
          </div>

          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.12 }}
              className="flex-1 relative"
            >
              <div className={`mx-2 rounded-3xl bg-gradient-to-b ${step.bg} border ${step.border} p-6 h-full hover:shadow-glass-lg transition-all duration-300 hover:-translate-y-1 cursor-default group`}>
                {/* Step number */}
                <div
                  className="absolute -top-3 left-6 px-3 py-0.5 rounded-full text-xs font-800 text-white tracking-wider"
                  style={{ background: step.color }}
                >
                  {step.n}
                </div>

                {/* Icon */}
                <div className="mb-4 mt-2">
                  <div className="w-16 h-16 rounded-2xl bg-white/80 border border-white/90 shadow-glass flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    {step.icon}
                  </div>
                </div>

                <h3 className="text-sm font-700 text-foreground leading-snug mb-2">{step.title}</h3>
                <p className="text-xs text-foreground/55 leading-relaxed">{step.desc}</p>

                {/* Connector arrow */}
                {i < STEPS.length - 1 && (
                  <div
                    className="absolute -right-3 top-[84px] w-6 h-6 rounded-full bg-white border shadow-sm flex items-center justify-center z-10"
                    style={{ borderColor: step.color + '40' }}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke={step.color} strokeWidth="2" width="12" height="12">
                      <path d="M9 18l6-6-6-6"/>
                    </svg>
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Vertical flow — mobile */}
        <div className="lg:hidden flex flex-col gap-4 relative">
          {/* Vertical line */}
          <div className="absolute left-8 top-8 bottom-8 w-px bg-gradient-to-b from-primary via-secondary to-accent opacity-30"/>

          {STEPS.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.15 + i * 0.1 }}
              className="relative flex gap-4"
            >
              {/* Circle on line */}
              <div
                className="w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center bg-white border shadow-glass z-10"
                style={{ borderColor: step.color + '30' }}
              >
                {step.icon}
              </div>

              <div className={`flex-1 rounded-2xl bg-gradient-to-r ${step.bg} border ${step.border} p-5`}>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-xs font-800 tracking-wider" style={{ color: step.color }}>{step.n}</span>
                  <h3 className="text-sm font-700 text-foreground">{step.title}</h3>
                </div>
                <p className="text-xs text-foreground/55 leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom timing bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-12 glass border border-primary/15 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12"
        >
          {[
            { label: 'Sensor sampling rate', val: '100 Hz' },
            { label: 'AI inference time', val: '< 80ms' },
            { label: 'Alert delivery time', val: '< 3 sec' },
            { label: 'Data points per hour', val: '360,000' },
          ].map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-xl font-800 gradient-text">{s.val}</div>
              <div className="text-xs text-foreground/50 mt-0.5">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
