import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const features = [
  {
    title: 'End-to-End Solutions',
    desc: 'Website, app, marketing, and video—all under one roof. No juggling multiple vendors.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><rect x="8" y="8" width="32" height="32" rx="4"/><path d="M16 24h16M16 32h12"/></svg>
    ),
  },
  {
    title: 'Results-Driven',
    desc: 'We focus on metrics that matter: conversions, engagement, and growth. Data backs every decision.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><path d="M8 36V28M16 36V20M24 36V24M32 36V12M40 36V16"/><path d="M8 28l8-8 8 4 8-12 8 4"/></svg>
    ),
  },
  {
    title: 'On-Time Delivery',
    desc: 'Clear timelines and transparent communication. We respect deadlines and keep you updated.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="24" cy="24" r="18"/><path d="M24 12v12l6 6"/></svg>
    ),
  },
  {
    title: 'Dedicated Support',
    desc: 'Post-launch support, updates, and scaling. We grow with you, not just deliver and disappear.',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2"><path d="M24 4L4 14v20l20 10 20-10V14L24 4z"/><path d="M24 24v20M4 14l20 10 20-10M24 24L4 14l20 10 20-10"/></svg>
    ),
  },
]

export default function WhyUs() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="whyus" id="whyus" ref={ref}>
      <div className="whyus-bg" aria-hidden />
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">Why Choose Us</span>
        <h2>We Don't Just Build—We <span className="accent-text">Elevate</span></h2>
      </motion.div>
      <div className="whyus-grid">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            className="whyus-card"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{
              y: -4,
              transition: { type: 'spring', stiffness: 400, damping: 25 },
            }}
          >
            <motion.div className="whyus-icon" whileHover={{ scale: 1.1, rotate: 3 }}>{f.icon}</motion.div>
            <h3>{f.title}</h3>
            <p>{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
