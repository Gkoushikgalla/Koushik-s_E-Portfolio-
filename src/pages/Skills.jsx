import { motion } from 'framer-motion'
import BackToLetter from '../components/BackToLetter'
import PageTransition from '../components/PageTransition'

const categories = [
  {
    title: 'Programming Languages',
    icon: '⌨️',
    color: '#5b8def',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Python', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'SQL', level: 80 },
    ],
  },
  {
    title: 'Web Technologies',
    icon: '🌐',
    color: '#4ecdc4',
    skills: [
      { name: 'Flask', level: 82 },
      { name: 'HTML / CSS', level: 90 },
      { name: 'REST APIs', level: 85 },
      { name: 'React.js', level: 78 },
    ],
  },
  {
    title: 'Databases',
    icon: '🗄️',
    color: '#f0b429',
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'SQL Databases', level: 80 },
    ],
  },
  {
    title: 'Cloud & DevOps',
    icon: '☁️',
    color: '#a78bfa',
    skills: [
      { name: 'AWS (EC2, S3, Lambda)', level: 78 },
      { name: 'Cloud Infrastructure Management', level: 75 },
      { name: 'Git & GitHub', level: 88 },
    ],
  },
  {
    title: 'AI / ML',
    icon: '🧠',
    color: '#f472b6',
    skills: [
      { name: 'IBM Granite', level: 72 },
      { name: 'Data Classification & Summarization', level: 78 },
      { name: 'TensorFlow / CNN', level: 70 },
    ],
  },
  {
    title: 'Tools & Methodologies',
    icon: '🛠️',
    color: '#22d3ee',
    skills: [
      { name: 'Agile / Scrum', level: 82 },
      { name: 'Project Management', level: 78 },
      { name: 'Full-Stack Development', level: 85 },
    ],
  },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i = 0) => ({
    opacity: 1, y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
}

export default function Skills() {
  return (
    <PageTransition>
      <div style={{ minHeight: '100vh', padding: '120px 24px 100px' }}>
        <BackToLetter />
        <div style={{ maxWidth: '920px', margin: '0 auto' }}>

          {/* Header */}
          <motion.div custom={0} variants={fadeUp} initial="hidden" animate="visible" style={{ marginBottom: '48px' }}>
            <p className="section-subtitle">Chapter 03</p>
            <h1 className="section-title">
              Tech <span className="gold-text italic">Arsenal</span>
            </h1>
          </motion.div>

          {/* Skills Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '24px' }}>
            {categories.map((cat, ci) => (
              <motion.div
                key={cat.title}
                custom={1 + ci}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="dark-card"
                style={{ padding: '32px' }}
              >
                {/* Category header */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '28px' }}>
                  <div
                    style={{
                      width: '44px',
                      height: '44px',
                      borderRadius: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '20px',
                      background: cat.color + '15',
                      border: `1px solid ${cat.color}25`,
                    }}
                  >
                    {cat.icon}
                  </div>
                  <h3 className="font-cormorant" style={{ fontSize: '20px', fontWeight: 500, color: '#e8e4de' }}>{cat.title}</h3>
                </div>

                {/* Skills */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  {cat.skills.map((s, si) => (
                    <div key={s.name}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                        <span style={{ fontSize: '14px', fontWeight: 500, color: '#9a9590' }}>{s.name}</span>
                        <span className="font-mono" style={{ fontSize: '11px', color: '#6a6560' }}>{s.level}%</span>
                      </div>
                      <div className="skill-bar-track">
                        <motion.div
                          className="skill-bar-fill"
                          initial={{ width: 0 }}
                          animate={{ width: `${s.level}%` }}
                          transition={{
                            duration: 1,
                            delay: 0.5 + ci * 0.15 + si * 0.08,
                            ease: [0.25, 0.46, 0.45, 0.94],
                          }}
                          style={{
                            background: `linear-gradient(90deg, ${cat.color}80, ${cat.color})`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
