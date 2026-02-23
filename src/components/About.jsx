import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const highlights = [
  { value: '5+', label: 'Years Experience' },
  { value: '50+', label: 'Happy Clients' },
  { value: '150+', label: 'Projects Delivered' },
]

export default function About() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="about" id="about" ref={ref}>
      <div className="about-grid">
        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: -40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="section-tag">Who We Are</span>
          <h2>We Build Experiences Brands <span className="accent-text">Are Remembered For</span></h2>
          <p>
            We began with a simple belief: digital experiences should feel as rich and layered 
            as the brands they represent.
          </p>
          <p>
            We're craftsmen—web builders, app developers, marketers. Today we're the architects 
            behind projects that span dairy farms and furniture showrooms, classrooms and corporate boards. 
            Each build is different. Each pixel matters. Each launch is the moment your vision reaches the world.
          </p>
          <div className="about-highlights">
            {highlights.map((h, i) => (
              <motion.div
                key={h.label}
                className="highlight"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <span className="highlight-value">{h.value}</span>
                <span className="highlight-label">{h.label}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="about-visual"
          initial={{ opacity: 0, x: 40 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            className="about-img-wrap"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            whileHover={{ scale: 1.02 }}
          >
            <img src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80" alt="Our team at work" loading="lazy" decoding="async" />
          </motion.div>
          {[
            { cls: 'about-card-1', label: 'Web & App', stat: '150+' },
            { cls: 'about-card-2', label: 'Video Edits', stat: '500+' },
            { cls: 'about-card-3', label: 'Social Campaigns', stat: '200+' },
          ].map((card, i) => (
            <motion.div
              key={card.cls}
              className={`about-card ${card.cls}`}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5 + i * 0.1, duration: 0.6 }}
              whileHover={{ y: -4, transition: { type: 'spring', stiffness: 400, damping: 25 } }}
            >
              <span>{card.label}</span>
              <span className="card-stat">{card.stat}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
