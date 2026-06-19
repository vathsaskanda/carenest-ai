'use client'

import { motion, useInView, AnimatePresence } from 'motion/react'
import { useRef, useState, useEffect } from 'react'

type Patient = {
  bed: string
  name: string
  age: number
  hr: number
  spo2: number
  status: 'Normal' | 'Observation' | 'Critical' | 'Recovery'
  risk: number
  category: 'ICU' | 'Recovery' | 'General'
  lastAlert: string
}

const INITIAL_PATIENTS: Patient[] = [
  { bed: 'A-01', name: 'Sarah Johnson', age: 68, hr: 72, spo2: 98, status: 'Normal', risk: 12, category: 'General', lastAlert: '—' },
  { bed: 'A-12', name: 'Michael Chen', age: 74, hr: 118, spo2: 93, status: 'Critical', risk: 89, category: 'ICU', lastAlert: '2 min ago' },
  { bed: 'B-07', name: 'Emma Williams', age: 55, hr: 88, spo2: 95, status: 'Observation', risk: 67, category: 'ICU', lastAlert: '8 min ago' },
  { bed: 'B-03', name: 'David Martinez', age: 82, hr: 65, spo2: 97, status: 'Normal', risk: 8, category: 'General', lastAlert: '—' },
  { bed: 'C-11', name: 'Robert Kim', age: 61, hr: 78, spo2: 96, status: 'Recovery', risk: 22, category: 'Recovery', lastAlert: '1 hr ago' },
  { bed: 'C-04', name: 'Lisa Thompson', age: 79, hr: 91, spo2: 94, status: 'Observation', risk: 54, category: 'ICU', lastAlert: '15 min ago' },
]

const STATUS_STYLES: Record<string, string> = {
  Normal: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  Observation: 'bg-amber-50 text-amber-700 border-amber-200',
  Critical: 'bg-red-50 text-red-700 border-red-200',
  Recovery: 'bg-blue-50 text-blue-700 border-blue-200',
}

const RISK_COLOR = (risk: number) => risk >= 75 ? '#DC2626' : risk >= 50 ? '#D97706' : '#059669'

const ALERTS = [
  { bed: 'A-12', msg: 'Heart rate anomaly detected — 118 BPM', time: '2m ago', severity: 'critical' },
  { bed: 'B-07', msg: 'Possible breathing irregularity detected', time: '8m ago', severity: 'warning' },
  { bed: 'C-04', msg: 'SpO₂ trending below 94% threshold', time: '15m ago', severity: 'warning' },
]

type Filter = 'All' | 'Critical' | 'ICU' | 'Recovery'

