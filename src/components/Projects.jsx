import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const featuredProject = {
  tag: 'SAAS PLATFORM',
  name: 'SchoolSync',
  desc: 'Complete school management system with gamified learning, multi-role dashboards, and real-time analytics.',
  url: 'https://school-sinc2.vercel.app',
  stats: [
    { value: '87%', label: 'engagement' },
    { value: '1,083', label: 'users' },
    { value: '162', label: 'team members' },
  ],
}

const gridProjects = [
  { abbr: 'BD', name: 'BA Dairy', url: 'https://babadairy.com', color: '#FFD700', image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400&q=80' },
  { abbr: 'PF', name: 'Pooja Furniture', url: 'https://poojafurniture.com', color: '#7c3aed', image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80' },
  { abbr: 'GW', name: 'Grow Well', url: 'https://growwell.in', color: '#059669', image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&q=80' },
  { abbr: 'MC', name: 'Maidencube', url: '#', color: '#6d28d9', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&q=80' },
  { abbr: 'MG', name: 'Mindgenome', url: '#', color: '#10b981', image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&q=80' },
  { abbr: 'MS', name: 'Mindsurve', url: '#', color: '#0d9488', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&q=80' },
  { abbr: 'NF', name: 'Nofever', url: '#', color: '#f97316', image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80' },
  { abbr: 'CF', name: 'Confess', url: '#', color: '#7c3aed', image: 'https://images.unsplash.com/photo-1557683316-973673baf926?w=400&q=80' },
]

export default function Projects() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="projects" id="projects" ref={ref}>
      <div className="projects-bg" aria-hidden />
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
      >
        <span className="section-tag">Portfolio</span>
        <h2>Projects We're <span className="accent-text">Proud Of</span></h2>
      </motion.div>
      <div className="projects-layout">
        <motion.a
          href={featuredProject.url}
          target="_blank"
          rel="noopener noreferrer"
          className="project-featured"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          whileHover={{ y: -4 }}
          whileTap={{ scale: 0.99 }}
        >
          <div className="featured-image">
            <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=800&q=80" alt="SchoolSync dashboard" loading="lazy" decoding="async" />
          </div>
          <div className="featured-dashboard">
            <div className="dashboard-stats">
              <div className="stat-item"><span className="stat-value">₹29.5M</span><span className="stat-change">+12%</span></div>
              <div className="stat-item"><span className="stat-value">₹19.3M</span><span className="stat-change">+8%</span></div>
              <div className="stat-item"><span className="stat-value">₹10.2M</span><span className="stat-change">+15%</span></div>
            </div>
            <div className="dashboard-chart" />
            <div className="dashboard-metrics">
              {featuredProject.stats.map((s, i) => (
                <span key={i} className="metric"><strong>{s.value}</strong> {s.label}</span>
              ))}
            </div>
          </div>
          <div className="featured-info">
            <span className="featured-tag">{featuredProject.tag}</span>
            <h3>{featuredProject.name}</h3>
            <p>{featuredProject.desc}</p>
          </div>
        </motion.a>
        <div className="projects-grid-small">
          {gridProjects.map((p, i) => (
            <motion.a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="project-tile"
              style={{ '--tile-color': p.color, backgroundImage: `url(${p.image})` }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.1 + i * 0.05, duration: 0.5 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
            >
              <span className="tile-overlay" />
              <span className="tile-abbr">{p.abbr}</span>
              <span className="tile-name">{p.name}</span>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  )
}
