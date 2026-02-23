import { useState } from 'react'
import { motion } from 'framer-motion'

const contactInfo = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    ),
    label: 'Call',
    value: '+91 9306110677',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
    ),
    label: 'Email',
    value: 'info@lctech.co.in',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
    ),
    label: 'Work Time',
    value: 'Mon - Fri 9 AM - 6 PM',
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    label: 'Address',
    value: 'Near Bus Stand, Comrade Josh Road, Opp. Aar Kay Book Depot, Kharar, Mohali, Punjab, India',
  },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  return (
    <section className="contact-us" id="contact">
      <div className="cta-bg" aria-hidden />
      <motion.div
        className="contact-container"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="contact-info-panel">
          <h3 className="contact-info-title">Contact Info</h3>
          <ul className="contact-info-list">
            {contactInfo.map((item, i) => (
              <motion.li
                key={i}
                className="contact-info-item"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ x: 4 }}
              >
                <span className="contact-info-icon">{item.icon}</span>
                <div>
                  <span className="contact-info-label">{item.label}</span>
                  <span className="contact-info-value">{item.value}</span>
                </div>
              </motion.li>
            ))}
          </ul>
        </div>
        <div className="contact-form-panel">
          <h3 className="contact-form-title">For Any Inquiry</h3>
          <form className="contact-form-inquiry" onSubmit={handleSubmit}>
            <div className="contact-form-row">
              <div className="contact-form-field">
                <input type="text" placeholder="Name" required />
              </div>
              <div className="contact-form-field">
                <input type="email" placeholder="Email Address" required />
              </div>
            </div>
            <div className="contact-form-field">
              <input type="tel" placeholder="Contact" />
            </div>
            <div className="contact-form-field">
              <textarea placeholder="Write your message here..." rows={4} required />
            </div>
            <motion.button
              type="submit"
              className="contact-send-btn"
              disabled={submitted}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? 'Sent ✓' : 'Send'}
            </motion.button>
          </form>
        </div>
      </motion.div>
      <div className="contact-map-wrap">
        <motion.a
          href="https://www.google.com/maps/place/Kharar,+Punjab"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-map-link"
          whileHover={{ x: 4 }}
          whileTap={{ scale: 0.98 }}
        >
          Open in Google Maps →
        </motion.a>
      </div>
    </section>
  )
}