export default function NurseDashboard() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [filter, setFilter] = useState<Filter>('All')
  const [patients, setPatients] = useState<Patient[]>(INITIAL_PATIENTS)

  useEffect(() => {
    if (!inView) return
    const id = setInterval(() => {
      setPatients(prev =>
        prev.map(p => ({
          ...p,
          hr: Math.max(55, Math.min(130, p.hr + Math.round((Math.random() - 0.5) * 4))),
          spo2: Math.max(90, Math.min(100, +(p.spo2 + (Math.random() - 0.5) * 0.6).toFixed(1))),
          risk: Math.max(1, Math.min(99, Math.round(p.risk + (Math.random() - 0.5) * 3))),
        }))
      )
    }, 2500)
    return () => clearInterval(id)
  }, [inView])

  const filtered = patients.filter(p => {
    if (filter === 'All') return true
    if (filter === 'Critical') return p.status === 'Critical'
    if (filter === 'ICU') return p.category === 'ICU'
    if (filter === 'Recovery') return p.category === 'Recovery'
    return true
  })

  const criticalCount = patients.filter(p => p.status === 'Critical').length
  const observationCount = patients.filter(p => p.status === 'Observation').length

  return (
    <section id="dashboard" ref={ref} className="py-24 px-4 relative overflow-hidden bg-gradient-to-b from-white to-background">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
      </div>

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            Nurse Dashboard
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            Hospital Operations{' '}
            <span className="gradient-text">at a Glance</span>
          </h2>
          <p className="text-foreground/60 text-lg mt-4 max-w-xl mx-auto">
            Every nurse sees a real-time overview of all assigned patients — prioritized by risk, not bed number.
          </p>
        </motion.div>

        {/* KPI Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6"
        >
          {[
            { label: 'Patients Online', val: patients.length, icon: '👥', color: '#0891B2', sub: '+2 since last hour' },
            { label: 'Critical Alerts', val: criticalCount, icon: '🚨', color: '#DC2626', sub: `${observationCount} under observation` },
            { label: 'Beds Connected', val: 247, icon: '🛏️', color: '#059669', sub: '98.4% uptime today' },
            { label: 'Avg Response Time', val: '2.8 min', icon: '⚡', color: '#D97706', sub: '↓ 40% vs manual' },
          ].map((s, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.25 + i * 0.07 }}
              className="rounded-2xl glass border border-white/70 shadow-glass p-5"
            >
              <div className="text-2xl mb-2" role="img" aria-label={s.label}>{s.icon}</div>
              <div className="text-2xl font-800" style={{ color: s.color }}>{s.val}</div>
              <div className="text-xs font-600 text-foreground/60 mt-0.5">{s.label}</div>
              <div className="text-[10px] text-foreground/35 mt-1">{s.sub}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-5">
          {/* Main patient table */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-2 rounded-3xl border border-[#bae6fd]/50 shadow-glass overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)' }}
          >
            {/* Table header */}
            <div className="px-5 py-4 border-b border-[#e0f7fa]/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"/>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"/>
                </span>
                <h3 className="text-sm font-700 text-foreground">Patient Monitor</h3>
                <span className="text-xs text-foreground/40">Live</span>
              </div>
              {/* Filter buttons */}
              <div className="flex gap-1.5 flex-wrap">
                {(['All', 'Critical', 'ICU', 'Recovery'] as Filter[]).map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-600 transition-all duration-200 cursor-pointer ${
                      filter === f
                        ? 'bg-primary text-white shadow-glow-sm'
                        : 'text-foreground/60 hover:bg-primary/8 hover:text-primary'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#f0f9ff]">
                    {['Bed ID', 'Patient', 'HR', 'SpO₂', 'Status', 'Risk Score'].map(h => (
                      <th key={h} className="px-4 py-3 text-left text-[10px] font-700 text-foreground/40 uppercase tracking-wider">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence mode="popLayout">
                    {filtered.map((p, i) => (
                      <motion.tr
                        key={p.bed}
                        layout
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.25, delay: i * 0.04 }}
                        className="border-b border-[#f0f9ff] hover:bg-primary/3 transition-colors cursor-pointer group"
                      >
                        <td className="px-4 py-3.5">
                          <span className="text-sm font-700 text-primary">{p.bed}</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div>
                            <div className="text-sm font-600 text-foreground">{p.name}</div>
                            <div className="text-xs text-foreground/40">Age {p.age}</div>
                          </div>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className="text-sm font-700"
                            style={{ color: p.hr > 100 ? '#DC2626' : p.hr < 60 ? '#D97706' : '#059669' }}
                          >
                            {p.hr}
                          </span>
                          <span className="text-xs text-foreground/40 ml-1">BPM</span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span
                            className="text-sm font-700"
                            style={{ color: p.spo2 < 94 ? '#DC2626' : p.spo2 < 96 ? '#D97706' : '#059669' }}
                          >
                            {p.spo2.toFixed(1)}%
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-600 border ${STATUS_STYLES[p.status]}`}>
                            {p.status === 'Critical' && (
                              <span className="mr-1 w-1.5 h-1.5 rounded-full bg-red-500 status-pulse-red inline-block"/>
                            )}
                            {p.status}
                          </span>
                        </td>
                        <td className="px-4 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className="flex-1 h-1.5 bg-foreground/8 rounded-full overflow-hidden">
                              <motion.div
                                className="h-full rounded-full"
                                style={{ background: RISK_COLOR(p.risk) }}
                                animate={{ width: `${p.risk}%` }}
                                transition={{ duration: 0.5 }}
                              />
                            </div>
                            <span className="text-xs font-700 w-8 text-right" style={{ color: RISK_COLOR(p.risk) }}>
                              {p.risk}%
                            </span>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Alert panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col gap-4"
          >
            {/* Active alerts */}
            <div
              className="rounded-3xl border border-[#bae6fd]/50 shadow-glass overflow-hidden flex-1"
              style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)' }}
            >
              <div className="px-5 py-4 border-b border-[#e0f7fa]/60 flex items-center justify-between">
                <h3 className="text-sm font-700 text-foreground">Active Alerts</h3>
                <span className="px-2 py-0.5 rounded-full bg-red-50 border border-red-200 text-xs font-700 text-red-600">
                  {ALERTS.length} active
                </span>
              </div>
              <div className="p-4 space-y-3">
                {ALERTS.map((alert, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                    className={`rounded-2xl p-4 border cursor-pointer hover:scale-[1.01] transition-transform ${
                      alert.severity === 'critical'
                        ? 'bg-red-50 border-red-200'
                        : 'bg-amber-50 border-amber-200'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2 mb-1.5">
                      <div className="flex items-center gap-2">
                        {alert.severity === 'critical' ? (
                          <span className="w-2 h-2 rounded-full bg-red-500 flex-shrink-0 status-pulse-red inline-block"/>
                        ) : (
                          <span className="w-2 h-2 rounded-full bg-amber-500 flex-shrink-0 inline-block"/>
                        )}
                        <span className={`text-xs font-700 ${alert.severity === 'critical' ? 'text-red-700' : 'text-amber-700'}`}>
                          Bed {alert.bed}
                        </span>
                      </div>
                      <span className="text-[10px] text-foreground/40">{alert.time}</span>
                    </div>
                    <p className={`text-xs leading-relaxed ${alert.severity === 'critical' ? 'text-red-800' : 'text-amber-800'}`}>
                      {alert.msg}
                    </p>
                    <button className={`mt-2 text-[10px] font-600 cursor-pointer ${alert.severity === 'critical' ? 'text-red-600' : 'text-amber-600'}`}>
                      Review patient →
                    </button>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick stats */}
            <div
              className="rounded-3xl border border-[#bae6fd]/50 shadow-glass p-5"
              style={{ background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)' }}
            >
              <h3 className="text-sm font-700 text-foreground mb-4">Ward Summary</h3>
              {[
                { label: 'Normal', count: patients.filter(p => p.status === 'Normal').length, color: '#059669' },
                { label: 'Observation', count: patients.filter(p => p.status === 'Observation').length, color: '#D97706' },
                { label: 'Critical', count: patients.filter(p => p.status === 'Critical').length, color: '#DC2626' },
                { label: 'Recovery', count: patients.filter(p => p.status === 'Recovery').length, color: '#0891B2' },
              ].map(s => (
                <div key={s.label} className="flex items-center gap-3 mb-2.5">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: s.color }}/>
                  <span className="text-xs text-foreground/60 flex-1">{s.label}</span>
                  <div className="flex-1 h-1.5 bg-foreground/8 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ background: s.color, width: `${(s.count / patients.length) * 100}%` }}/>
                  </div>
                  <span className="text-xs font-700 text-foreground/70 w-4 text-right">{s.count}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
