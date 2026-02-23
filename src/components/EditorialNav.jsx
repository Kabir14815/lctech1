import { motion } from 'framer-motion'

const items = [
  { text: 'WEBSITE DEVELOPMENT', href: '#services', bg: '#2c324a' },
  { text: 'APP DEVELOPMENT', href: '#services', bg: '#3e445b' },
  { text: 'SOCIAL MEDIA MARKETING', href: '#services', bg: '#4a5068' },
  { text: 'VIDEO EDITING', href: '#video', bg: '#606b87' },
  { text: 'SCHOOLSYNC', href: '#projects', bg: '#2d3a4a' },
  { text: 'BA DAIRY', href: '#projects', bg: '#d99f2e' },
  { text: 'POOJA FURNITURE', href: '#projects', bg: '#5a4a6a' },
  { text: 'GROW WELL', href: '#projects', bg: '#2a4a3a' },
  { text: "LET'S TALK", href: '#contact', bg: '#d4d16d' },
]

export default function EditorialNav({ onItemClick }) {
  return (
    <section className="editorial-nav">
      <p className="editorial-nav-tag">What We Do</p>
      <nav className="editorial-nav-list">
        {items.map((item, i) => (
          <motion.button
            key={item.text}
            type="button"
            className="editorial-nav-link"
            onClick={() => {
              onItemClick?.(item.bg)
              document.querySelector(item.href)?.scrollIntoView({ behavior: 'smooth' })
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.5 }}
            whileHover={{ x: 8 }}
          >
            {item.text}
          </motion.button>
        ))}
      </nav>
    </section>
  )
}
