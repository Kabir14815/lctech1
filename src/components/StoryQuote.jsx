import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

export default function StoryQuote() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="story-quote" ref={ref}>
      <motion.blockquote
        className="story-quote-content"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 1 }}
      >
        <span className="quote-mark">"</span>
        <p>We believe great work speaks for itself. Our job is to craft experiences that are clear, impactful, and built to last—frame by frame, pixel by pixel.</p>
        <span className="quote-mark end">"</span>
      </motion.blockquote>
    </section>
  )
}
