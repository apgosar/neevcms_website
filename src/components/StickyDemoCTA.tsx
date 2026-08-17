'use client'

import { useEffect, useState } from 'react'
import styles from './StickyDemoCTA.module.css'

export default function StickyDemoCTA() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 600)
    }
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const scrollToDemo = () =>
    document.getElementById('demo')?.scrollIntoView({ behavior: 'smooth' })

  return (
    <div className={`${styles.wrap} ${show ? styles.visible : ''}`}>
      <button
        id="sticky-demo-btn"
        className={`btn btn-primary ${styles.btn}`}
        onClick={scrollToDemo}
      >
        Request a Demo →
      </button>
    </div>
  )
}
