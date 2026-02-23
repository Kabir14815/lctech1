import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const team = [
  { name: 'Kabir', role: 'CEO', bio: 'Leading LC Tech with vision and strategy for digital excellence.', linkedin: '#' },
  { name: 'Harshit', role: 'CMO', bio: 'Driving brand growth and marketing strategies.', linkedin: '#' },
  { name: 'Dheeraj', role: 'CTO', bio: 'Building robust tech solutions that scale.', linkedin: '#' },
  { name: 'NAMAN', role: 'Graphics', bio: 'Creating stunning visual designs that bring brands to life.', linkedin: '#' },
]

export default function Team() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="team" id="team" ref={ref}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">The People Behind LC Tech</span>
        <h2>Meet Our <span className="accent-text">Team</span></h2>
        <p className="section-desc">Designers, developers, and strategists united by a love for great digital experiences.</p>
      </motion.div>
      <div className="team-grid">
        {team.map((member, i) => (
          <motion.article
            key={member.name}
            className="team-card"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            whileHover={{ y: -8 }}
          >
            <div className="team-card-content">
              <h3>{member.name}</h3>
              <span className="team-role">{member.role}</span>
              <p>{member.bio}</p>
              <a href={member.linkedin} className="team-link" aria-label={`${member.name} on LinkedIn`}>
                <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </motion.article>
        ))}
      </div>
      <motion.div
        className="team-cta"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.5 }}
      >
        <p>Want to join us? <a href="#contact">We're always looking for talent.</a></p>
      </motion.div>
    </section>
  )
}
