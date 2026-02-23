import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'How long does a typical website project take?',
    a: 'Most websites take 4–8 weeks from kickoff to launch, depending on scope. E-commerce and custom apps may take 8–12 weeks.',
  },
  {
    q: 'Do you offer post-launch support?',
    a: 'Yes. We provide 30 days of free support after launch, plus optional monthly retainers for updates, hosting, and maintenance.',
  },
  {
    q: 'Can you work with our existing design or brand?',
    a: 'Absolutely. We can build from your brand guidelines, or create a fresh design. We\'re flexible and collaborative.',
  },
  {
    q: 'What\'s included in social media marketing?',
    a: 'Content creation, scheduling, ad management, analytics, and strategy. We tailor packages to your goals and budget.',
  },
  {
    q: 'Do you handle video editing for social media?',
    a: 'Yes. Reels, ads, product videos, event coverage—we edit for all platforms. Send us raw footage and we\'ll deliver polished cuts.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState(null)

  return (
    <section className="faq" id="faq">
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">FAQ</span>
        <h2>Common <span className="accent-text">Questions</span></h2>
      </motion.div>
      <div className="faq-list">
        {faqs.map((faq, i) => (
          <motion.div
            key={i}
            className={`faq-item ${open === i ? 'open' : ''}`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
          >
            <button
              className="faq-question"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span>{faq.q}</span>
              <motion.span
                className="faq-icon"
                animate={{ rotate: open === i ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1l5 5 5-5" stroke="currentColor" strokeWidth="2"/></svg>
              </motion.span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  className="faq-answer"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <p>{faq.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
