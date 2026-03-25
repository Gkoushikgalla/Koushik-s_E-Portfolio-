import { motion } from 'framer-motion'
import BackToLetter from '../components/BackToLetter'
import PageTransition from '../components/PageTransition'
import profileImg from '../assets/profile.jpg'

const education = [
  {
    degree: 'B.Tech in Computer Science & Engineering',
    institution: 'BV Raju Institute of Technology (BVRIT)',
    location: 'Hyderabad, India',
    period: '2022 – 2026 (Expected)',
    highlight: true,
  },
  {
    degree: 'Intermediate (MPC)',
    institution: 'VINJEE Junior College',
    location: 'Hyderabad, India',
    period: 'Passed: 2022',
  },
  {
    degree: 'Secondary Education (10th)',
    institution: 'Wisewood International School',
    location: 'Gudivada, Vijayawada',
    period: 'Passed: 2020',
  },
]

const interests = [
  { icon: '🤖', label: 'Artificial Intelligence' },
  { icon: '☁️', label: 'Cloud Computing' },
  { icon: '⚡', label: 'Salesforce Ecosystem' },
  { icon: '🌐', label: 'Full-Stack Development' },
  { icon: '📊', label: 'Data Science' },
  { icon: '☕', label: 'Black Coffee' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }),
}

export default function About() {
  return (
    <PageTransition>
      <div style={{ minHeight: '100vh', padding: '120px 24px 100px' }}>
        <BackToLetter />
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '48px' }}>
            <p className="section-subtitle">Chapter 01</p>
            <h1 className="section-title">
              The Story <span className="gold-text italic">So Far</span>
            </h1>
          </motion.div>

          {/* Profile + Intro */}
          <motion.div
            custom={1} variants={fadeUp} initial="hidden" animate="visible"
            className="dark-card"
            style={{ padding: '40px', marginBottom: '64px', display: 'flex', flexDirection: 'column', gap: '32px' }}
          >
            <div style={{ display: 'flex', flexDirection: 'row', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
              {/* Photo */}
              <div className="relative shrink-0" style={{ alignSelf: 'flex-start' }}>
                <div style={{ width: '160px', height: '160px', borderRadius: '50%', overflow: 'hidden', border: '2px solid #2a2a2a' }}>
                  <img src={profileImg} alt="Gnana Sri Koushik Galla" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ position: 'absolute', bottom: '-4px', right: '-4px', width: '20px', height: '20px', borderRadius: '50%', background: '#4ecdc4', border: '3px solid #0a0a0a' }} />
              </div>

              {/* Bio */}
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px', fontSize: '15px', lineHeight: '1.9', color: '#9a9590', minWidth: '280px' }}>
                <p>
                  I'm <strong style={{ color: '#e8e4de' }}>Gnana Sri Koushik Galla</strong> — a Computer Science student
                  at BVRIT, Hyderabad, driven by curiosity and a love for building things that matter. My journey started
                  with a simple "what if?" and has grown into a deep passion for creating intelligent, scalable systems.
                </p>
                <p>
                  Today, I'm actively exploring <span style={{ color: '#c9a96e' }}>Salesforce</span>,{' '}
                  <span style={{ color: '#5b8def' }}>AWS Cloud</span>, and{' '}
                  <span style={{ color: '#4ecdc4' }}>AI/ML</span> — bridging business logic with cutting-edge technology.
                  I believe in clean, purposeful code and products that genuinely make a difference.
                </p>
                <p>
                  When I'm not coding, you'll find me diving into tech blogs, experimenting with new frameworks,
                  or fueling the next build with a strong cup of <strong style={{ color: '#e8e4de' }}>black coffee</strong>. ☕
                </p>
              </div>
            </div>
          </motion.div>

          {/* Education */}
          <motion.div custom={2} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '72px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                <span style={{ fontSize: '20px' }}>📚</span>
              </div>
              <h2 className="font-cormorant" style={{ fontSize: '28px', fontWeight: 300, color: '#e8e4de' }}>Education</h2>
            </div>

            <div style={{ position: 'relative', paddingLeft: '48px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              <div className="timeline-line" />
              {education.map((e, i) => (
                <motion.div
                  key={i}
                  custom={3 + i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  style={{ position: 'relative' }}
                >
                  <div className="timeline-dot" />
                  <div className="dark-card" style={{ padding: '24px 28px' }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
                      <span className="font-mono" style={{ fontSize: '12px', letterSpacing: '1px', color: '#c9a96e' }}>{e.period}</span>
                      {e.location && (
                        <span style={{ fontSize: '12px', color: '#6a6560' }}>· {e.location}</span>
                      )}
                    </div>
                    <h3 className="font-cormorant" style={{ fontSize: '20px', fontWeight: 500, color: '#e8e4de' }}>{e.degree}</h3>
                    <p style={{ fontSize: '14px', color: '#6a6560', marginTop: '8px' }}>{e.institution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Interests */}
          <motion.div custom={6} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '48px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '32px' }}>
              <div style={{ width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1a1a1a', border: '1px solid #2a2a2a' }}>
                <span style={{ fontSize: '20px' }}>✨</span>
              </div>
              <h2 className="font-cormorant" style={{ fontSize: '28px', fontWeight: 300, color: '#e8e4de' }}>What Excites Me</h2>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '16px' }}>
              {interests.map((item, i) => (
                <motion.div
                  key={i}
                  custom={7 + i}
                  variants={fadeUp}
                  initial="hidden"
                  animate="visible"
                  className="dark-card"
                  style={{ display: 'flex', alignItems: 'center', gap: '16px', padding: '20px 24px' }}
                >
                  <span style={{ fontSize: '24px' }}>{item.icon}</span>
                  <span style={{ fontSize: '14px', fontWeight: 500, color: '#e8e4de' }}>{item.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </PageTransition>
  )
}
