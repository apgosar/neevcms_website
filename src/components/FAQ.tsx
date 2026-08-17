'use client'
import { useState } from 'react'
import { HelpCircle, ChevronDown } from 'lucide-react'
import styles from './FAQ.module.css'

const faqs = [
  {
    q: 'Is our data safe if it\'s on the cloud?',
    a: 'Absolutely. Your data is hosted on AWS with industry-standard encryption at rest and in transit. We use isolated database instances per client, automated backups, and role-based access control. You own your data and can export it at any time.',
  },
  {
    q: 'Do we need to pay extra for WhatsApp messaging?',
    a: 'No third-party WhatsApp API vendor is involved. Neev CMS uses the Meta Cloud API directly, which gives you 1,000 free conversations per month. Beyond that, Meta\'s rates apply — typically ₹0.30–0.70 per conversation. No markup from us.',
  },
  {
    q: 'Can multiple team members use it simultaneously?',
    a: 'Yes. Neev CMS is built for teams. You can add unlimited team members with role-based permissions — admins, sales executives, accounts staff. Everyone sees what they need, nothing they shouldn\'t.',
  },
  {
    q: 'What happens if we need a new feature or customization?',
    a: 'We actively develop Neev CMS based on client feedback. If you need a specific feature, raise it — if it fits our roadmap it ships for free. Custom development is available for enterprise clients on a project basis.',
  },
  {
    q: 'Can we migrate our existing Excel data into Neev CMS?',
    a: 'Yes. We provide structured import templates for buyers, units, and payment history. Our onboarding team will assist you during the first two weeks to ensure a smooth transition with zero data loss.',
  },
  {
    q: 'What\'s the difference between Cloud and On-Premise?',
    a: 'Cloud (AWS) is fully managed by us — zero infrastructure overhead, automatic updates, and enterprise SLAs. On-Premise gives your team full control over the server and data residency, ideal for developers with existing IT infrastructure.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-label reveal">❓ FAQ</div>
          <h2 className="section-title reveal delay-1">Common questions, straight answers</h2>
          <p className={`section-subtitle reveal delay-2 ${styles.subtitle}`}>
            Real objections from real prospects — answered honestly.
          </p>
        </div>

        <div className={styles.list}>
          {faqs.map((faq, i) => (
            <div
              key={i}
              className={`reveal ${styles.item} ${open === i ? styles.open : ''}`}
              style={{ transitionDelay: `${i * 0.06}s` }}
            >
              <button
                id={`faq-item-${i}`}
                className={styles.question}
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span>{faq.q}</span>
                <div className={styles.chevron}>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M5 7.5l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </button>
              <div className={styles.answer}>
                <p>{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
