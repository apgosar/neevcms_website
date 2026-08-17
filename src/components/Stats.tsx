'use client'
import { useEffect, useRef, useState } from 'react'
import { Home, Send, MessageCircle, Zap } from 'lucide-react'
import styles from './Stats.module.css'

const stats = [
  { value: 2000, suffix: '+', label: 'Units Managed', icon: <Home size={24} /> },
  { value: 100, suffix: '%', label: 'Automated Demand Dispatch', icon: <Send size={24} /> },
  { value: 5, suffix: ' Min', label: 'Average Booking Time', icon: <Zap size={24} /> },
]

function useCounter(target: number, duration: number, start: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let startTime: number | null = null
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

function StatItem({ stat, inView }: { stat: typeof stats[0]; inView: boolean }) {
  const count = useCounter(stat.value, 2000, inView)
  return (
    <div className={styles.stat}>
      <div className={styles.statIcon}>{stat.icon}</div>
      <div className={styles.statValue}>
        {stat.prefix}{count.toLocaleString('en-IN')}{stat.suffix}
      </div>
      <div className={styles.statLabel}>{stat.label}</div>
    </div>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.4 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className={`${styles.section}`} ref={ref}>
      <div className="container">
        <div className={styles.grid}>
          {stats.map((s, i) => (
            <StatItem key={i} stat={s} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
