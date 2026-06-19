'use client'

import { motion, AnimatePresence, useInView } from 'motion/react'
import { useRef, useState, useEffect, useCallback } from 'react'

type MetricState = {
  hr: number
  spo2: number
  resp: number
  temp: number
  movement: string
  bp: string
}

type AIResult = {
  alert: string
  detail: string
  confidence: number
  action: string
  severity: 'warning' | 'critical'
} | null

function HeartbeatGraph({ fast }: { fast: boolean }) {
  return (
    <div className="relative w-full h-16 overflow-hidden rounded-xl bg-[#071020]">
      <div className={`flex h-full ${fast ? 'ecg-line-fast' : 'ecg-line'}`} style={{ width: '200%' }}>
        {[0, 1].map((rep) => (
          <svg key={rep} viewBox="0 0 900 64" className="w-full h-full flex-shrink-0" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`hbGrad${rep}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0"/>
                <stop offset="20%" stopColor="#22D3EE" stopOpacity="1"/>
                <stop offset="80%" stopColor="#0891B2" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#0891B2" stopOpacity="0"/>
              </linearGradient>
            </defs>
            {[0, 150, 300, 450, 600, 750].map((offset) => (
              <polyline
                key={offset}
                points={`${offset},32 ${offset+18},32 ${offset+22},26 ${offset+27},26 ${offset+32},32 ${offset+48},32 ${offset+53},40 ${offset+58},4 ${offset+63},58 ${offset+70},32 ${offset+82},32 ${offset+90},22 ${offset+108},22 ${offset+122},32 ${offset+150},32`}
                fill="none"
                stroke={`url(#hbGrad${rep})`}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
            {/* Glow duplicate */}
            {[0, 150, 300, 450, 600, 750].map((offset) => (
              <polyline
                key={`glow-${offset}`}
                points={`${offset},32 ${offset+18},32 ${offset+22},26 ${offset+27},26 ${offset+32},32 ${offset+48},32 ${offset+53},40 ${offset+58},4 ${offset+63},58 ${offset+70},32 ${offset+82},32 ${offset+90},22 ${offset+108},22 ${offset+122},32 ${offset+150},32`}
                fill="none"
                stroke="#22D3EE"
                strokeWidth="4"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.15"
              />
            ))}
          </svg>
        ))}
      </div>
    </div>
  )
}

const NORMAL: MetricState = { hr: 72, spo2: 98, resp: 16, temp: 37.1, movement: 'Low', bp: '118/76' }

function randomDelta(base: number, range: number) {
  return +(base + (Math.random() - 0.5) * 2 * range).toFixed(1)
}

export default function LiveSimulation() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const [metrics, setMetrics] = useState<MetricState>(NORMAL)
  const [running, setRunning] = useState(false)
  const [phase, setPhase] = useState<'idle' | 'scanning' | 'detecting' | 'result'>('idle')
  const [aiResult, setAiResult] = useState<AIResult>(null)
  const [scanProgress, setScanProgress] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopMetricUpdates = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }, [])

  const startMetricUpdates = useCallback((anomaly: boolean) => {
    stopMetricUpdates()
    intervalRef.current = setInterval(() => {
      setMetrics(prev => ({
        hr: anomaly ? randomDelta(prev.hr < 108 ? prev.hr + 3 : prev.hr, 4) : randomDelta(72, 3),
        spo2: anomaly ? Math.max(91, randomDelta(prev.spo2 - 0.5, 1)) : randomDelta(98, 0.5),
        resp: anomaly ? randomDelta(prev.resp < 28 ? prev.resp + 1 : prev.resp, 2) : randomDelta(16, 1),
        temp: anomaly ? randomDelta(37.6, 0.1) : randomDelta(37.1, 0.1),
        movement: anomaly ? (Math.random() > 0.5 ? 'Elevated' : 'Restless') : 'Low',
        bp: anomaly ? '142/92' : '118/76',
      }))
    }, 700)
  }, [stopMetricUpdates])

  useEffect(() => () => stopMetricUpdates(), [stopMetricUpdates])

  const runAnalysis = async () => {
    if (running) return
    setRunning(true)
    setAiResult(null)
    setPhase('scanning')
    setScanProgress(0)

    startMetricUpdates(true)

    // Progress animation
    const progInterval = setInterval(() => {
      setScanProgress(p => {
        if (p >= 95) { clearInterval(progInterval); return 95 }
        return p + Math.random() * 12
      })
    }, 120)

    setPhase('detecting')
    await new Promise(r => setTimeout(r, 3000))

    clearInterval(progInterval)
    setScanProgress(100)
    await new Promise(r => setTimeout(r, 300))

    setAiResult({
      alert: 'Elevated Heart Rate + Respiratory Distress',
      detail: 'Patient showing signs of tachycardia (HR >112 BPM) combined with elevated respiratory rate (>26/min). SpO₂ trending downward to 93%. Pattern matches early-stage respiratory decompensation.',
      confidence: 97,
      action: 'Immediate nurse review suggested. Consider supplemental oxygen assessment. Alert attending physician if no improvement in 10 minutes.',
      severity: 'critical',
    })
    setPhase('result')
    setRunning(false)
  }

  const resetSimulation = () => {
    stopMetricUpdates()
    setMetrics(NORMAL)
    setPhase('idle')
    setAiResult(null)
    setScanProgress(0)
  }

  const metricCards = [
    { label: 'Heart Rate', val: `${Math.round(metrics.hr)}`, unit: 'BPM', icon: 'heart', color: phase === 'result' ? '#DC2626' : '#0891B2', alert: metrics.hr > 100 },
    { label: 'Blood Oxygen', val: `${metrics.spo2.toFixed(1)}`, unit: '%', icon: 'o2', color: metrics.spo2 < 95 ? '#DC2626' : '#059669', alert: metrics.spo2 < 95 },
    { label: 'Respiration', val: `${Math.round(metrics.resp)}`, unit: '/min', icon: 'resp', color: metrics.resp > 22 ? '#D97706' : '#0891B2', alert: metrics.resp > 22 },
    { label: 'Temperature', val: `${metrics.temp.toFixed(1)}`, unit: '°C', icon: 'temp', color: metrics.temp > 37.4 ? '#D97706' : '#059669', alert: metrics.temp > 37.4 },
    { label: 'Movement', val: metrics.movement, unit: '', icon: 'move', color: metrics.movement !== 'Low' ? '#D97706' : '#0891B2', alert: metrics.movement !== 'Low' },
    { label: 'Blood Pressure', val: metrics.bp, unit: 'mmHg', icon: 'bp', color: '#7C3AED', alert: false },
  ]

  return (
    <section id="simulation" ref={ref} className="py-24 px-4 relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #ECFEFF 0%, #f0f9ff 50%, #ffffff 100%)' }}>
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(34,211,238,0.05)_0%,transparent_70%)]"/>
      </div>

      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            Live AI Simulation
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            See AI in <span className="gradient-text">Action</span>
          </h2>
          <p className="text-foreground/60 text-lg mt-4 max-w-lg mx-auto">
            Simulate a real patient monitoring session and watch CareNest AI detect an anomaly in real time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="rounded-3xl overflow-hidden border border-[#bae6fd]/60 shadow-glass-lg"
          style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(240,249,255,0.9) 100%)' }}
        >
          {/* Console header */}
          <div className="px-6 py-4 border-b border-[#e0f7fa]/80 flex items-center justify-between bg-white/50">
            <div className="flex items-center gap-3">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-400"/>
                <div className="w-3 h-3 rounded-full bg-amber-400"/>
                <div className="w-3 h-3 rounded-full bg-green-400"/>
              </div>
              <span className="text-sm font-600 text-foreground/70">CareNest AI Monitoring Console — Patient Room 4B</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="relative flex w-2 h-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"/>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"/>
              </span>
              <span className="text-xs text-foreground/50">Connected</span>
            </div>
          </div>

          <div className="p-6">
            {/* Metrics grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              {metricCards.map((m, i) => (
                <motion.div
                  key={m.label}
                  animate={m.alert ? { scale: [1, 1.02, 1] } : { scale: 1 }}
                  transition={{ duration: 0.4, repeat: m.alert ? Infinity : 0 }}
                  className={`rounded-2xl p-4 border transition-all duration-300 ${
                    m.alert
                      ? 'bg-red-50 border-red-200 shadow-[0_0_20px_rgba(220,38,38,0.1)]'
                      : 'bg-white/80 border-[#e0f7fa]'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-600 text-foreground/50 uppercase tracking-wide">{m.label}</span>
                    {m.alert && (
                      <svg viewBox="0 0 24 24" fill="#DC2626" width="12" height="12">
                        <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                      </svg>
                    )}
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-800" style={{ color: m.color }}>{m.val}</span>
                    {m.unit && <span className="text-xs text-foreground/40">{m.unit}</span>}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Heartbeat graph */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-600 text-foreground/50">ECG — Real-Time Feed</span>
                <span className="text-xs font-600 text-green-500 blink">● LIVE</span>
              </div>
              <HeartbeatGraph fast={phase === 'scanning' || phase === 'detecting' || phase === 'result'} />
            </div>

            {/* Scanning overlay */}
            <AnimatePresence>
              {(phase === 'scanning' || phase === 'detecting') && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 rounded-2xl border border-primary/20 bg-gradient-to-r from-primary/5 to-secondary/5 p-5"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="#0891B2" strokeWidth="2" width="16" height="16">
                          <path d="M21 12a9 9 0 11-6.219-8.56"/>
                        </svg>
                      </motion.div>
                    </div>
                    <div>
                      <p className="text-sm font-700 text-primary">AI Analysis Running...</p>
                      <p className="text-xs text-foreground/50">Processing 360,000 data points • Deep pattern recognition</p>
                    </div>
                  </div>
                  <div className="w-full bg-primary/10 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      style={{ width: `${Math.min(scanProgress, 100)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                  <div className="flex justify-between mt-1">
                    <span className="text-[10px] text-foreground/40">Analyzing vital patterns...</span>
                    <span className="text-[10px] font-600 text-primary">{Math.round(Math.min(scanProgress, 100))}%</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* AI Result */}
            <AnimatePresence>
              {aiResult && phase === 'result' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="mb-6 rounded-2xl border border-red-200 overflow-hidden shadow-[0_0_40px_rgba(220,38,38,0.12)]"
                >
                  <div className="px-5 py-3 bg-red-600 flex items-center gap-2">
                    <svg viewBox="0 0 24 24" fill="white" width="16" height="16">
                      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z"/>
                    </svg>
                    <span className="text-white text-sm font-700">AI Anomaly Detected</span>
                    <div className="ml-auto px-2.5 py-0.5 rounded-full bg-white/20 text-white text-xs font-700">
                      CRITICAL
                    </div>
                  </div>
                  <div className="p-5 bg-red-50/50">
                    <h4 className="text-base font-800 text-red-800 mb-1">
                      ⚠ {aiResult.alert}
                    </h4>
                    <p className="text-sm text-red-700/80 mb-4 leading-relaxed">{aiResult.detail}</p>

                    <div className="grid grid-cols-2 gap-3 mb-4">
                      <div className="rounded-xl bg-white border border-red-100 p-3 text-center">
                        <div className="text-2xl font-800 text-red-600">{aiResult.confidence}%</div>
                        <div className="text-xs text-foreground/50 mt-0.5">AI Confidence</div>
                      </div>
                      <div className="rounded-xl bg-white border border-red-100 p-3 text-center">
                        <div className="text-2xl font-800 text-primary">2.4s</div>
                        <div className="text-xs text-foreground/50 mt-0.5">Detection Time</div>
                      </div>
                    </div>

                    <div className="rounded-xl bg-amber-50 border border-amber-200 p-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#D97706" strokeWidth="2" width="14" height="14">
                          <circle cx="12" cy="12" r="10"/><path d="M12 8v4M12 16h.01"/>
                        </svg>
                        <span className="text-xs font-700 text-amber-700 uppercase tracking-wide">Recommended Action</span>
                      </div>
                      <p className="text-sm text-amber-800 leading-relaxed">{aiResult.action}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Action buttons */}
            <div className="flex flex-wrap gap-3">
              {phase === 'idle' && (
                <motion.button
                  onClick={runAnalysis}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-700 text-base flex items-center justify-center gap-2.5 shadow-glow-cyan hover:shadow-[0_0_40px_rgba(8,145,178,0.4)] transition-all cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                    <circle cx="12" cy="12" r="3"/><path d="M12 1v4M12 19v4M4.22 4.22l2.83 2.83M16.95 16.95l2.83 2.83M1 12h4M19 12h4M4.22 19.78l2.83-2.83M16.95 7.05l2.83-2.83"/>
                  </svg>
                  Run AI Analysis
                </motion.button>
              )}

              {(phase === 'scanning' || phase === 'detecting') && (
                <div className="flex-1 py-4 rounded-2xl border border-primary/20 bg-primary/5 text-primary font-700 text-base flex items-center justify-center gap-2.5">
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
                      <path d="M21 12a9 9 0 11-6.219-8.56"/>
                    </svg>
                  </motion.div>
                  Analyzing Patient Data...
                </div>
              )}

              {phase === 'result' && (
                <motion.button
                  onClick={resetSimulation}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.97 }}
                  className="flex-1 py-4 rounded-2xl border border-foreground/15 text-foreground/70 font-600 text-base flex items-center justify-center gap-2 hover:bg-foreground/5 transition-all cursor-pointer"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
                    <path d="M1 4v6h6M23 20v-6h-6"/><path d="M20.49 9A9 9 0 005.64 5.64L1 10M23 14l-4.64 4.36A9 9 0 013.51 15"/>
                  </svg>
                  Reset Simulation
                </motion.button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
