'use client'

import { motion } from 'motion/react'
import { useEffect, useState } from 'react'

const METRICS = [
  { label: 'Heart Rate', value: '72', unit: 'BPM', icon: 'heart', color: '#DC2626', pos: 'top-[18%] left-[3%]', delay: 0 },
  { label: 'Blood Oxygen', value: '98', unit: '%', icon: 'oxygen', color: '#0891B2', pos: 'top-[10%] left-[28%]', delay: 0.15 },
  { label: 'Respiration', value: '16', unit: '/min', icon: 'lungs', color: '#059669', pos: 'top-[8%] right-[28%]', delay: 0.3 },
  { label: 'Temperature', value: '37.1', unit: '°C', icon: 'temp', color: '#D97706', pos: 'top-[18%] right-[3%]', delay: 0.45 },
  { label: 'Sleep Quality', value: 'Excellent', unit: '', icon: 'sleep', color: '#7C3AED', pos: 'bottom-[28%] left-[2%]', delay: 0.6 },
  { label: 'Movement', value: 'Low', unit: '', icon: 'move', color: '#0891B2', pos: 'bottom-[28%] right-[2%]', delay: 0.75 },
  { label: 'Stress Level', value: '12', unit: '%', icon: 'stress', color: '#EC4899', pos: 'bottom-[14%] left-[22%]', delay: 0.9 },
  { label: 'Risk Score', value: 'Low', unit: '', icon: 'risk', color: '#059669', pos: 'bottom-[14%] right-[22%]', delay: 1.05 },
]

function MetricIcon({ type, color }: { type: string; color: string }) {
  const props = { width: 16, height: 16, viewBox: '0 0 24 24', fill: 'none', stroke: color, strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }

  switch (type) {
    case 'heart':
      return <svg {...props}><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z" fill={color} opacity=".2" stroke={color}/></svg>
    case 'oxygen':
      return <svg {...props}><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 3"/></svg>
    case 'lungs':
      return <svg {...props}><path d="M12 6v6M8 10c-2 1-3 3-3 5a3 3 0 006 0V10M16 10c2 1 3 3 3 5a3 3 0 01-6 0V10"/></svg>
    case 'temp':
      return <svg {...props}><path d="M14 14.76V3.5a2.5 2.5 0 00-5 0v11.26a4.5 4.5 0 105 0z"/></svg>
    case 'sleep':
      return <svg {...props}><path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/></svg>
    case 'move':
      return <svg {...props}><path d="M5 12h14M12 5l7 7-7 7"/></svg>
    case 'stress':
      return <svg {...props}><circle cx="12" cy="12" r="10"/><path d="M8 15s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01"/></svg>
    case 'risk':
      return <svg {...props}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
    default:
      return null
  }
}

