import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: 150, suffix: '', label: 'Projects Delivered' },
  { value: 98, suffix: '%', label: 'Client Retention' },
  { value: 12, suffix: 'M+', label: 'Impressions Generated' },
]

function AnimatedNumber({ value, suffix }) {
  return (
    <motion.span
      className="stat-num"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      {value}{suffix}
    </motion.span>
  )
}

export default function Stats() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="stats" ref={ref}>
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          className="stat"
          initial={{ opacity: 0, y: 30, scale: 0.9 }}
          animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: i * 0.15, duration: 0.7, type: 'spring', stiffness: 100, damping: 15 }}
          whileHover={{ scale: 1.05 }}
        >
          <span className="stat-num" data-value={s.value}>{s.value}</span>
          <span className="stat-suffix">{s.suffix}</span>
          <span className="stat-label">{s.label}</span>
        </motion.div>
      ))}
    </section>
  )
}
