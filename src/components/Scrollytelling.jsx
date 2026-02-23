import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export default function Scrollytelling() {
  const containerRef = useRef(null)
  const stickyRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] })

  const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0])
  const stickyY = useTransform(scrollYProgress, [0.2, 0.5], ['0%', '-25%'])
  const img1Y = useTransform(scrollYProgress, [0.35, 0.55], ['0%', '15%'])
  const img2Y = useTransform(scrollYProgress, [0.45, 0.65], ['0%', '-10%'])
  const quoteOpacity = useTransform(scrollYProgress, [0.7, 0.85], [0, 1])

  return (
    <main ref={containerRef} className="scroll-doc">
      {/* 1. Hero - massive headline as background */}
      <section className="scroll-hero">
        <motion.div
          className="scroll-hero-bg-text"
          style={{ scale: heroScale, opacity: heroOpacity }}
        >
          WE BUILD
          <br />
          <span>DIGITAL</span>
          <br />
          EXPERIENCES
        </motion.div>
        <div className="scroll-hero-content">
          <motion.p
            className="scroll-hero-tag"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            Web · App · Social · Video
          </motion.p>
          <motion.a
            href="#contact"
            className="scroll-hero-cta"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.6 }}
          >
            Start your project
          </motion.a>
        </div>
      </section>

      {/* 2. Sticky story section - content reveals on scroll */}
      <section className="scroll-sticky-wrap">
        <motion.div ref={stickyRef} className="scroll-sticky-inner" style={{ y: stickyY }}>
          <div id="about" className="scroll-sticky-content">
            <span className="scroll-label">01 — What we do</span>
            <h2 className="scroll-sticky-headline">
              Full-stack digital agency for brands that refuse to blend in.
            </h2>
            <p className="scroll-body">
              From websites to apps, social campaigns to cinematic edits. BA Dairy, Pooja Furniture, Grow Well, SchoolSync.
            </p>
          </div>
        </motion.div>
      </section>

      {/* 3. Collage - overlapping image + text */}
      <section id="services" className="scroll-collage">
        <div className="scroll-collage-inner">
          <motion.div
            className="scroll-collage-img scroll-collage-img-1"
            style={{ y: img1Y }}
          >
            <div
              className="scroll-collage-photo"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=600&q=80)' }}
            />
            <span className="scroll-collage-label">Web</span>
          </motion.div>
          <motion.div
            className="scroll-collage-img scroll-collage-img-2"
            style={{ y: img2Y }}
          >
            <div
              className="scroll-collage-photo"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&q=80)' }}
            />
            <span className="scroll-collage-label">App</span>
          </motion.div>
          <div className="scroll-collage-text">
            <span className="scroll-label">02 — Services</span>
            <h2 className="scroll-collage-headline">
              Website. App. Social. Video.
              <br />
              <span>All under one roof.</span>
            </h2>
          </div>
        </div>
      </section>

      {/* 4. Image + text storytelling block */}
      <section id="video" className="scroll-story-block">
        <div className="scroll-story-inner">
          <motion.div
            className="scroll-story-img"
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div
              className="scroll-story-photo"
              style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=800&q=80)' }}
            />
          </motion.div>
          <motion.div
            className="scroll-story-text"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="scroll-label">03 — Video</span>
            <h2 className="scroll-headline">Cinematic edits that stop the scroll.</h2>
            <p className="scroll-body">Ads, reels, brand films. Frame by frame.</p>
          </motion.div>
        </div>
      </section>

      {/* 5. Quote - fullscreen highlight */}
      <section className="scroll-quote-section">
        <motion.div className="scroll-quote-inner" style={{ opacity: quoteOpacity }}>
          <blockquote className="scroll-quote-text">
            Every brand carries a vision.
            <br />
            Our job is to give it a home.
          </blockquote>
        </motion.div>
      </section>

      {/* 6. Projects */}
      <section id="projects" className="scroll-projects-section">
        <div className="scroll-projects-inner">
          <span className="scroll-label">Selected work</span>
          <h2 className="scroll-projects-headline">SchoolSync · BA Dairy · Pooja Furniture · Grow Well</h2>
          <div className="scroll-projects-grid">
            {[
              { name: 'SchoolSync', tag: 'SAAS', url: 'https://school-sinc2.vercel.app' },
              { name: 'BA Dairy', tag: 'E-commerce', url: 'https://babadairy.com' },
              { name: 'Pooja Furniture', tag: 'E-commerce', url: 'https://poojafurniture.com' },
              { name: 'Grow Well', tag: 'EdTech', url: 'https://growwell.in' },
            ].map((p, i) => (
              <motion.a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="scroll-project-card"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <span className="scroll-project-tag">{p.tag}</span>
                <span className="scroll-project-name">{p.name}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Conclusion */}
      <section id="contact" className="scroll-ending-section">
        <motion.div
          className="scroll-ending-content"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="scroll-ending-title">Ready to build?</h2>
          <p className="scroll-ending-sub">Let's talk.</p>
          <form className="scroll-contact-form" onSubmit={(e) => e.preventDefault()}>
            <input type="text" placeholder="Your name" required />
            <input type="email" placeholder="Email" required />
            <textarea placeholder="Tell us about your project" rows={3} />
            <button type="submit">Send</button>
          </form>
        </motion.div>
      </section>

      <footer className="scroll-footer">
        <div className="scroll-footer-inner">
          <a href="#" className="scroll-footer-logo">LC<span>Tech</span></a>
          <p>Website · App · Social · Video</p>
        </div>
      </footer>
    </main>
  )
}
