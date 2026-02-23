import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    quote: 'LC Tech transformed our online presence. The website they built for us has increased our orders by 40%.',
    name: 'Rajesh Kumar',
    role: 'Founder, BA Dairy',
    location: 'Chandigarh',
    tag: 'E-commerce',
    avatar: 'RK',
    stars: 5,
  },
  {
    quote: 'Professional, responsive, and creative. They handled our furniture store launch from design to deployment flawlessly.',
    name: 'Priya Sharma',
    role: 'Owner, Pooja Furniture',
    location: 'Mohali',
    tag: 'Website Development',
    avatar: 'PS',
    stars: 5,
  },
  {
    quote: "The best digital agency we've worked with. Our students love the platform, and enrollment has doubled.",
    name: 'Amit Verma',
    role: 'Director, Grow Well',
    location: 'Kharar',
    tag: 'EdTech Platform',
    avatar: 'AV',
    stars: 5,
  },
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [active, setActive] = useState(0)

  const next = () => setActive((a) => (a + 1) % testimonials.length)
  const prev = () => setActive((a) => (a - 1 + testimonials.length) % testimonials.length)

  return (
    <section className="testimonials" id="testimonials" ref={ref}>
      <div className="testimonials-bg" aria-hidden />
      <motion.div
        className="testimonials-layout"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
      >
        <div className="testimonials-intro">
          <div className="testimonials-tag">
            <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
            </svg>
            <span>TESTIMONIALS</span>
          </div>
          <h2 className="testimonials-headline">
            What Our <span className="testimonials-accent">Clients Say</span>
          </h2>
          <p className="testimonials-desc">
            Real stories from real clients. Their experiences inspire us to continue delivering the highest quality digital solutions.
          </p>
          <div className="testimonials-nav">
            <motion.button
              className="testimonial-arrow"
              onClick={prev}
              aria-label="Previous testimonial"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="15 18 9 12 15 6"/>
              </svg>
            </motion.button>
            <div className="testimonial-dots">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  className={`dot ${i === active ? 'active' : ''}`}
                  onClick={() => setActive(i)}
                  aria-label={`View testimonial ${i + 1}`}
                />
              ))}
            </div>
            <motion.button
              className="testimonial-arrow"
              onClick={next}
              aria-label="Next testimonial"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"/>
              </svg>
            </motion.button>
          </div>
        </div>
        <div className="testimonial-card-wrap">
          <AnimatePresence mode="wait">
            <motion.article
              key={active}
              className="testimonial-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
              <span className="testimonial-quote-icon" aria-hidden>"</span>
              <blockquote className="testimonial-quote">
                {testimonials[active].quote}
              </blockquote>
              <div className="testimonial-stars">
                {[...Array(testimonials[active].stars)].map((_, i) => (
                  <motion.span
                    key={i}
                    className="star"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 + i * 0.05 }}
                  >
                    ★
                  </motion.span>
                ))}
              </div>
              <div className="testimonial-footer">
                <div className="testimonial-author">
                  <div className="author-avatar">{testimonials[active].avatar}</div>
                  <div>
                    <strong>{testimonials[active].name}</strong>
                    <span>{testimonials[active].location}</span>
                  </div>
                </div>
                <span className="testimonial-tag">{testimonials[active].tag}</span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  )
}
