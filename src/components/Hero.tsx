'use client'

import { ChevronRight } from 'lucide-react'
import styles from './Hero.module.css'

const floors = [
  { label: 'F5', units: [{ id: 'A-501', type: '2BHK', status: 'booked' }, { id: 'A-502', type: '3BHK', status: 'available' }] },
  { label: 'F4', units: [{ id: 'A-401', type: '2BHK', status: 'booked' }, { id: 'A-402', type: '3BHK', status: 'available' }] },
  { label: 'F3', units: [{ id: 'A-301', type: '2BHK', status: 'available' }, { id: 'A-302', type: '3BHK', status: 'available' }] },
  { label: 'F2', units: [{ id: 'A-201', type: '2BHK', status: 'available' }, { id: 'A-202', type: '3BHK', status: 'available' }] },
  { label: 'F1', units: [{ id: 'A-101', type: '2BHK', status: 'booked' }, { id: 'A-102', type: '3BHK', status: 'available' }] },
]

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="hero" className={styles.hero}>
      <div className={`container ${styles.content}`}>
        <div className={`reveal ${styles.badgeWrapper}`}>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            <span>Neev CMS is now available</span>
            <ChevronRight className={styles.badgeIcon} size={14} />
          </div>
        </div>

        <h1 className={`reveal delay-1 ${styles.headline}`}>
          Real estate operations,<br />
          <span className={styles.highlight}>engineered for scale.</span>
        </h1>

        <p className={`reveal delay-2 ${styles.subheadline}`}>
          Automate demand letters, track payments, and manage buyers from booking to possession. 
          A sophisticated CRM built specifically for Indian real estate developers.
        </p>

        <div className={`reveal delay-3 ${styles.ctas}`}>
          <button className="btn btn-primary" onClick={() => scrollTo('demo')}>
            Start your free demo
          </button>
          <button className={`btn btn-secondary ${styles.secondaryBtn}`} onClick={() => scrollTo('features')}>
            Explore the platform
          </button>
        </div>
      </div>

      {/* Building View Mockup */}
      <div className={`container ${styles.mockupContainer}`}>
        <div className={`reveal delay-3 ${styles.mockup}`}>
          <div className={styles.mockupHeader}>
            <div className={styles.mockupTabs}>
              <div className={`${styles.mockupTab} ${styles.mockupTabActive}`}>Wing A</div>
              <div className={styles.mockupTab}>All Types</div>
              <div className={styles.mockupTab}>All Status</div>
            </div>
          </div>
          <div className={styles.mockupBody}>
            <div className={styles.buildingGrid}>
              {floors.map((floor) =>
                floor.units.map((unit) => (
                  <div 
                    key={unit.id}
                    className={`${styles.hex} ${styles[`hex_${unit.status}`]}`}
                  >
                    <div className={styles.hexContent}>
                      <span className={styles.unitId}>{unit.id}</span>
                      <span className={styles.unitType}>{unit.type}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className={styles.legend}>
              <div className={styles.legendItem}><span className={styles.legendDot} style={{background: '#10B981'}}/> Available</div>
              <div className={styles.legendItem}><span className={styles.legendDot} style={{background: '#F59E0B'}}/> Booked</div>
              <div className={styles.legendItem}><span className={styles.legendDot} style={{background: '#3B82F6'}}/> Agreement</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
