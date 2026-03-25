import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import BackToLetter from '../components/BackToLetter'
import PageTransition from '../components/PageTransition'

const projects = [
  {
    id: 1,
    title: 'BookGenius',
    subtitle: 'Reading Exploration Platform',
    badge: 'IEEE Published · Full-Stack',
    tech: ['Python', 'Flask', 'MongoDB', 'REST APIs'],
    color: '#5b8def',
    story: {
      context: 'In an era of information overload, readers struggle to discover books that truly match their interests. Traditional recommendation systems feel impersonal and limited.',
      challenge: 'Build a comprehensive full-stack web application for book discovery and reading management — one that feels personal, not algorithmic.',
      approach: [
        'Implemented user authentication, book catalog management, and personalized recommendation features',
        'Designed scalable database schema in MongoDB to handle user data and book information efficiently',
        'Built a responsive frontend interface and integrated backend APIs for seamless user experience',
      ],
      impact: 'Published at IEEE conference. Created a platform that makes book discovery feel like a conversation, not a search query.',
      ieeeLink: 'https://ieeexplore.ieee.org/abstract/document/10673035',
    },
  },
  {
    id: 2,
    title: 'AI Inclusivity Framework',
    subtitle: 'Data Management of Inclusivity in Generative AI',
    badge: 'Mini Project · AI/ML',
    tech: ['Python', 'Flask', 'MongoDB', 'TensorFlow', 'CNN'],
    color: '#a78bfa',
    story: {
      context: 'Generative AI models inherit biases from their training data, leading to unfair and exclusive outputs. This is a critical ethical challenge in modern AI development.',
      challenge: 'Develop an inclusive data management framework that can detect and mitigate biases in generative AI systems.',
      approach: [
        'Implemented bias detection algorithms, synthetic data generation, and inclusivity scoring metrics to enhance dataset diversity',
        'Built a web-based platform with Flask backend and MongoDB for dataset upload, bias analysis, and visualization of fairness metrics',
        'Integrated CNN-based machine learning models for automated bias detection with continuous feedback loops for improvement',
      ],
      impact: 'Created a systematic approach to make AI systems more fair and representative — addressing one of the most important challenges in modern technology.',
    },
  },
  {
    id: 3,
    title: 'AI For Good',
    subtitle: 'Crimson Core — Blood Donation Platform',
    badge: 'Hackathon (by NIAT) · Azure, AI',
    tech: ['Azure', 'AI', 'Full-Stack'],
    color: '#f472b6',
    story: {
      context: 'During a 24-hour national-level hackathon, our team tackled a life-or-death problem: Thalassemia patients who need regular blood transfusions often face critical shortages due to poor donor matching.',
      challenge: 'Build a cloud-based solution that uses AI to predict blood shortages and intelligently match donors with recipients in real-time.',
      approach: [
        'Architected a cloud-based solution on Microsoft Azure featuring emergency donor alerts and an intuitive dashboard for real-time tracking',
        'Designed AI integration strategies for intelligent donor-recipient matching and predictive modeling to anticipate regional blood shortages',
        'Presented the solution to a panel of industry experts, receiving commendation for user-centric design and real-world impact potential',
      ],
      impact: 'Built a prototype that could save lives by making blood donation smarter, faster, and more predictable. Recognized for exceptional UX and practical viability.',
    },
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }
  }),
}

