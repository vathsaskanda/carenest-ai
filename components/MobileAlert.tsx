'use client'

import { motion, AnimatePresence, useInView } from 'motion/react'
import { useRef, useState, useEffect } from 'react'

export default function MobileAlert() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [showNotif, setShowNotif] = useState(false)
  const [showSecond, setShowSecond] = useState(false)
  const [time, setTime] = useState('9:41')

  useEffect(() => {
    if (!inView) return
    const t1 = setTimeout(() => setShowNotif(true), 1000)
    const t2 = setTimeout(() => setShowSecond(true), 3500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [inView])

  useEffect(() => {
    const id = setInterval(() => {
      const now = new Date()
      setTime(`${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`)
    }, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <section ref={ref} className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-background/40 blur-3xl"/>
      </div>

      <div className="max-w-6xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
              Mobile Alerts
            </span>
            <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3 mb-5">
              Nurses Notified{' '}
              <span className="gradient-text">Instantly</span>
            </h2>
            <p className="text-foreground/60 text-lg leading-relaxed mb-8">
              When CareNest AI detects a critical pattern, the responsible nurse receives a push notification
              in under 3 seconds — on any device, anywhere in the hospital.
            </p>

            <div className="space-y-4">
              {[
                { icon: '⚡', title: 'Sub-3-second delivery', desc: 'From detection to phone notification in 2.8 seconds average.' },
                { icon: '📍', title: 'Bed-level precision', desc: 'Alert includes bed ID, room number, patient name, and risk score.' },
                { icon: '🔇', title: 'Smart suppression', desc: 'No alert fatigue — only actionable, high-confidence triggers notify.' },
              ].map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex gap-4 p-4 rounded-2xl glass border border-white/70 shadow-glass"
                >
                  <div className="text-2xl flex-shrink-0" role="img" aria-hidden>{item.icon}</div>
                  <div>
                    <h4 className="text-sm font-700 text-foreground">{item.title}</h4>
                    <p className="text-sm text-foreground/55 mt-0.5">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — phone mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              {/* Phone frame */}
              <div
                className="relative w-[280px] h-[560px] rounded-[44px] overflow-hidden shadow-[0_40px_120px_rgba(8,145,178,0.2),0_8px_32px_rgba(0,0,0,0.15)] border-[6px] border-[#1a1a2e]"
                style={{ background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 100%)' }}
              >
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-7 bg-[#0f172a] rounded-b-3xl z-20 flex items-center justify-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#1a1a2e] border border-[#2a2a3e]"/>
                  <div className="w-10 h-1 rounded-full bg-[#1a1a2e]"/>
                </div>

                {/* Status bar */}
                <div className="absolute top-1 left-6 right-6 z-10 flex items-center justify-between pt-1">
                  <span className="text-white/90 text-[11px] font-600">{time}</span>
                  <div className="flex items-center gap-1">
                    <svg viewBox="0 0 24 24" fill="white" width="12" height="12"><path d="M1 1l22 22M16.72 11.06A10.94 10.94 0 0119 12.55M5 12.55a10.94 10.94 0 015.17-2.39M10.71 5.05A16 16 0 0122.56 9M1.42 9a15.91 15.91 0 014.7-2.88M8.53 16.11a6 6 0 016.95 0M12 20h.01"/></svg>
                    <svg viewBox="0 0 24 24" fill="white" width="12" height="12"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.5a19.79 19.79 0 01-3.07-8.68A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.17a16 16 0 006.04 6.04l1.49-1.49a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>
                    <svg viewBox="0 0 24 24" fill="white" width="14" height="10"><rect x="1" y="3" width="18" height="14" rx="2" stroke="white" strokeWidth="2" fill="none"/><path d="M23 8v4" stroke="white" strokeWidth="2" strokeLinecap="round"/><rect x="3" y="5" width="12" height="10" rx="1" fill="white"/></svg>
                  </div>
                </div>

                {/* Lock screen wallpaper */}
                <div
                  className="absolute inset-0"
                  style={{ background: 'linear-gradient(180deg, #0a1628 0%, #0f2a4a 50%, #0a1628 100%)' }}
                />

                {/* Lock screen widgets */}
                <div className="absolute inset-0 flex flex-col items-center pt-16 px-4">
                  <div className="text-white/30 text-xs font-500 mb-1">Wednesday, June 19</div>
                  <div className="text-white text-[52px] font-200 leading-none mb-6">{time}</div>

                  {/* Hospital app icon area */}
                  <div className="w-full flex justify-center mb-4">
                    <div className="w-12 h-12 rounded-[14px] bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center shadow-glow-sm">
                      <svg viewBox="0 0 24 24" fill="none" width="22" height="22">
                        <path d="M8 12h8M12 8v8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
                        <rect x="3" y="3" width="18" height="18" rx="4" stroke="white" strokeWidth="1.5"/>
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Notifications */}
                <div className="absolute bottom-0 left-0 right-0 p-4 flex flex-col gap-2">
                  {/* Second notification */}
                  <AnimatePresence>
                    {showSecond && (
                      <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                        className="rounded-2xl overflow-hidden"
                        style={{
                          background: 'rgba(255,255,255,0.12)',
                          backdropFilter: 'blur(20px)',
                          border: '1px solid rgba(255,255,255,0.15)',
                        }}
                      >
                        <div className="px-4 py-3">
                          <div className="flex items-center gap-2 mb-1">
                            <div className="w-5 h-5 rounded-md bg-amber-500/90 flex items-center justify-center">
                              <svg viewBox="0 0 24 24" fill="white" width="10" height="10">
                                <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                              </svg>
                            </div>
                            <span className="text-white/80 text-[10px] font-600">CareNest AI • B-07</span>
                            <span className="text-white/40 text-[9px] ml-auto">just now</span>
                          </div>
                          <p className="text-white text-xs font-600 leading-snug">⚠ Observation Alert — Emma Williams</p>
                          <p className="text-white/60 text-[10px] mt-0.5">Breathing irregularity — monitor and review</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Primary critical notification */}
                  <AnimatePresence>
                    {showNotif && (
                      <motion.div
                        initial={{ opacity: 0, y: 40, scale: 0.9 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="rounded-2xl overflow-hidden"
                        style={{
                          background: 'rgba(220,38,38,0.25)',
                          backdropFilter: 'blur(24px)',
                          border: '1px solid rgba(220,38,38,0.4)',
                          boxShadow: '0 0 30px rgba(220,38,38,0.3)',
                        }}
                      >
                        <div className="px-4 py-4">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-6 h-6 rounded-lg bg-red-500 flex items-center justify-center">
                              <svg viewBox="0 0 24 24" fill="white" width="12" height="12">
                                <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0"/>
                              </svg>
                            </div>
                            <span className="text-white text-xs font-700">CareNest AI</span>
                            <span className="ml-auto px-2 py-0.5 rounded-full bg-red-500 text-white text-[9px] font-700 uppercase tracking-wide">Critical</span>
                          </div>
                          <h4 className="text-white font-700 text-sm mb-1">Critical Alert — Bed A-12</h4>
                          <p className="text-white/80 text-xs mb-0.5">Patient: John Smith · Risk: <span className="text-red-300 font-700">High (89%)</span></p>
                          <p className="text-white/70 text-[10px] mb-3">Heart rate anomaly detected — 118 BPM</p>
                          <div className="flex gap-2">
                            <button className="flex-1 py-2 rounded-xl bg-white/15 text-white text-xs font-600 cursor-pointer hover:bg-white/20 transition-colors">
                              Dismiss
                            </button>
                            <button className="flex-1 py-2 rounded-xl bg-white text-red-600 text-xs font-700 cursor-pointer hover:bg-white/90 transition-colors">
                              Review Now
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Swipe hint */}
                  <div className="flex justify-center pb-2">
                    <div className="w-24 h-1 rounded-full bg-white/20"/>
                  </div>
                </div>
              </div>

              {/* Phone glow */}
              <div className="absolute inset-0 rounded-[44px] pointer-events-none" style={{ boxShadow: '0 0 80px rgba(8,145,178,0.15)' }}/>

              {/* Floating stat beside phone */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -left-16 top-1/3 glass border border-primary/20 shadow-glass rounded-2xl p-3 hidden xl:block"
              >
                <div className="text-[10px] text-foreground/50 mb-1">Delivery Speed</div>
                <div className="text-lg font-800 text-primary">2.8s</div>
                <div className="text-[10px] text-foreground/40">avg. time</div>
              </motion.div>

              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -right-16 bottom-1/3 glass border border-emerald-200 shadow-glass rounded-2xl p-3 hidden xl:block"
              >
                <div className="text-[10px] text-foreground/50 mb-1">Alert Accuracy</div>
                <div className="text-lg font-800 text-emerald-600">97%</div>
                <div className="text-[10px] text-foreground/40">AI confidence</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
