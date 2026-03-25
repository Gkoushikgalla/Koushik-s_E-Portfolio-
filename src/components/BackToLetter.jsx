import { Link, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiArrowLeft } from 'react-icons/fi'

export default function BackToLetter() {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3, duration: 0.5 }}
    >
      <Link to="/letter" className="back-btn" id="back-to-letter">
        <FiArrowLeft size={14} />
        <span>Back to Letter</span>
      </Link>
    </motion.div>
  )
}