export default function Projects() {
  const [expanded, setExpanded] = useState(null)

  return (
    <PageTransition>
      <div style={{ minHeight: '100vh', padding: '120px 24px 100px' }}>
        <BackToLetter />
        <div style={{ maxWidth: '820px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '48px' }}>
            <p className="section-subtitle">Chapter 02</p>
            <h1 className="section-title">
              Things I've <span className="gold-text italic">Built</span>
            </h1>
            <p style={{ fontSize: '15px', marginTop: '20px', color: '#6a6560' }}>
              Not just what I built — but why I built it, and how I thought about it.
            </p>
          </motion.div>

          {/* Projects */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            {projects.map((p, i) => (
              <motion.div
                key={p.id}
                custom={1 + i}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
              >
                {/* Project Header */}
                <button
                  onClick={() => setExpanded(expanded === p.id ? null : p.id)}
                  className="dark-card"
                  id={`project-${p.id}`}
                  style={{
                    width: '100%',
                    textAlign: 'left',
                    padding: '32px',
                    cursor: 'pointer',
                    borderColor: expanded === p.id ? p.color + '40' : undefined,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px' }}>
                    <div style={{ flex: 1 }}>
                      <span
                        className="font-mono"
                        style={{ display: 'inline-block', fontSize: '12px', letterSpacing: '1px', padding: '6px 14px', borderRadius: '999px', marginBottom: '16px', background: p.color + '15', color: p.color }}
                      >
                        {p.badge}
                      </span>

                      <h3 className="font-cormorant" style={{ fontSize: '24px', fontWeight: 500, color: '#e8e4de' }}>
                        {p.title}
                      </h3>
                      <p style={{ fontSize: '14px', marginTop: '8px', color: '#6a6560' }}>{p.subtitle}</p>

                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px', marginTop: '16px' }}>
                        {p.tech.map((t) => (
                          <span
                            key={t}
                            style={{ fontSize: '12px', padding: '6px 14px', borderRadius: '8px', background: '#1a1a1a', color: '#9a9590', border: '1px solid #2a2a2a' }}
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    <motion.div
                      animate={{ rotate: expanded === p.id ? 45 : 0 }}
                      style={{ marginTop: '8px', width: '36px', height: '36px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, background: '#1a1a1a', border: '1px solid #2a2a2a' }}
                    >
                      <span style={{ color: '#6a6560', fontSize: '18px', lineHeight: 1 }}>+</span>
                    </motion.div>
                  </div>
                </button>

                {/* Case Study Expansion */}
                <AnimatePresence>
                  {expanded === p.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '28px', background: '#111111', borderLeft: '1px solid #2a2a2a', borderRight: '1px solid #2a2a2a', borderBottom: '1px solid #2a2a2a', borderRadius: '0 0 16px 16px' }}
                      >
                        <div>
                          <h4 className="font-mono" style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', color: p.color }}>
                            The Context
                          </h4>
                          <p style={{ fontSize: '14px', lineHeight: 1.9, color: '#9a9590' }}>{p.story.context}</p>
                        </div>

                        <div style={{ height: '1px', background: `linear-gradient(90deg, ${p.color}30, transparent)` }} />

                        <div>
                          <h4 className="font-mono" style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', color: p.color }}>
                            The Challenge
                          </h4>
                          <p style={{ fontSize: '14px', lineHeight: 1.9, fontStyle: 'italic', color: '#e8e4de' }}>
                            "{p.story.challenge}"
                          </p>
                        </div>

                        <div>
                          <h4 className="font-mono" style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '16px', color: p.color }}>
                            The Approach
                          </h4>
                          <div style={{ position: 'relative', paddingLeft: '28px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                            <div style={{ position: 'absolute', left: '3px', top: '8px', bottom: '8px', width: '1px', background: `linear-gradient(180deg, ${p.color}, transparent)` }} />
                            {p.story.approach.map((step, j) => (
                              <motion.div
                                key={j}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.2 + j * 0.1 }}
                                style={{ position: 'relative' }}
                              >
                                <div style={{ position: 'absolute', left: '-28px', top: '7px', width: '7px', height: '7px', borderRadius: '50%', background: p.color, boxShadow: `0 0 8px ${p.color}40` }} />
                                <p style={{ fontSize: '14px', lineHeight: 1.9, color: '#9a9590' }}>{step}</p>
                              </motion.div>
                            ))}
                          </div>
                        </div>

                        <div style={{ padding: '24px', borderRadius: '12px', background: p.color + '08', border: `1px solid ${p.color}20` }}>
                          <h4 className="font-mono" style={{ fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '12px', color: p.color }}>
                            ↗ Impact
                          </h4>
                          <p style={{ fontSize: '14px', lineHeight: 1.9, fontWeight: 500, color: '#e8e4de' }}>{p.story.impact}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
