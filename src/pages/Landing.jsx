import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'

/* ─── Floating particles (lightweight) ─── */
function Particles() {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: Math.random() * 8,
    duration: 8 + Math.random() * 6,
    size: 1 + Math.random() * 2,
  }))

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            bottom: '-10px',
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  )
}

/* ─── Cursor-following ambient glow ─── */
function CursorGlow() {
  const glowRef = useRef(null)

  useEffect(() => {
    const handleMouse = (e) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${e.clientX - 300}px, ${e.clientY - 300}px)`
      }
    }
    window.addEventListener('mousemove', handleMouse)
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  return <div ref={glowRef} className="ambient-glow" style={{ opacity: 0.5 }} />
}

/* ─── Main Landing ─── */
export default function Landing() {
  const navigate = useNavigate()
  const [phase, setPhase] = useState('idle') // idle → opening → morphing → navigating
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

  const handleMouseMove = useCallback((e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - rect.left - rect.width / 2) / rect.width
    const y = (e.clientY - rect.top - rect.height / 2) / rect.height
    setMousePos({ x, y })
  }, [])

  const handleEnvelopeClick = () => {
    if (phase !== 'idle') return
    setPhase('opening')

    // Phase 2: after flap opens, start morph
    setTimeout(() => setPhase('morphing'), 900)

    // Phase 3: navigate after morph completes
    setTimeout(() => {
      setPhase('navigating')
      navigate('/letter')
    }, 2200)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: '#0a0a0a' }}
      onMouseMove={handleMouseMove}
    >
      {/* Background effects */}
      <CursorGlow />
      <Particles />

      {/* Subtle radial gradient background */}
      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background: 'radial-gradient(ellipse at 50% 40%, rgba(201,169,110,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Title text */}
      <AnimatePresence>
        {phase === 'idle' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-center mb-12 sm:mb-16 z-10 px-4"
          >
            <motion.p
              className="font-mono text-[11px] sm:text-xs tracking-[4px] uppercase mb-4 sm:mb-6"
              style={{ color: '#c9a96e' }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              A Portfolio Experience
            </motion.p>
            <h1
              className="font-cormorant text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light leading-tight"
              style={{ color: '#e8e4de' }}
            >
              Want to know<br />
              <span className="italic font-light" style={{ color: '#c9a96e' }}>who I am?</span>
            </h1>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ─── Envelope + morphing letter ─── */}
      <motion.div
        className="relative z-10 envelope-wrapper"
        onClick={handleEnvelopeClick}
        animate={
          phase === 'morphing' || phase === 'navigating'
            ? {
                scale: [1, 1.5, 40],
                opacity: [1, 1, 0],
                y: [0, -20, -100],
              }
            : {}
        }
        transition={
          phase === 'morphing' || phase === 'navigating'
            ? { duration: 1.3, ease: [0.4, 0, 0.2, 1] }
            : {}
        }
        style={{ transformOrigin: 'center center' }}
      >
        {/* Envelope body */}
        <motion.div
          className="envelope-body"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          style={{
            transform: phase === 'idle'
              ? `perspective(800px) rotateX(${mousePos.y * 5}deg) rotateY(${mousePos.x * -5}deg)`
              : undefined,
          }}
        >
          {/* Inner paper peek */}
          <div
            className="absolute top-[10%] left-[8%] right-[8%] bottom-[15%] rounded-sm"
            style={{
              background: 'linear-gradient(180deg, #f5f0e8 0%, #e8e0d0 100%)',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.1)',
            }}
          >
            <div className="p-4 sm:p-5">
              <div
                className="w-16 sm:w-20 h-[2px] mb-2 sm:mb-3 rounded-full"
                style={{ background: '#c4b8a0' }}
              />
              <div
                className="w-24 sm:w-32 h-[2px] mb-2 rounded-full"
                style={{ background: '#d4cbb8' }}
              />
              <div
                className="w-12 sm:w-16 h-[2px] rounded-full"
                style={{ background: '#d4cbb8' }}
              />
            </div>
          </div>

          {/* Envelope flap */}
          <div className={`envelope-flap ${phase !== 'idle' ? 'open' : ''}`} />

          {/* Wax seal */}
          <motion.div
            className="wax-seal"
            animate={
              phase !== 'idle'
                ? { scale: 0, opacity: 0, rotate: 180 }
                : { scale: 1, opacity: 1 }
            }
            transition={{ duration: 0.5 }}
          />

          {/* Bottom fold lines */}
          <div
            className="absolute bottom-0 left-0 right-0"
            style={{
              height: '45%',
              clipPath: 'polygon(0 100%, 50% 20%, 100% 100%)',
              background: 'linear-gradient(0deg, rgba(180,160,130,0.3) 0%, transparent 100%)',
            }}
          />
        </motion.div>
      </motion.div>

      {/* Bottom hint */}
      <AnimatePresence>
        {phase === 'idle' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="absolute bottom-8 sm:bottom-12 font-mono text-[10px] sm:text-[11px] tracking-[2px] uppercase z-10"
            style={{ color: '#6a6560' }}
          >
            Click the envelope to begin
          </motion.p>
        )}
      </AnimatePresence>

      {/* Full screen white flash during transition */}
      <AnimatePresence>
        {(phase === 'morphing' || phase === 'navigating') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.8, 1] }}
            transition={{ duration: 1.3, delay: 0.5 }}
            className="fixed inset-0 z-50 pointer-events-none"
            style={{ background: '#f5f0e8' }}
          />
        )}
      </AnimatePresence>
    </motion.div>
  )
}
