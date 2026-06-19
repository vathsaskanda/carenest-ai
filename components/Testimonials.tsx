'use client'

import { motion, AnimatePresence, useInView } from 'motion/react'
import { useRef, useState, useEffect } from 'react'

const TESTIMONIALS = [
  {
    quote: '"CareNest reduced our average response time by 40% within the first month. The AI detected a silent MI at 2 AM that our on-call nurse would have missed until morning rounds. That patient is alive because of this system."',
    name: 'Dr. Ananya Krishnamurthy',
    role: 'Director, Critical Care Medicine',
    hospital: 'Apollo Hospitals, Bangalore',
    rating: 5,
    initials: 'AK',
    color: '#0891B2',
  },
  {
    quote: `"As an ICU nurse for 14 years, I've seen monitoring technology come and go. CareNest is different — it actually reduces my workload instead of adding to it. The alert precision is remarkable. I trust it."`,
    name: 'Riya Sharma, RN, MSN',
    role: 'Senior ICU Nurse',
    hospital: 'AIIMS New Delhi',
    rating: 5,
    initials: 'RS',
    color: '#059669',
  },
  {
    quote: '"We piloted CareNest across 80 beds in our cardiac unit. Within 90 days we saw a 38% reduction in unplanned transfers to ICU and our patient satisfaction scores jumped to 4.8/5. The ROI case wrote itself."',
    name: 'Vinod Naik K',
    role: 'Chief Healthcare Innovation Officer',
    hospital: 'NUINS Healthcare Group',
    rating: 5,
    initials: 'VN',
    color: '#7C3AED',
  },
  {
    quote: '"The integration with our EMR system was seamless. Zero downtime, clinical staff loved the interface, and our compliance team was satisfied with HIPAA controls from day one. Exceptional product."',
    name: 'Priya Mehta',
    role: 'Hospital Administrator',
    hospital: 'Manipal Hospital, Mumbai',
    rating: 5,
    initials: 'PM',
    color: '#D97706',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 16 16" fill="#F59E0B" width="14" height="14">
          <path d="M8 1.5l1.85 3.75 4.15.6-3 2.93.7 4.13L8 10.77l-3.7 1.94.7-4.13L2 5.85l4.15-.6L8 1.5z"/>
        </svg>
      ))}
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const id = setInterval(() => {
      setDirection(1)
      setCurrent(c => (c + 1) % TESTIMONIALS.length)
    }, 6000)
    return () => clearInterval(id)
  }, [])

  const goTo = (i: number) => {
    setDirection(i > current ? 1 : -1)
    setCurrent(i)
  }

  const t = TESTIMONIALS[current]

  return (
    <section ref={ref} className="py-24 px-4 bg-white relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent"/>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-background/50 blur-3xl"/>
      </div>

      <div className="max-w-5xl mx-auto relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="inline-block text-xs font-700 text-primary uppercase tracking-[0.2em] mb-4 px-4 py-1.5 rounded-full bg-primary/8 border border-primary/15">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-800 text-foreground tracking-tight mt-3">
            Trusted by <span className="gradient-text">Healthcare Leaders</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative"
        >
          {/* Main testimonial card */}
          <div
            className="rounded-3xl overflow-hidden border border-[#bae6fd]/40 shadow-glass-lg relative"
            style={{ background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(20px)' }}
          >
            {/* Colored accent bar */}
            <div className="h-1.5 w-full" style={{ background: `linear-gradient(90deg, ${t.color}, ${t.color}88)` }}/>

            <div className="p-8 md:p-12">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -60 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  {/* Large quote mark */}
                  <div
                    className="text-[80px] leading-none font-900 mb-4 -mt-4 -ml-2 select-none"
                    style={{ color: t.color, opacity: 0.12 }}
                  >
                    "
                  </div>

                  <Stars count={t.rating} />

                  <blockquote className="text-lg md:text-xl text-foreground/80 leading-relaxed mt-5 mb-8 font-450">
                    {t.quote}
                  </blockquote>

                  <div className="flex items-center gap-4">
                    {/* Avatar */}
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center text-white text-lg font-800 flex-shrink-0 shadow-lg"
                      style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}bb)` }}
                    >
                      {t.initials}
                    </div>
                    <div className="flex-1">
                      <div className="text-base font-700 text-foreground">{t.name}</div>
                      <div className="text-sm text-foreground/55">{t.role}</div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl border border-foreground/10 bg-foreground/3">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="14" height="14" className="text-foreground/40">
                        <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z"/>
                      </svg>
                      <span className="text-xs font-600 text-foreground/50">{t.hospital}</span>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation dots */}
            <div className="flex justify-center gap-2 pb-6">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  className="cursor-pointer transition-all duration-300"
                  aria-label={`Go to testimonial ${i + 1}`}
                >
                  <div
                    className="rounded-full transition-all duration-300"
                    style={{
                      width: i === current ? '24px' : '8px',
                      height: '8px',
                      backgroundColor: i === current ? t.color : '#e2e8f0',
                    }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Navigation arrows */}
          <button
            onClick={() => { setDirection(-1); setCurrent(c => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length) }}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-5 w-10 h-10 rounded-full glass border border-white/70 shadow-glass flex items-center justify-center hover:bg-white hover:border-primary/20 transition-all cursor-pointer hidden md:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M15 18l-6-6 6-6"/>
            </svg>
          </button>
          <button
            onClick={() => { setDirection(1); setCurrent(c => (c + 1) % TESTIMONIALS.length) }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-5 w-10 h-10 rounded-full glass border border-white/70 shadow-glass flex items-center justify-center hover:bg-white hover:border-primary/20 transition-all cursor-pointer hidden md:flex"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M9 18l6-6-6-6"/>
            </svg>
          </button>
        </motion.div>

        {/* Thumbnail previews */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3"
        >
          {TESTIMONIALS.map((t2, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-2xl p-3.5 text-left border transition-all duration-300 cursor-pointer ${
                i === current
                  ? 'border-primary/30 shadow-glow-sm'
                  : 'border-foreground/8 hover:border-foreground/15 opacity-60 hover:opacity-80'
              }`}
              style={{ background: i === current ? `${t2.color}08` : 'rgba(255,255,255,0.5)' }}
            >
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-[10px] font-800 mb-2"
                style={{ background: t2.color }}
              >
                {t2.initials}
              </div>
              <div className="text-[11px] font-600 text-foreground leading-snug">{t2.name.split(',')[0]}</div>
              <div className="text-[10px] text-foreground/40 mt-0.5">{t2.role.split(',')[0]}</div>
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