function HeartbeatLine({ fast = false }: { fast?: boolean }) {
  return (
    <div className="relative overflow-hidden w-full h-[50px]">
      <div className={`flex ${fast ? 'ecg-line-fast' : 'ecg-line'}`} style={{ width: '200%' }}>
        <svg viewBox="0 0 900 50" className="w-full h-[50px] flex-shrink-0" preserveAspectRatio="none">
          <defs>
            <linearGradient id="ecgGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0"/>
              <stop offset="30%" stopColor="#22D3EE" stopOpacity="1"/>
              <stop offset="70%" stopColor="#0891B2" stopOpacity="1"/>
              <stop offset="100%" stopColor="#0891B2" stopOpacity="0.3"/>
            </linearGradient>
          </defs>
          {[0, 150, 300, 450, 600, 750].map((offset) => (
            <polyline
              key={offset}
              points={`${offset},25 ${offset + 15},25 ${offset + 20},25 ${offset + 22},20 ${offset + 26},20 ${offset + 30},25 ${offset + 45},25 ${offset + 50},32 ${offset + 55},2 ${offset + 60},48 ${offset + 68},25 ${offset + 80},25 ${offset + 88},18 ${offset + 105},18 ${offset + 118},25 ${offset + 150},25`}
              fill="none"
              stroke="url(#ecgGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>

        <svg viewBox="0 0 900 50" className="w-full h-[50px] flex-shrink-0" preserveAspectRatio="none">
          {[0, 150, 300, 450, 600, 750].map((offset) => (
            <polyline
              key={offset}
              points={`${offset},25 ${offset + 15},25 ${offset + 20},25 ${offset + 22},20 ${offset + 26},20 ${offset + 30},25 ${offset + 45},25 ${offset + 50},32 ${offset + 55},2 ${offset + 60},48 ${offset + 68},25 ${offset + 80},25 ${offset + 88},18 ${offset + 105},18 ${offset + 118},25 ${offset + 150},25`}
              fill="none"
              stroke="url(#ecgGrad)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        </svg>
      </div>
    </div>
  )
}

function SmartBedSVG() {
  return (
    <svg viewBox="0 0 580 320" className="w-full h-full drop-shadow-2xl" aria-label="CareNest AI Smart Hospital Bed">
      <defs>
        <linearGradient id="bedFrame" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc"/>
          <stop offset="100%" stopColor="#e2e8f0"/>
        </linearGradient>
        <linearGradient id="mattress" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f0f9ff"/>
          <stop offset="100%" stopColor="#e0f2fe"/>
        </linearGradient>
        <linearGradient id="blanket" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffffff"/>
          <stop offset="100%" stopColor="#f1f5f9"/>
        </linearGradient>
        <linearGradient id="pillow" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff"/>
          <stop offset="100%" stopColor="#e2e8f0"/>
        </linearGradient>
        <linearGradient id="headboard" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f8fafc"/>
          <stop offset="50%" stopColor="#e2e8f0"/>
          <stop offset="100%" stopColor="#cbd5e1"/>
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="12" floodColor="#0891B2" floodOpacity="0.15"/>
        </filter>
      </defs>

      <ellipse cx="290" cy="300" rx="220" ry="18" fill="#0891B2" opacity="0.08"/>
      <rect x="70" y="235" width="440" height="50" rx="10" fill="url(#bedFrame)" stroke="#cbd5e1" strokeWidth="1.5" filter="url(#softShadow)"/>

      <rect x="100" y="280" width="14" height="32" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>
      <rect x="466" y="280" width="14" height="32" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>
      <circle cx="107" cy="314" r="6" fill="#94a3b8"/>
      <circle cx="473" cy="314" r="6" fill="#94a3b8"/>

      <rect x="68" y="140" width="16" height="100" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>
      <rect x="496" y="140" width="16" height="100" rx="4" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>

      <rect x="68" y="148" width="16" height="4" rx="2" fill="#94a3b8"/>
      <rect x="68" y="170" width="16" height="4" rx="2" fill="#94a3b8"/>
      <rect x="68" y="192" width="16" height="4" rx="2" fill="#94a3b8"/>
      <rect x="496" y="148" width="16" height="4" rx="2" fill="#94a3b8"/>
      <rect x="496" y="170" width="16" height="4" rx="2" fill="#94a3b8"/>
      <rect x="496" y="192" width="16" height="4" rx="2" fill="#94a3b8"/>

      <rect x="68" y="48" width="80" height="100" rx="12" fill="url(#headboard)" stroke="#cbd5e1" strokeWidth="1.5"/>
      <rect x="80" y="60" width="12" height="76" rx="4" fill="#e2e8f0"/>
      <rect x="98" y="60" width="12" height="76" rx="4" fill="#e2e8f0"/>
      <rect x="116" y="60" width="12" height="76" rx="4" fill="#e2e8f0"/>

      <rect x="432" y="98" width="80" height="55" rx="12" fill="url(#headboard)" stroke="#cbd5e1" strokeWidth="1.5"/>
      <rect x="84" y="135" width="412" height="106" rx="8" fill="url(#mattress)" stroke="#bae6fd" strokeWidth="1"/>

      {[130, 170, 210, 250, 290, 330, 370, 410, 450].map((x, i) => (
        <g key={i}>
          <circle cx={x} cy="175" r="3" fill="#22D3EE" opacity="0.15"/>
          <circle cx={x} cy="205" r="3" fill="#22D3EE" opacity="0.15"/>
          {i % 3 === 0 && (
            <circle cx={x} cy="175" r="6" fill="#22D3EE" opacity="0.08">
              <animate attributeName="opacity" values="0.08;0.25;0.08" dur={`${2 + i * 0.3}s`} repeatCount="indefinite"/>
              <animate attributeName="r" values="6;9;6" dur={`${2 + i * 0.3}s`} repeatCount="indefinite"/>
            </circle>
          )}
        </g>
      ))}

      {[130, 160, 190, 220, 250, 280, 310, 340, 370, 400, 430, 460].map((x, i) => (
        <circle key={i} cx={x} cy="239" r="2.5" fill="#22D3EE" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.9;0.3" dur={`${1 + i * 0.1}s`} repeatCount="indefinite"/>
        </circle>
      ))}

      <path d="M175,138 Q290,130 450,138 L455,225 Q290,232 130,225 Z" fill="url(#blanket)" stroke="#e2e8f0" strokeWidth="1"/>
      <path d="M185,142 Q290,135 440,143" fill="none" stroke="#e2e8f0" strokeWidth="1.5"/>
      <path d="M195,158 Q290,152 435,160" fill="none" stroke="#e2e8f0" strokeWidth="1"/>

      <ellipse cx="120" cy="175" rx="30" ry="22" fill="url(#pillow)" stroke="#e2e8f0" strokeWidth="1.5"/>
      <ellipse cx="120" cy="172" rx="18" ry="12" fill="white" opacity="0.5"/>
      <ellipse cx="165" cy="172" rx="35" ry="25" fill="url(#pillow)" stroke="#e2e8f0" strokeWidth="1.5"/>

      <ellipse cx="160" cy="160" rx="22" ry="20" fill="#fde8d8" stroke="#f5c5a0" strokeWidth="1"/>
      <ellipse cx="160" cy="143" rx="22" ry="10" fill="#92400e"/>
      <ellipse cx="140" cy="150" rx="8" ry="14" fill="#92400e"/>
      <ellipse cx="180" cy="150" rx="8" ry="14" fill="#92400e"/>

      <path d="M152,162 Q160,167 168,162" fill="none" stroke="#c4956a" strokeWidth="1.5" strokeLinecap="round"/>
      <ellipse cx="153" cy="157" rx="3" ry="1.5" fill="#c4956a" opacity="0.6"/>
      <ellipse cx="167" cy="157" rx="3" ry="1.5" fill="#c4956a" opacity="0.6"/>

      <rect x="478" y="115" width="4" height="130" rx="2" fill="#e2e8f0"/>
      <ellipse cx="480" cy="115" rx="14" ry="4" fill="#e2e8f0"/>
    </svg>
  )
}

export default function HeroSection() {
  const [hrValue, setHrValue] = useState(72)

  useEffect(() => {
    const id = setInterval(() => {
      setHrValue((v) => {
        const delta = Math.floor(Math.random() * 3) - 1
        return Math.max(68, Math.min(76, v + delta))
      })
    }, 2000)

    return () => clearInterval(id)
  }, [])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-x-hidden pt-24 pb-12"
      style={{
        background: 'radial-gradient(ellipse at 20% 20%, #ffffff 0%, transparent 55%), radial-gradient(ellipse at 80% 10%, #e0f7fa 0%, transparent 45%), radial-gradient(ellipse at 50% 80%, #ecfeff 0%, transparent 55%), linear-gradient(180deg, #ffffff 0%, #f0f9ff 50%, #ecfeff 100%)',
      }}
    >
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[5%] left-[10%] w-[400px] h-[200px] rounded-full bg-white/80 blur-3xl"/>
        <div className="absolute top-[8%] right-[8%] w-[350px] h-[180px] rounded-full bg-[#e0f7fa]/60 blur-3xl"/>
        <div className="absolute top-[30%] left-[0%] w-[300px] h-[150px] rounded-full bg-white/70 blur-3xl"/>
        <div className="absolute top-[20%] right-[0%] w-[280px] h-[140px] rounded-full bg-[#cffafe]/50 blur-3xl"/>
        <div className="absolute bottom-[20%] left-[15%] w-[200px] h-[100px] rounded-full bg-white/60 blur-2xl"/>
        <div className="absolute bottom-[15%] right-[15%] w-[200px] h-[100px] rounded-full bg-[#e0f7fa]/50 blur-2xl"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full bg-[#22d3ee]/8 blur-3xl"/>
      </div>

      {[...Array(12)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1.5 h-1.5 rounded-full bg-primary/20 pointer-events-none"
          style={{
            left: `${10 + i * 7.5}%`,
            top: `${15 + (i % 4) * 20}%`,
          }}
          animate={{ y: [0, -20, 0], opacity: [0.2, 0.6, 0.2] }}
          transition={{ duration: 3 + i * 0.4, repeat: Infinity, ease: 'easeInOut', delay: i * 0.25 }}
        />
      ))}

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-primary/20 shadow-glass">
            <span className="relative flex w-2 h-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"/>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"/>
            </span>
            <span className="text-xs font-600 text-foreground/80 tracking-wide">Live Patient Monitoring • 2,847 Beds Online</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-4"
        >
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-800 leading-[1.0] tracking-tight text-foreground">
            Healthcare That{' '}
            <br className="hidden sm:block"/>
            <span className="gradient-text">Watches Without</span>
            <br className="hidden sm:block"/>
            Touching
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center text-lg md:text-xl text-foreground/60 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          AI-powered smart beds that monitor patients continuously without wires,
          wearables, or discomfort — using hidden pressure sensors inside the mattress.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.65 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-16"
        >
          <a
            href="#simulation"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary to-primary-dark text-white font-600 text-base shadow-glow-cyan hover:shadow-[0_0_40px_rgba(8,145,178,0.4)] transition-all duration-300 cursor-pointer hover:scale-[1.03] active:scale-[0.98]"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch Simulation
          </a>

          <a
            href="#dashboard"
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl glass border border-primary/20 text-foreground font-600 text-base hover:bg-white/90 hover:border-primary/40 transition-all duration-300 cursor-pointer hover:scale-[1.03] active:scale-[0.98] shadow-glass"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
              <rect x="3" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="3" width="7" height="7" rx="1"/>
              <rect x="14" y="14" width="7" height="7" rx="1"/>
              <rect x="3" y="14" width="7" height="7" rx="1"/>
            </svg>
            Explore Dashboard
          </a>
        </motion.div>

        <div className="relative mx-auto" style={{ maxWidth: '780px' }}>
          {METRICS.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1, y: [0, i % 2 === 0 ? -10 : -6, 0] }}
              transition={{
                opacity: { duration: 0.4, delay: 0.8 + m.delay },
                scale: { duration: 0.4, delay: 0.8 + m.delay },
                y: { duration: 3 + i * 0.3, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
              }}
              className={`absolute ${m.pos} glass border border-white/70 shadow-glass rounded-2xl px-3 py-2.5 min-w-[110px] z-20 hidden md:block`}
            >
              <div className="flex items-center gap-1.5 mb-1">
                <MetricIcon type={m.icon} color={m.color} />
                <span className="text-[10px] font-600 text-foreground/50 uppercase tracking-wide">{m.label}</span>
              </div>

              <div className="flex items-baseline gap-1">
  <span className="text-xl font-700" style={{ color: m.color }}>
    {m.label === 'Heart Rate' ? hrValue : m.value}
  </span>
  {m.unit && <span className="text-[10px] text-foreground/40 font-500">{m.unit}</span>}
</div>
            </motion.div>
          ))}

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: [0, -10, 0], scale: 1 }}
            transition={{
              opacity: { duration: 0.7, delay: 0.7 },
              scale: { duration: 0.7, delay: 0.7 },
              y: { duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 },
            }}
            className="relative z-10 mx-auto"
          >
            <SmartBedSVG />

            <motion.div
              className="absolute inset-0 pointer-events-none rounded-xl"
              animate={{ opacity: [0, 0.3, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                background: 'linear-gradient(180deg, transparent 0%, rgba(34,211,238,0.08) 50%, transparent 100%)',
              }}
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 1.2 }}
className="absolute right-4 bottom-[-40%] z-30 glass border border-primary/20 shadow-glass rounded-xl p-2 min-w-[60px] scale-75 hidden lg:block">            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-green-400 status-pulse-green inline-block"/>
                <span className="text-[6px] font-60 text-foreground/60 uppercase tracking-wider">Monitor Live</span>
              </div>
            </div>

            <div className="space-y-2 mb-3">
              {[
                { label: 'Heart Rate', val: `${hrValue} BPM`, color: '#DC2626' },
                { label: 'SpO₂', val: '98%', color: '#0891B2' },
                { label: 'Respiration', val: '16/min', color: '#059669' },
                { label: 'Sleep Quality', val: 'Excellent', color: '#7C3AED' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center">
                  <span className="text-[11px] text-foreground/50">{item.label}</span>
                  <span className="text-[12px] font-600" style={{ color: item.color }}>{item.val}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-[#0a1628] p-2 overflow-hidden">
              <HeartbeatLine />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}