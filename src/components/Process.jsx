import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const steps = [
  {
    num: '01',
    title: 'Discovery & Research',
    desc: 'We dig into your world—vision, audience, context. Research and strategy before a single pixel is placed.',
    icon: '🔍',
  },
  {
    num: '02',
    title: 'Design & Prototype',
    desc: "Wireframes and mockups. You see exactly what we'll build before a single line of code.",
    icon: '✏️',
  },
  {
    num: '03',
    title: 'Production & Build',
    desc: 'Clean code, best practices, rigorous testing. We build fast, scalable solutions that stand the test of time.',
    icon: '⚡',
  },
  {
    num: '04',
    title: 'Release & Evolution',
    desc: 'Premiere. Deployment, training, ongoing support. Every great documentary gets sequels.',
    icon: '🚀',
  },
]

export default function Process() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="process" id="process" ref={ref}>
      <div className="process-bg" aria-hidden />
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">How We Work</span>
        <h2>From Idea to <span className="accent-text">Launch</span></h2>
        <p className="section-desc">A proven process that keeps you in the loop at every step.</p>
      </motion.div>
      <div className="process-timeline">
        {steps.map((step, i) => (
          <motion.div
            key={step.num}
            className="process-step"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.15, duration: 0.6 }}
          >
            <motion.div
              className="step-number"
              whileHover={{ scale: 1.1, rotate: 5 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {step.num}
            </motion.div>
            <motion.div
              className="step-content"
              initial={{ opacity: 0, x: 20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: i * 0.15 + 0.2, duration: 0.5 }}
              whileHover={{ x: 4 }}
            >
              <motion.span className="step-icon" whileHover={{ scale: 1.2 }}>{step.icon}</motion.span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </motion.div>
            {i < steps.length - 1 && (
              <div className="step-connector" aria-hidden />
            )}
          </motion.div>
        ))}
      </div>
    </section>
  )
}
