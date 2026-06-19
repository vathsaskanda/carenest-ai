'use client'

import { motion, useInView } from 'motion/react'
import { useRef } from 'react'

const traditional = [
  { icon: 'wire', text: 'Tangled wires and cables across the body', bad: true },
  { icon: 'patch', text: 'Adhesive ECG patches causing skin irritation', bad: true },
  { icon: 'manual', text: 'Manual vitals checks every 2–4 hours', bad: true },
  { icon: 'overload', text: 'Nurse overload — 1 nurse per 6+ patients', bad: true },
  { icon: 'delay', text: 'Delayed anomaly detection (avg. 4+ hours)', bad: true },
  { icon: 'discomfort', text: 'Patient discomfort disrupts sleep recovery', bad: true },
]

const carenest = [
  { icon: 'wireless', text: 'Completely wire-free — sensors inside mattress', bad: false },
  { icon: 'continuous', text: 'Continuous 24/7 monitoring without interruption', bad: false },
  { icon: 'ai', text: 'AI engine analyzes data every 500ms', bad: false },
  { icon: 'alert', text: 'Nurse receives instant alerts on mobile', bad: false },
  { icon: 'detect', text: 'Anomaly detection in under 60 seconds', bad: false },
  { icon: 'comfort', text: 'Patients sleep undisturbed — better recovery', bad: false },
]

function Icon({ type, bad }: { type: string; bad: boolean }) {
  const color = bad ? '#DC2626' : '#059669'
  const svgProps = { viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, width: 18, height: 18 }
  const icons: Record<string, JSX.Element> = {
    wire: <svg {...svgProps}><path d="M12 2v20M2 12h20"/><circle cx="12" cy="12" r="3"/><path d="M4 4l16 16M20 4L4 20"/></svg>,
    patch: <svg {...svgProps}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M12 8v8M8 12h8"/></svg>,
    manual: <svg {...svgProps}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
    overload: <svg {...svgProps}><path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>,
    delay: <svg {...svgProps}><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="10"/></svg>,
    discomfort: <svg {...svgProps}><circle cx="12" cy="12" r="10"/><path d="M16 16s-1.5-2-4-2-4 2-4 2"/><line x1="9" y1="9" x2="9.01" y2="9"/><line x1="15" y1="9" x2="15.01" y2="9"/></svg>,
    wireless: <svg {...svgProps}><path d="M5 12.55a11 11 0 0114.08 0"/><path d="M1.42 9a16 16 0 0121.16 0"/><path d="M8.53 16.11a6 6 0 016.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>,
    continuous: <svg {...svgProps}><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>,
    ai: <svg {...svgProps}><circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/></svg>,
    alert: <svg {...svgProps}><path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 01-3.46 0"/></svg>,
    detect: <svg {...svgProps}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>,
    comfort: <svg {...svgProps}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
  }
  return icons[type] || null
}

export default function ProblemSection() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="problem" ref={ref} className="relative py-24 px-4 overflow-hidden bg-white">
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-background/40 blur-3xl"/>
      </div>

      <div className="relative max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            The Problem
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            Traditional Monitoring is{' '}
            <span className="gradient-text">Broken</span>
          </h2>
          <p className="text-foreground/60 text-lg mt-4 max-w-xl mx-auto">
            ICU monitoring today is invasive, delayed, and overwhelming for both patients and nurses.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Traditional ICU card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl border border-red-100 overflow-hidden"
            style={{ background: 'linear-gradient(135deg, #fff5f5 0%, #fff 100%)' }}
          >
            <div className="px-7 py-5 border-b border-red-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-red-50 border border-red-200 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" width="18" height="18">
                  <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                  <line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>
                </svg>
              </div>
              <div>
                <h3 className="text-base font-700 text-red-800">Traditional ICU Monitoring</h3>
                <p className="text-xs text-red-400/80">Current standard — Full of friction</p>
              </div>
              <div className="ml-auto px-3 py-1 rounded-full bg-red-50 border border-red-200 text-xs font-600 text-red-600">
                Legacy
              </div>
            </div>
            <div className="p-7 space-y-4">
              {traditional.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.35 + i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/70 border border-red-50 hover:border-red-100 hover:bg-red-50/30 transition-all duration-200 cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-50 border border-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon type={item.icon} bad={true} />
                  </div>
                  <p className="text-sm text-red-900/80 leading-relaxed font-450">{item.text}</p>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2.5" width="16" height="16" className="flex-shrink-0 mt-1">
                    <line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>
                  </svg>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CareNest card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="rounded-3xl border border-emerald-100 overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #ffffff 100%)' }}
          >
            {/* Glow */}
            <div className="absolute inset-0 pointer-events-none rounded-3xl" style={{ boxShadow: 'inset 0 0 60px rgba(5,150,105,0.04)' }}/>

            <div className="px-7 py-5 border-b border-emerald-100 flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" width="18" height="18">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <div>
                <h3 className="text-base font-700 text-emerald-800">CareNest AI Smart Bed</h3>
                <p className="text-xs text-emerald-400/80">The future — Wire-free, AI-powered</p>
              </div>
              <div className="ml-auto px-3 py-1 rounded-full bg-primary/8 border border-primary/20 text-xs font-600 text-primary">
                Next-Gen
              </div>
            </div>
            <div className="p-7 space-y-4">
              {carenest.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.45 + i * 0.08 }}
                  className="flex items-start gap-3 p-3 rounded-xl bg-white/70 border border-emerald-50 hover:border-emerald-100 hover:bg-emerald-50/30 transition-all duration-200 cursor-default"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 border border-emerald-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon type={item.icon} bad={false} />
                  </div>
                  <p className="text-sm text-emerald-900/80 leading-relaxed font-450">{item.text}</p>
                  <svg viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2.5" width="16" height="16" className="flex-shrink-0 mt-1">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Bottom stat row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { val: '4+ hrs', label: 'Avg. detection delay (traditional)', red: true },
            { val: '<60s', label: 'CareNest anomaly detection time', red: false },
            { val: '73%', label: 'Nurses report burnout from monitoring', red: true },
            { val: '40%', label: 'Reduction in nurse workload with CareNest', red: false },
          ].map((s, i) => (
            <div
              key={i}
              className={`rounded-2xl p-4 text-center border ${s.red ? 'bg-red-50/50 border-red-100' : 'bg-emerald-50/50 border-emerald-100'}`}
            >
              <div className={`text-2xl font-800 ${s.red ? 'text-red-600' : 'text-emerald-600'}`}>{s.val}</div>
              <div className="text-xs text-foreground/50 mt-1 leading-snug">{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
