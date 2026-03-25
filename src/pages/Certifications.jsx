import { motion } from 'framer-motion'
import BackToLetter from '../components/BackToLetter'
import PageTransition from '../components/PageTransition'

const certs = [
  { title: 'Salesforce Certified Agentforce Specialist', issuer: 'Salesforce', year: '2024', icon: '⚡', color: '#22d3ee', details: 'Salesforce' },
  { title: 'Infosys Springboard', issuer: 'Infosys', year: '2025', icon: '📘', color: '#5b8def', details: 'Basics of Python, Deep Learning' },
  { title: 'Introducing Generative AI with AWS', issuer: 'Amazon Web Services', year: '2024', icon: '☁️', color: '#f0b429', details: 'AWS AI/ML Services' },
  { title: 'Data Classification & Summarization Using IBM Granite', issuer: 'IBM', year: '2024', icon: '🧠', color: '#a78bfa', details: 'IBM' },
  { title: 'AWS Academy Cloud Foundations', issuer: 'Amazon Web Services', year: '2024', icon: '🏗️', color: '#f0b429', details: 'Amazon Web Services' },
  { title: 'AICTE Cloud Virtual Internship', issuer: 'AICTE', year: '—', icon: '🌐', color: '#4ecdc4', details: 'Cloud Computing & Deployment' },
  { title: 'Oracle Academy', issuer: 'Oracle', year: '2024', icon: '🔶', color: '#f472b6', details: 'Database Programming with SQL, Java Programming' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Certifications() {
  return (
    <PageTransition>
      <div style={{ minHeight: '100vh', padding: '120px 24px 100px' }}>
        <BackToLetter />
        <div style={{ maxWidth: '920px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '48px' }}>
            <p className="section-subtitle">Chapter 05</p>
            <h1 className="section-title">
              Credentials & <span className="gold-text italic">Badges</span>
            </h1>
          </motion.div>

          {/* Certs Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
            {certs.map((c, i) => (
              <motion.div
                key={i}
                custom={1 + i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="dark-card"
                style={{ position: 'relative', overflow: 'hidden', padding: '28px' }}
              >
                <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${c.color}, transparent)` }} />

                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', marginBottom: '16px' }}>
                  <div style={{ width: '48px', height: '48px', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', flexShrink: 0, background: c.color + '15', border: `1px solid ${c.color}25` }}>
                    {c.icon}
                  </div>
                  <span className="font-mono" style={{ fontSize: '11px', color: '#6a6560' }}>{c.year}</span>
                </div>

                <h3 className="font-cormorant" style={{ fontSize: '20px', fontWeight: 500, color: '#e8e4de', lineHeight: 1.3 }}>{c.title}</h3>
                <p style={{ fontSize: '13px', marginTop: '8px', fontWeight: 500, color: c.color }}>{c.issuer}</p>
                <p style={{ fontSize: '13px', marginTop: '12px', lineHeight: 1.6, color: '#6a6560' }}>{c.details}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
