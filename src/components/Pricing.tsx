'use client'
import { CreditCard, Check, Info } from 'lucide-react'
import styles from './Pricing.module.css'

const plans = [
  {
    name: 'On-Premise',
    price: '₹1,50,000',
    period: '/ year',
    badge: null,
    desc: 'Full control on your own server. One-time deployment, annual maintenance.',
    features: [
      'Client\'s own server / VPS',
      'Per project basis',
      'One-click update script',
      'Email & WhatsApp automation',
      'All 12 core features',
      'Onboarding & training',
    ],
    cta: 'Talk to Us',
    ctaStyle: 'ghost',
    ctaId: 'pricing-onpremise-btn',
  },
  {
    name: 'Cloud (AWS Hosted)',
    price: 'Custom',
    period: 'pricing',
    badge: 'Most Popular',
    desc: 'Managed on AWS. We handle everything — infrastructure, updates, backups.',
    features: [
      'AWS managed infrastructure',
      'Unlimited projects',
      'Auto-updates & zero downtime',
      'Email & WhatsApp automation',
      'All 12 core features',
      'Priority support & SLA',
    ],
    cta: 'Request a Demo',
    ctaStyle: 'primary',
    ctaId: 'pricing-cloud-btn',
  },
]

export default function Pricing() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <section id="pricing" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-label reveal"><CreditCard size={14} /> Pricing</div>
          <h2 className="section-title reveal delay-1">Simple, transparent pricing</h2>
          <p className={`section-subtitle reveal delay-2 ${styles.subtitle}`}>
            No hidden fees. No per-user charges. Pick the deployment that works for your team.
          </p>
        </div>

        <div className={styles.cards}>
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`reveal ${styles.card} ${plan.badge ? styles.featured : ''}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {plan.badge && <div className={styles.badge}>{plan.badge}</div>}

              <div className={styles.planName}>{plan.name}</div>

              <div className={styles.priceRow}>
                <span className={styles.price}>{plan.price}</span>
                <span className={styles.period}>{plan.period}</span>
              </div>

              <p className={styles.desc}>{plan.desc}</p>

              <ul className={styles.featureList}>
                {plan.features.map((f, j) => (
                  <li key={j}>
                    <Check size={16} strokeWidth={2} />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                id={plan.ctaId}
                className={`btn ${plan.ctaStyle === 'primary' ? 'btn-primary' : 'btn-ghost'} ${styles.cta}`}
                onClick={() => scrollTo('demo')}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className={`reveal ${styles.note}`}>
          <Info size={14} style={{display: 'inline', marginRight: '4px', verticalAlign: 'middle'}} /> All prices in INR. GST applicable. Custom enterprise pricing for large portfolios.
        </p>
      </div>
    </section>
  )
}
