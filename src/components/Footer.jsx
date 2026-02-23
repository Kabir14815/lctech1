import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const links = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#team', label: 'Team' },
  { href: '#projects', label: 'Projects' },
  { href: '#testimonials', label: 'Reviews' },
  { href: '#faq', label: 'FAQ' },
  { href: '#contact', label: 'Contact' },
]

export default function Footer() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <footer className="footer" ref={ref}>
      <motion.div
        className="footer-grid"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="footer-brand">
          <motion.a href="#" className="logo" whileHover={{ scale: 1.02 }}>LC<span>Tech</span></motion.a>
          <p>Website development, app building, social media marketing & video editing—all under one roof.</p>
        </div>
        <div className="footer-links">
          {links.map(({ href, label }, i) => (
            <motion.a
              key={href}
              href={href}
              initial={{ opacity: 0, x: -10 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ x: 4 }}
            >
              {label}
            </motion.a>
          ))}
        </div>
      </motion.div>
      <motion.div
        className="footer-bottom"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4 }}
      >
        <p>© {new Date().getFullYear()} LC Tech. All rights reserved.</p>
      </motion.div>
    </footer>
  )
}
