import { motion } from 'framer-motion'
import { FiCheckCircle } from 'react-icons/fi'
import BackToLetter from '../components/BackToLetter'
import PageTransition from '../components/PageTransition'

const experiences = [
  {
    role: 'Tech Strategy Intern',
    company: 'Sentiantal Private Limited',
    location: 'Hyderabad, India (Hybrid)',
    period: 'June 2026 – Present',
    description: 'Working in the Strategy & Innovation department, focusing on technology strategy, product development, market research, and strategic planning.',
    responsibilities: [
      'Conduct research on emerging technologies, industry trends, and competitive landscapes to evaluate new opportunities',
      'Support product roadmap planning, feature prioritization, and technology adoption impact analysis',
      'Identify potential market opportunities, strategic partnerships, and support customer discovery and business outreach',
      'Coordinate cross-functional projects involving technology, product, and business teams to track milestones and prepare performance analyses',
    ],
    techUsed: ['Technology Strategy', 'Product Roadmap', 'Market Research', 'Strategic Planning', 'Cross-Functional Coordination'],
  },
  {
    role: 'Software Development Intern',
    company: 'Pragament Tech Solutions Private Limited',
    location: 'Hyderabad, Telangana, India',
    period: 'March 2025 – August 2025',
    description: 'Developed and maintained full-stack educational web applications using Python (Flask) and MongoDB in an agile startup environment.',
    responsibilities: [
      'Collaborated with cross-functional teams to implement features and optimize application performance',
      'Designed and integrated RESTful APIs to enhance application functionality and user experience',
      'Participated in code reviews and agile ceremonies, contributing to improved team productivity and code quality',
      'Developed and maintained full-stack educational web applications using Python (Flask) and MongoDB',
    ],
    techUsed: ['Python', 'Flask', 'MongoDB', 'REST APIs', 'Git', 'Agile'],
  }
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Experience() {
  return (
    <PageTransition>
      <div style={{ minHeight: '100vh', padding: '120px 24px 100px' }}>
        <BackToLetter />
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '48px' }}>
            <p className="section-subtitle">Chapter 04</p>
            <h1 className="section-title">
              Professional <span className="gold-text italic">Journey</span>
            </h1>
          </motion.div>

          {/* Experience Cards List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
            {experiences.map((exp, expIdx) => (
              <motion.div
                key={expIdx}
                custom={1 + expIdx * 2}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="dark-card"
                style={{ overflow: 'hidden' }}
              >
                {/* Gold accent line */}
                <div style={{ height: '2px', width: '100%', background: 'linear-gradient(90deg, #c9a96e, #a88b52, transparent)' }} />

                {/* Header */}
                <div style={{ padding: '32px 36px', borderBottom: '1px solid #2a2a2a', background: '#111111' }}>
                  <span
                    className="font-mono"
                    style={{ display: 'inline-block', fontSize: '12px', letterSpacing: '1px', padding: '6px 14px', borderRadius: '999px', marginBottom: '16px', background: '#c9a96e15', color: '#c9a96e' }}
                  >
                    {exp.period.includes('Present') ? 'Current Internship' : 'Internship'}
                  </span>
                  <h3 className="font-cormorant" style={{ fontSize: '28px', fontWeight: 500, color: '#e8e4de' }}>{exp.role}</h3>
                  <p style={{ fontSize: '16px', fontWeight: 500, marginTop: '8px', color: '#c9a96e' }}>{exp.company}</p>
                  <div style={{ marginTop: '16px', display: 'flex', flexWrap: 'wrap', gap: '20px', fontSize: '14px', color: '#6a6560' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>📅 {exp.period}</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>📍 {exp.location}</span>
                  </div>
                </div>

                {/* Body */}
                <div style={{ padding: '36px', display: 'flex', flexDirection: 'column', gap: '36px' }}>
                  <p style={{ fontSize: '15px', lineHeight: 1.9, color: '#9a9590' }}>{exp.description}</p>

                  {/* Responsibilities */}
                  <div>
                    <h4 className="font-mono" style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px', color: '#c9a96e' }}>
                      <span style={{ width: '24px', height: '1px', borderRadius: '999px', background: '#c9a96e' }} />
                      Key Contributions
                    </h4>
                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '16px', listStyle: 'none' }}>
                      {exp.responsibilities.map((r, i) => (
                        <motion.li
                          key={i}
                          custom={2 + expIdx * 2 + i}
                          variants={fadeUp}
                          initial="hidden"
                          animate="visible"
                          style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '14px', lineHeight: 1.9, color: '#9a9590' }}
                        >
                          <FiCheckCircle style={{ marginTop: '4px', flexShrink: 0, color: '#4ecdc4' }} size={16} />
                          {r}
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech */}
                  <div>
                    <h4 className="font-mono" style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '12px', color: '#c9a96e' }}>
                      <span style={{ width: '24px', height: '1px', borderRadius: '999px', background: '#c9a96e' }} />
                      Core Focus Areas
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                      {exp.techUsed.map((t) => (
                        <span
                          key={t}
                          style={{ fontSize: '13px', padding: '8px 18px', borderRadius: '10px', fontWeight: 500, background: '#1a1a1a', color: '#e8e4de', border: '1px solid #2a2a2a' }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
