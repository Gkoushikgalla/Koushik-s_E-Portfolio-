import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiLinkedin, FiGithub, FiSend } from 'react-icons/fi'
import BackToLetter from '../components/BackToLetter'
import PageTransition from '../components/PageTransition'

const contactItems = [
  { icon: FiMail, label: 'Email', value: 'gkoushikgalla@gmail.com', href: 'mailto:gkoushikgalla@gmail.com', color: '#5b8def' },
  { icon: FiPhone, label: 'Phone', value: '+91 9515902088', href: 'tel:+919515902088', color: '#4ecdc4' },
  { icon: FiLinkedin, label: 'LinkedIn', value: 'gnana-sri-koushik-galla', href: 'https://www.linkedin.com/in/gnana-sri-koushik-galla', color: '#5b8def' },
  { icon: FiGithub, label: 'GitHub', value: 'Gkoushikgalla', href: 'https://github.com/Gkoushikgalla', color: '#e8e4de' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    setForm({ name: '', email: '', message: '' })
  }

  const inputStyle = {
    width: '100%',
    borderRadius: '12px',
    padding: '14px 18px',
    fontSize: '14px',
    outline: 'none',
    background: '#1a1a1a',
    border: '1px solid #2a2a2a',
    color: '#e8e4de',
    transition: 'border-color 0.3s ease',
  }

  return (
    <PageTransition>
      <div style={{ minHeight: '100vh', padding: '120px 24px 100px' }}>
        <BackToLetter />
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '48px' }}>
            <p className="section-subtitle">Chapter 06</p>
            <h1 className="section-title">
              Let's <span className="gold-text italic">Connect</span>
            </h1>
          </motion.div>

          {/* Contact Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '16px', marginBottom: '36px' }}>
            {contactItems.map((c, i) => (
              <motion.a
                key={i}
                href={c.href}
                target={c.label === 'LinkedIn' || c.label === 'GitHub' ? '_blank' : undefined}
                rel={c.label === 'LinkedIn' || c.label === 'GitHub' ? 'noopener noreferrer' : undefined}
                custom={1 + i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="dark-card"
                style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '22px 24px', cursor: 'pointer', textDecoration: 'none' }}
              >
                <div
                  style={{ width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: c.color + '15', border: `1px solid ${c.color}25` }}
                >
                  <c.icon size={20} style={{ color: c.color }} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <p className="font-mono" style={{ fontSize: '11px', letterSpacing: '1px', textTransform: 'uppercase', marginBottom: '4px', color: '#6a6560' }}>{c.label}</p>
                  <p style={{ fontSize: '14px', fontWeight: 500, color: '#e8e4de', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {c.value}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            custom={5}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="dark-card"
            style={{ padding: '36px', textAlign: 'center', marginBottom: '36px' }}
          >
            <p className="font-cormorant gold-text" style={{ fontSize: '24px', fontWeight: 300 }}>
              Let's build something impactful together.
            </p>
            <p style={{ marginTop: '12px', fontSize: '14px', color: '#6a6560' }}>
              Always open to collaborations, innovative projects, and new opportunities.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div
            custom={6}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="dark-card"
            style={{ padding: '36px' }}
          >
            <h3 className="font-cormorant" style={{ fontSize: '22px', fontWeight: 500, color: '#e8e4de', marginBottom: '28px' }}>Send a Message</h3>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 500, color: '#9a9590' }} htmlFor="contact-name">Name</label>
                  <input
                    id="contact-name"
                    type="text"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                    style={inputStyle}
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 500, color: '#9a9590' }} htmlFor="contact-email">Email</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    required
                    style={inputStyle}
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '8px', fontSize: '13px', fontWeight: 500, color: '#9a9590' }} htmlFor="contact-message">Message</label>
                <textarea
                  id="contact-message"
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  rows={5}
                  style={{ ...inputStyle, resize: 'none' }}
                  placeholder="Tell me about your idea..."
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  width: '100%',
                  borderRadius: '12px',
                  padding: '16px 24px',
                  fontSize: '14px',
                  fontWeight: 500,
                  cursor: 'pointer',
                  border: 'none',
                  background: 'linear-gradient(135deg, #c9a96e, #a88b52)',
                  color: '#0a0a0a',
                  boxShadow: '0 4px 16px rgba(201,169,110,0.25)',
                }}
              >
                {sent ? '✓ Message Sent' : <>Send Message <FiSend style={{ display: 'inline', marginLeft: '8px' }} size={14} /></>}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
