import { useRef, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'

const indexItems = [
  { num: '01', label: 'About Me', path: '/about' },
  { num: '02', label: 'Projects', path: '/projects' },
  { num: '03', label: 'Skills', path: '/skills' },
  { num: '04', label: 'Experience', path: '/experience' },
  { num: '05', label: 'Certifications', path: '/certifications' },
  { num: '06', label: 'Contact', path: '/contact' },
]

/* ─── Handwritten Signature SVG ─── */
function Signature() {
  return (
    <svg width="180" height="50" viewBox="0 0 180 50" className="mt-2">
      <motion.path
        d="M10 35 C20 15, 30 15, 35 30 C38 38, 42 25, 50 20 C55 17, 58 22, 60 28 C63 35, 68 18, 75 15 C80 13, 82 25, 85 30 C90 38, 95 10, 105 12 C110 13, 108 30, 115 28 C120 26, 125 15, 130 20 C135 25, 132 35, 140 30 C148 22, 145 15, 155 18 C160 20, 155 30, 165 25"
        fill="none"
        stroke="#5a4e3a"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2, delay: 1.2, ease: 'easeInOut' }}
      />
    </svg>
  )
}

export default function Letter() {
  const navigate = useNavigate()
  const paperRef = useRef(null)
  const [shadowStyle, setShadowStyle] = useState({})
  const [tiltStyle, setTiltStyle] = useState({})

  useEffect(() => {
    const handleMouse = (e) => {
      if (!paperRef.current) return
      const rect = paperRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width - 0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5

      setTiltStyle({
        transform: `perspective(1200px) rotateY(${x * 3}deg) rotateX(${-y * 3}deg)`,
      })

      setShadowStyle({
        boxShadow: `
          ${-x * 20}px ${-y * 20}px 40px rgba(0,0,0,0.25),
          ${-x * 8}px ${-y * 8}px 20px rgba(0,0,0,0.15),
          0 0 80px rgba(201, 169, 110, 0.04)
        `,
      })
    }

    const handleLeave = () => {
      setTiltStyle({ transform: 'perspective(1200px) rotateY(0deg) rotateX(0deg)' })
      setShadowStyle({
        boxShadow: '0 20px 60px rgba(0,0,0,0.3), 0 0 80px rgba(201,169,110,0.04)',
      })
    }

    window.addEventListener('mousemove', handleMouse)
    const paper = paperRef.current
    if (paper) paper.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMouse)
      if (paper) paper.removeEventListener('mouseleave', handleLeave)
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, backgroundColor: '#f5f0e8' }}
      animate={{ opacity: 1, backgroundColor: '#0a0a0a' }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, backgroundColor: { delay: 0.3, duration: 0.8 } }}
      className="min-h-screen flex items-center justify-center px-4 py-12 sm:py-16 relative"
    >
      {/* Back to envelope button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 0.5 }}
        onClick={() => navigate('/')}
        style={{
          position: 'fixed',
          top: '24px',
          left: '24px',
          zIndex: 50,
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '10px 20px',
          borderRadius: '999px',
          background: 'rgba(255,255,255,0.06)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.08)',
          color: '#9a9590',
          fontSize: '13px',
          cursor: 'pointer',
          transition: 'all 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.background = 'rgba(201,169,110,0.12)'
          e.currentTarget.style.color = '#c9a96e'
          e.currentTarget.style.borderColor = 'rgba(201,169,110,0.2)'
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.background = 'rgba(255,255,255,0.06)'
          e.currentTarget.style.color = '#9a9590'
          e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
        }}
      >
        <span style={{ fontSize: '14px' }}>✉</span>
        <span>Back to Envelope</span>
      </motion.button>

      {/* Subtle ambient radial */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 30%, rgba(201,169,110,0.05) 0%, transparent 60%)',
        }}
      />

      {/* ─── Paper Letter ─── */}
      <motion.div
        ref={paperRef}
        initial={{ opacity: 0, y: 60, scale: 0.92 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ delay: 0.5, duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="paper-bg relative z-10 w-full max-w-2xl rounded-sm"
        style={{
          ...tiltStyle,
          ...shadowStyle,
          transition: 'transform 0.15s ease-out, box-shadow 0.15s ease-out',
          padding: 'clamp(24px, 5vw, 48px)',
          paddingTop: 'clamp(32px, 6vw, 56px)',
          paddingBottom: 'clamp(24px, 5vw, 40px)',
        }}
      >
        {/* Decorative corner fold */}
        <div
          className="absolute top-0 right-0 w-12 h-12 sm:w-16 sm:h-16"
          style={{
            background: 'linear-gradient(225deg, #0a0a0a 50%, #e8e0d0 50%)',
          }}
        />

        {/* ─── Letter Content ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          {/* Date */}
          <p
            className="font-mono text-[10px] sm:text-[11px] tracking-[2px] uppercase mb-6 sm:mb-8"
            style={{ color: '#9a8e78' }}
          >
            March 2026 · Hyderabad, India
          </p>

          {/* Salutation */}
          <h2
            className="font-cormorant text-2xl sm:text-3xl font-light italic mb-6 sm:mb-8"
            style={{ color: '#2c2418' }}
          >
            Dear Visitor,
          </h2>

          {/* Body */}
          <div
            className="space-y-4 text-sm sm:text-[15px] leading-relaxed sm:leading-[1.8]"
            style={{ color: '#3d3428', fontFamily: "'Cormorant Garamond', serif", fontSize: 'clamp(14px, 2vw, 17px)' }}
          >
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.0 }}
            >
              I'm <strong style={{ color: '#2c2418' }}>Gnana Sri Koushik Galla</strong> — a software developer with a 
              fondness for building things that actually matter. I work at the crossroads of{' '}
              <em>AI, Cloud Computing, and Full-Stack Development</em>, always looking for
              the next problem worth solving.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.15 }}
            >
              When I'm not writing code or chasing cloud certifications, you'll likely find me 
              with a cup of <strong style={{ color: '#2c2418' }}>strong black coffee</strong> ☕ — thinking about how 
              technology can be a little more human, a little more thoughtful.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 }}
            >
              This portfolio is my story — not just the things I've built, but the thinking behind them.
              Take a look around. I've organized it into chapters for you.
            </motion.p>
          </div>

          {/* Signature */}
          <motion.div
            className="mt-6 sm:mt-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <p className="font-cormorant text-base sm:text-lg italic" style={{ color: '#5a4e3a' }}>
              Warmly,
            </p>
            <Signature />
            <p
              className="font-mono text-[10px] sm:text-[11px] tracking-[1px] mt-1"
              style={{ color: '#9a8e78' }}
            >
              Koushik Galla
            </p>
          </motion.div>
        </motion.div>

        {/* ─── Divider ─── */}
        <motion.div
          className="my-8 sm:my-10 flex items-center gap-4"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ delay: 1.5, duration: 0.6 }}
        >
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a96e, transparent)' }} />
          <span className="font-mono text-[9px] sm:text-[10px] tracking-[3px] uppercase" style={{ color: '#c9a96e' }}>
            Index
          </span>
          <div className="flex-1 h-px" style={{ background: 'linear-gradient(90deg, transparent, #c9a96e, transparent)' }} />
        </motion.div>

        {/* ─── Clickable Index ─── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
        >
          {indexItems.map((item, i) => (
            <motion.div
              key={item.path}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.7 + i * 0.08, duration: 0.4 }}
            >
              <Link to={item.path} className="index-item" id={`index-${item.label.toLowerCase().replace(/\s+/g, '-')}`}>
                <span className="index-number">{item.num}</span>
                <span className="index-dash" />
                <span className="index-label">{item.label}</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom decoration */}
        <motion.div
          className="mt-8 sm:mt-10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2 }}
        >
          <div className="inline-flex items-center gap-2">
            <div className="w-6 sm:w-8 h-px" style={{ background: '#c9a96e' }} />
            <span className="font-mono text-[9px] tracking-[2px]" style={{ color: '#9a8e78' }}>✦</span>
            <div className="w-6 sm:w-8 h-px" style={{ background: '#c9a96e' }} />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
