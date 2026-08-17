'use client'

import { X, CheckCircle2 } from 'lucide-react'
import styles from './ProblemSolution.module.css'

const features = [
  {
    task: 'Tracking unit inventory',
    before: 'Shared spreadsheets, manual updates',
    after: 'Live status board, always accurate',
  },
  {
    task: 'Calculating a payment demand',
    before: 'Manual math against milestones',
    after: 'Auto-generated from milestone completion',
  },
  {
    task: 'Chasing overdue payments',
    before: 'Reactive - found out from complaints',
    after: 'Proactive aging dashboard (7/15/30+ days)',
  },
  {
    task: 'Producing an Agreement, Quote or Letter',
    before: 'Retyped, hours to days',
    after: 'One click, on your branded template with floorplan',
  },
  {
    task: 'Verifying buyer identity',
    before: 'Manual reading of PAN/Aadhaar',
    after: 'AI powered eKYC + quick human approval',
  },
  {
    task: 'Buyer communication',
    before: 'Manual, by staff on demand letter generation',
    after: 'Automated on construction milestone update',
  },
]

export default function ProblemSolution() {
  return (
    <section id="problem-solution" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-label reveal">
            <CheckCircle2 size={14} /> The Fix
          </div>
          <h2 className="section-title reveal delay-1">
            We know the chaos.<br/>We built the fix.
          </h2>
        </div>

        <div className={styles.comparisonTable}>
          <div className={styles.tableHeader}>
            <div className={styles.thTask}>Task</div>
            <div className={styles.thBefore}>Before Neev</div>
            <div className={styles.thAfter}>With Neev</div>
          </div>
          
          <div className={styles.tableBody}>
            {features.map((feature, i) => (
              <div 
                key={i} 
                className={`reveal ${styles.row}`} 
                style={{ transitionDelay: `${i * 0.1}s` }}
              >
                <div className={styles.cellTask}>
                  {feature.task}
                </div>
                
                <div className={styles.cellBefore}>
                  <X className={styles.iconPain} size={18} />
                  <span>{feature.before}</span>
                </div>
                
                <div className={styles.cellAfter}>
                  <CheckCircle2 className={styles.iconSolution} size={18} />
                  <span>{feature.after}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
