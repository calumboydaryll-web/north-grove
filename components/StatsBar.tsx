'use client'

import { useEffect, useRef, useState } from 'react'

interface Stat {
  icon: string
  value: string
  num: number
  label: string
}

const stats: Stat[] = [
  { icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6', value: '2', num: 2, label: 'Residential Towers' },
  { icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', value: '1,800', num: 1800, label: 'Sqm Retail Area' },
  { icon: 'M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4', value: '5+', num: 5, label: 'Green Parks' },
  { icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', value: '98%', num: 98, label: 'Satisfaction Rate' },
]

export default function StatsBar() {
  const [counted, setCounted] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setCounted(true)
          observer.unobserve(el)
        }
      },
      { threshold: 0.3 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!counted) return
    const durations = [80, 10, 60, 50]
    const increments = stats.map((s, i) => Math.ceil(s.num / (1000 / durations[i])))
    const intervals = stats.map((s, i) => {
      return setInterval(() => {
        setCounts(prev => {
          const next = [...prev]
          if (next[i] < s.num) next[i] = Math.min(next[i] + increments[i], s.num)
          return next
        })
      }, durations[i])
    })
    return () => intervals.forEach(clearInterval)
  }, [counted])

  return (
    <div ref={ref} className="relative z-20 -mt-12 sm:-mt-20 mx-4 sm:mx-8 lg:mx-16 max-w-7xl lg:mx-auto">
      <div
        className="grid grid-cols-2 lg:grid-cols-4 border border-dark-border bg-dark-card/85 backdrop-blur-md"
      >
        {stats.map((stat, i) => (
          <div
            key={stat.label}
            className={`flex items-center gap-3 lg:gap-4 justify-center px-4 lg:px-8 py-6 lg:py-7 ${
              i % 2 === 0 ? 'border-r border-dark-border' : ''
            } ${
              i <= 1 ? 'border-b border-dark-border' : ''
            } ${
              i % 4 === 3 ? 'lg:border-r-0' : 'lg:border-r'
            } lg:border-b-0`}
          >
            <svg className="w-7 h-7 text-gold shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d={stat.icon} />
            </svg>
            <div className="text-center lg:text-left">
              <div className="font-serif text-2xl lg:text-[32px] text-white leading-tight">
                {stat.value.includes('+') ? `${counts[i]}+` : stat.value.includes(',') ? `${counts[i].toLocaleString()}` : `${counts[i]}${stat.value.includes('%') ? '%' : ''}`}
              </div>
              <div className="text-xs text-text-muted-dark">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
