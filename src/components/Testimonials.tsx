'use client'
import { MessageSquare, Star } from 'lucide-react'
import styles from './Testimonials.module.css'

const testimonials = [
  {
    quote: 'We were managing 3 projects across 340 units on Excel. Neev CMS automated our demand letters and WhatsApp — we haven\'t manually drafted a message in 2 months.',
    name: 'Rajesh Mehta',
    title: 'MD, Mehta Developers',
    location: 'Pune, Maharashtra',
    avatar: 'R',
    color: '#3B82F6',
    rating: 5,
  },
  {
    quote: 'The KYC management alone saved us 10+ hours a week. Our accounts team now spends time on actual work, not chasing documents from buyers.',
    name: 'Priya Desai',
    title: 'CFO, Desai Properties',
    location: 'Nashik, Maharashtra',
    avatar: 'P',
    color: '#14B8A6',
    rating: 5,
  },
  {
    quote: 'The financial dashboard gives us a real-time view of collection efficiency. We caught 3 overdue accounts in the first week itself.',
    name: 'Anand Sharma',
    title: 'Director, Sharma Buildcon',
    location: 'Nagpur, Maharashtra',
    avatar: 'A',
    color: '#F59E0B',
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-label reveal">💬 Testimonials</div>
          <h2 className="section-title reveal delay-1">Loved by developers across Maharashtra</h2>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div
              key={i}
              className={`reveal ${styles.card}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className={styles.stars}>
                {'★'.repeat(t.rating)}
              </div>
              <blockquote className={styles.quote}>"{t.quote}"</blockquote>
              <div className={styles.author}>
                <div className={styles.avatar} style={{ background: `${t.color}33`, color: t.color }}>
                  {t.avatar}
                </div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.meta}>{t.title} · {t.location}</div>
                </div>
              </div>
              <div className={styles.placeholder}>
                <span>✦ Placeholder — to be replaced once clients go live</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
