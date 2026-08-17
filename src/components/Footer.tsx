'use client'
import Image from 'next/image'
import { Mail, Phone, MessageCircle } from 'lucide-react'
import styles from './Footer.module.css'

export default function Footer() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })

  return (
    <footer className={styles.footer}>
      <div className={styles.finalCta}>
        <div className="container">
          <div className={styles.finalCtaContent}>
            <h2 className={styles.finalCtaTitle}>Ready to ditch the spreadsheets?</h2>
            <p className={styles.finalCtaDesc}>
              Join developers across Maharashtra who've automated their entire payment & communication workflow.
            </p>
            <button
              id="footer-demo-btn"
              className={`btn btn-primary ${styles.finalCtaBtn}`}
              onClick={() => scrollTo('demo')}
            >
              Schedule Your Free Demo →
            </button>
          </div>
        </div>
      </div>

      <div className={styles.footerMain}>
        <div className="container">
          <div className={styles.footerGrid}>
            {/* Brand */}
            <div className={styles.brand}>
              <div className={styles.logoMark}>
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <rect width="28" height="28" rx="6" fill="url(#fLogoGrad)"/>
                  <path d="M6 22L6 8L11 8L14 13L17 8L22 8L22 22L18 22L18 14L14 20L10 14L10 22L6 22Z" fill="white"/>
                  <defs>
                    <linearGradient id="fLogoGrad" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#6b7280"/>
                      <stop offset="1" stopColor="#4b5563"/>
                    </linearGradient>
                  </defs>
                </svg>
                <span className={styles.logoText}>Neev<span className={styles.logoCms}>CMS</span></span>
              </div>
              <p className={styles.tagline}>
                The all-in-one CRM for Indian real estate developers. From foundation to possession.
              </p>
              <div className={styles.social}>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" id="footer-linkedin" aria-label="LinkedIn">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z"/>
                    <circle cx="4" cy="4" r="2"/>
                  </svg>
                </a>
              </div>
            </div>

            {/* Product */}
            <div className={styles.col}>
              <div className={styles.colTitle}>Product</div>
              <ul>
                <li><button onClick={() => scrollTo('features')}>Features</button></li>
                <li><button onClick={() => scrollTo('how-it-works')}>How It Works</button></li>
                <li><button onClick={() => scrollTo('pricing')}>Pricing</button></li>
                <li><button onClick={() => scrollTo('faq')}>FAQ</button></li>
              </ul>
            </div>

            {/* Contact */}
            <div className={styles.col}>
              <div className={styles.colTitle}>Contact</div>
              <ul>
                <li>
                  <a href="mailto:contact@neevcms.in" id="footer-email">
                    <Mail size={16} /> contact@neevcms.in
                  </a>
                </li>
                <li>
                  <a href="tel:+919800000000" id="footer-phone">
                    <Phone size={16} /> +91 98XXX XXXXX
                  </a>
                </li>
                <li>
                  <a href="https://wa.me/919800000000" target="_blank" rel="noopener noreferrer" id="footer-whatsapp">
                    <MessageCircle size={16} /> WhatsApp Us
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className={styles.bottom}>
            <p>© 2026 Neev Technologies. All rights reserved.</p>
            <p className={styles.bottomRight}>Built for Indian Real Estate</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
