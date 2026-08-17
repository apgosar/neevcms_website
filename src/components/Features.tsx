'use client'

import { 
  Building2, 
  ClipboardCheck, 
  Calculator, 
  MailOpen, 
  MessageCircle, 
  PieChart,
  ShieldCheck,
  Users
} from 'lucide-react'
import styles from './Features.module.css'

export default function Features() {
  return (
    <section id="features" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.header}>
          <div className="section-label reveal">
            <Calculator size={14} /> Core Modules
          </div>
          <h2 className="section-title reveal delay-1">Five disconnected tools.<br/>One seamless workflow.</h2>
          <p className={`section-subtitle reveal delay-2 ${styles.subtitle}`}>
            Everything a Developer, sales team, and accounts desk needs — connected end to end.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          {/* Card 1: Project & Inventory (Span 2) */}
          <div className={`reveal delay-1 ${styles.bentoCard} ${styles.colSpan2}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap}><Building2 size={20} /></div>
              <h3 className={styles.cardTitle}>Project & Inventory Management</h3>
            </div>
            <p className={styles.cardDesc}>
              Know the status of every single unit in real time. One live board for every Project, Building, Wing, Floor, and Unit — Available, Booked, Sold, or Blocked. Carpet area, configuration, and parking mapped to each unit.
            </p>
          </div>

          {/* Card 2: AI-Powered KYC (Span 1) */}
          <div className={`reveal delay-2 ${styles.bentoCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap}><ClipboardCheck size={20} /></div>
              <h3 className={styles.cardTitle}>AI-Powered KYC</h3>
            </div>
            <p className={styles.cardDesc}>
              Uploaded ID documents are read automatically, extracting buyer details in seconds. eKYC eliminates forged paperwork.
            </p>
          </div>

          {/* Card 3: Role-Based Access (Span 1) */}
          <div className={`reveal delay-1 ${styles.bentoCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap}><Users size={20} /></div>
              <h3 className={styles.cardTitle}>Role-Based Access</h3>
            </div>
            <p className={styles.cardDesc}>
              Give Sales, Operations, and Admins exactly the access their role needs. No more shared logins or accidentally reopened units.
            </p>
          </div>

          {/* Card 4: Payments & Financials (Span 2) */}
          <div className={`reveal delay-2 ${styles.bentoCard} ${styles.colSpan2}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap}><PieChart size={20} /></div>
              <h3 className={styles.cardTitle}>Payments & Financials</h3>
            </div>
            <p className={styles.cardDesc}>
              Stop chasing money manually. Payment plans are generated automatically tied to real construction progress. An aging dashboard flags overdue accounts at 7, 15, and 30+ days.
            </p>
            {/* Abstract visual */}
            <div className={styles.visualChart}>
              <div className={styles.chartBar} style={{ height: '40%' }} />
              <div className={styles.chartBar} style={{ height: '70%', background: 'var(--accent-base)' }} />
              <div className={styles.chartBar} style={{ height: '50%' }} />
              <div className={styles.chartBar} style={{ height: '90%' }} />
            </div>
          </div>

          {/* Card 5: Communication Log (Span 1) */}
          <div className={`reveal delay-1 ${styles.bentoCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap}><MessageCircle size={20} /></div>
              <h3 className={styles.cardTitle}>Communication Log</h3>
            </div>
            <p className={styles.cardDesc}>
              A single, centralized timeline logs every letter, receipt, and WhatsApp message sent to each buyer. Never debate what was sent.
            </p>
          </div>

          {/* Card 6: Document Engine (Span 1) */}
          <div className={`reveal delay-2 ${styles.bentoCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap}><MailOpen size={20} /></div>
              <h3 className={styles.cardTitle}>Document Engine</h3>
            </div>
            <p className={styles.cardDesc}>
              Auto-generate agreements, quotes, letters, and receipts in one click on your branded templates.
            </p>
          </div>

          {/* Card 7: Security & Data Privacy (Span 1) */}
          <div className={`reveal delay-3 ${styles.bentoCard}`}>
            <div className={styles.cardHeader}>
              <div className={styles.iconWrap}><ShieldCheck size={20} /></div>
              <h3 className={styles.cardTitle}>Government-Grade Trust</h3>
            </div>
            <p className={styles.cardDesc}>
              Hosted on secure AWS/GCP private cloud infrastructure. This is the same class of infrastructure the Government of India uses.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
