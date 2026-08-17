'use client'
import { useState } from 'react'
import { Rocket, CheckCircle2, Lock, PartyPopper } from 'lucide-react'
import styles from './DemoForm.module.css'

export default function DemoForm() {
  const [form, setForm] = useState({ name: '', company: '', phone: '', units: '' })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call — replace with actual form submission endpoint
    await new Promise(r => setTimeout(r, 1400))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="demo" className={`section ${styles.section}`}>
      <div className="container">
        <div className={styles.wrapper}>
          {/* Left side */}
          <div className={`reveal-left ${styles.left}`}>
            <div className="section-label">🚀 Get Started</div>
            <h2 className={styles.title}>
              Ready to ditch<br />the spreadsheets?
            </h2>
            <p className={styles.desc}>
              Schedule a free, personalised demo with our team. We'll walk you through Neev CMS using your actual project structure — so you leave knowing exactly how it fits your workflow.
            </p>

            <div className={styles.benefits}>
              {[
                '✅ Free 45-minute demo with a product expert',
                '✅ Customised for your project type',
                '✅ No commitment, no credit card',
                '✅ Onboarding support included',
              ].map((b, i) => (
                <div key={i} className={styles.benefit}>{b}</div>
              ))}
            </div>
          </div>

          {/* Right side — form */}
          <div className={`reveal-right ${styles.right}`}>
            {!submitted ? (
              <form id="demo-form" className={styles.form} onSubmit={handleSubmit} noValidate>
                <h3 className={styles.formTitle}>Request a Free Demo</h3>

                <div className={styles.field}>
                  <label htmlFor="demo-name">Your Name *</label>
                  <input
                    id="demo-name"
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Rajesh Mehta"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="demo-company">Company / Developer Name *</label>
                  <input
                    id="demo-company"
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Mehta Developers Pvt. Ltd."
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="demo-phone">WhatsApp / Phone Number *</label>
                  <input
                    id="demo-phone"
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    required
                  />
                </div>

                <div className={styles.field}>
                  <label htmlFor="demo-units">Number of Units Under Management *</label>
                  <select
                    id="demo-units"
                    name="units"
                    value={form.units}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>Select range</option>
                    <option value="1-50">1 – 50 units</option>
                    <option value="51-200">51 – 200 units</option>
                    <option value="201-500">201 – 500 units</option>
                    <option value="500+">500+ units</option>
                  </select>
                </div>

                <button
                  id="demo-submit-btn"
                  type="submit"
                  className={`btn btn-primary ${styles.submitBtn}`}
                  disabled={loading}
                >
                  {loading ? (
                    <><span className={styles.spinner} /> Submitting...</>
                  ) : (
                    'Schedule My Free Demo →'
                  )}
                </button>

                <p className={styles.privacy}>
                  🔒 We never share your data. No spam, ever.
                </p>
              </form>
            ) : (
              <div className={styles.success}>
                <div className={styles.successIcon}>🎉</div>
                <h3>We'll be in touch!</h3>
                <p>
                  Thank you <strong>{form.name}</strong>. Our team will reach out to you on <strong>{form.phone}</strong> within one business day to schedule your demo.
                </p>
                <div className={styles.successDivider}/>
                <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.45)' }}>
                  While you wait, check our FAQ section above if you have any questions.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
