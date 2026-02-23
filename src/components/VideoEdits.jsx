import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

// Placeholder items - replace with real video thumbnails/embeds
const videos = [
  { id: 1, title: 'Brand Film', category: 'Commercial', thumb: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=225&fit=crop' },
  { id: 2, title: 'Social Reel', category: 'Instagram', thumb: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=400&h=225&fit=crop' },
  { id: 3, title: 'Product Ad', category: 'E-commerce', thumb: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=225&fit=crop' },
  { id: 4, title: 'Event Coverage', category: 'Corporate', thumb: 'https://images.unsplash.com/photo-1492691523699-8d4451b0f263?w=400&h=225&fit=crop' },
]

export default function VideoEdits() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="video-edits" id="video" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">Video</span>
        <h2>Cinematic <span className="accent-text">Edits</span></h2>
        <p className="section-desc">Professional video editing for ads, reels, and brand films.</p>
      </motion.div>
      <div className="video-grid">
        {videos.map((v, i) => (
          <motion.div
            key={v.id}
            className="video-card"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6, type: 'spring', stiffness: 100 }}
            whileHover={{ scale: 1.03, y: -6, transition: { type: 'spring', stiffness: 300, damping: 20 } }}
          >
            <div className="video-thumb">
              <motion.img
                src={v.thumb}
                alt={v.title}
                loading="lazy"
                decoding="async"
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.4 }}
              />
              <div className="video-play">
                <svg viewBox="0 0 64 64" fill="currentColor"><path d="M24 16v32l24-16-24-16z"/></svg>
              </div>
              <span className="video-category">{v.category}</span>
            </div>
            <h4>{v.title}</h4>
          </motion.div>
        ))}
      </div>
      <motion.p
        className="video-more"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      >
        More video edits coming soon. <a href="#contact">Get in touch</a> to see our full reel.
      </motion.p>
    </section>
  )
}
