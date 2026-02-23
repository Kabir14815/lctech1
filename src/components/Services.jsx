import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const services = [
  {
    id: 'web',
    title: 'Website Development',
    desc: 'Bespoke, high-performance websites that convert. From e-commerce to SaaS—we build platforms that scale and impress.',
    features: ['Responsive design', 'SEO optimized', 'E-commerce & WooCommerce', 'Custom CMS'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none"><path d="M8 20L32 8L56 20V44L32 56L8 44V20Z" stroke="currentColor" strokeWidth="2"/><path d="M8 20L32 32M32 32L56 20M32 32V56M32 32L8 44M32 32L56 44" stroke="currentColor" strokeWidth="1.5"/></svg>
    ),
  },
  {
    id: 'app',
    title: 'App Development',
    desc: 'iOS & Android apps users love. Native performance, intuitive UX, and seamless backend integration.',
    features: ['Native iOS & Android', 'Cross-platform (React Native)', 'Push notifications', 'API integration'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none"><rect x="12" y="8" width="40" height="48" rx="4" stroke="currentColor" strokeWidth="2"/><path d="M20 52H44" stroke="currentColor" strokeWidth="2"/><circle cx="32" cy="42" r="2" fill="currentColor"/></svg>
    ),
  },
  {
    id: 'social',
    title: 'Social Media Marketing',
    desc: 'Data-driven campaigns that build communities and ROI. Facebook, Instagram, LinkedIn—we dominate the feed.',
    features: ['Content strategy', 'Paid ads management', 'Analytics & reporting', 'Community building'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none"><path d="M12 40V24C12 18 18 12 24 12H40C46 12 52 18 52 24V40C52 46 46 52 40 52H24C18 52 12 46 12 40Z" stroke="currentColor" strokeWidth="2"/><circle cx="32" cy="32" r="8" stroke="currentColor" strokeWidth="2"/><circle cx="46" cy="22" r="2" fill="currentColor"/></svg>
    ),
  },
  {
    id: 'video',
    title: 'Video Editing',
    desc: 'Cinematic cuts for ads, reels & brand films. Professional editing that stops the scroll and drives action.',
    features: ['Ads & commercials', 'Social reels', 'Event coverage', 'Product videos'],
    icon: (
      <svg viewBox="0 0 64 64" fill="none"><path d="M8 16L24 32L8 48V16Z" stroke="currentColor" strokeWidth="2"/><rect x="24" y="12" width="32" height="40" rx="2" stroke="currentColor" strokeWidth="2"/><path d="M36 28L52 24V40L36 36V28Z" stroke="currentColor" strokeWidth="1.5"/></svg>
    ),
  },
]

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="services" id="services" ref={ref}>
      <div className="services-bg" aria-hidden />
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">Our Expertise</span>
        <h2>Services That <span className="accent-text">Deliver</span></h2>
      </motion.div>
      <div className="services-grid">
        {services.map((s, i) => (
          <motion.article
            key={s.id}
            className="service-card"
            data-service={s.id}
            custom={i}
            variants={cardVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            whileHover={{ y: -8, scale: 1.02, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
            transition={{ duration: 0.4 }}
          >
            <div className="card-glow" />
            <motion.div className="card-icon" whileHover={{ scale: 1.15, rotate: 5 }}>{s.icon}</motion.div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            {s.features && (
              <ul className="service-features">
                {s.features.map((f, j) => (
                  <motion.li
                    key={j}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.1 + j * 0.05 }}
                  >
                    {f}
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  )
}
