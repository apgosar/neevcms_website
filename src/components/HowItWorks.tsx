'use client'

import { FolderUp, GitMerge, Rocket } from 'lucide-react'
import styles from './HowItWorks.module.css'

const steps = [
  {
    num: '01',
    title: 'Import your inventory',
    desc: 'Upload your existing Excel sheets. Neev CMS instantly structures your towers, floors, and units into a live visual matrix.',
    icon: <FolderUp size={24} />
  },
  {
    num: '02',
    title: 'Configure your rules',
    desc: 'Set up payment milestones (e.g., Plinth, Slab 1, Brickwork). Link your WhatsApp API and email accounts in 5 minutes.',
    icon: <GitMerge size={24} />
  },
  {
    num: '03',
    title: 'Go on autopilot',
    desc: 'As construction progresses, the system automatically dispatches demand letters, tracks receipts, and alerts you of defaulters.',
    icon: <Rocket size={24} />
  }
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-label reveal">
            <GitMerge size={14} /> Workflow
          </div>
          <h2 className="section-title reveal delay-1">From Excel to Autopilot in 48 hours</h2>
          <p className={`section-subtitle reveal delay-2 ${styles.subtitle}`}>
            We don't just sell software; our onboarding team ensures your data is migrated securely with zero downtime.
          </p>
        </div>

        <div className={styles.steps}>
          {steps.map((step, i) => (
            <div 
              key={i} 
              className={`reveal ${styles.step}`}
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className={styles.iconWrap}>
                {step.icon}
              </div>
              <div className={styles.content}>
                <h3 className={styles.title}>{step.title}</h3>
                <p className={styles.desc}>{step.desc}</p>
              </div>
              {i < steps.length - 1 && (
                <div className={styles.connector} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
