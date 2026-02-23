import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  visible: (i = 1) => ({
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 * i },
  }),
}

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
}

export default function Hero() {
  return (
    <header className="hero">
      <div className="hero-bg" aria-hidden />
      <div className="hero-spotlight" aria-hidden />
      <div className="hero-dust" aria-hidden />
      <motion.div
        className="hero-badge"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
      >
        <span className="badge-dot" />
        Web · App · Social · Video
      </motion.div>
      <motion.h1
        className="hero-title"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.span className="line" variants={item}>Your Brand</motion.span>
        <motion.span className="line accent" variants={item}>Deserves</motion.span>
        <motion.span className="line accent" variants={item}>More</motion.span>
      </motion.h1>
      <motion.p
        className="hero-subtitle"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8 }}
      >
        We craft digital experiences that don't just exist—they resonate.
        From the first pixel to the last frame, we bring your vision to life.
      </motion.p>
      <motion.div
        className="hero-cta"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.8 }}
      >
        <a href="#contact" className="btn btn-primary">Start Your Project</a>
        <a href="#projects" className="btn btn-ghost">View Our Work</a>
      </motion.div>
    </header>
  )
}
