import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Nav({ menuOpen, setMenuOpen }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (menuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const links = [
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#whyus', label: 'Why Us' },
    { href: '#process', label: 'Process' },
    { href: '#projects', label: 'Projects' },
    { href: '#video', label: 'Video' },
    { href: '#team', label: 'Team' },
    { href: '#contact', label: 'Contact', cta: true },
  ]

  return (
    <>
      <motion.nav
        className={`nav ${scrolled ? 'scrolled' : ''} ${menuOpen ? 'menu-open' : ''}`}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      >
        <a href="#" className="nav-logo" onClick={() => setMenuOpen(false)}>
          LC<span>Tech</span>
        </a>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {links.map(({ href, label, cta }, i) => (
            <motion.a
              key={href}
              href={href}
              className={cta ? 'nav-cta' : 'nav-link'}
              onClick={() => setMenuOpen(false)}
              initial={menuOpen ? { opacity: 0, x: -20 } : false}
              animate={menuOpen ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.05 * i, duration: 0.3 }}
            >
              {label}
            </motion.a>
          ))}
        </div>
        <button
          className={`nav-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
        >
          <span className="nav-toggle-line" /><span className="nav-toggle-line" /><span className="nav-toggle-line" />
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="nav-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setMenuOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
