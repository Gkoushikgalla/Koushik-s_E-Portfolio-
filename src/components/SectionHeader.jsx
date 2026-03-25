import { motion } from 'framer-motion'

export default function SectionHeader({ label, title, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="mb-12 sm:mb-16 text-center"
    >
      {label && (
        <span className="mb-4 inline-block rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5 text-xs font-semibold tracking-widest text-primary uppercase">
          {label}
        </span>
      )}
      <h1 className="font-poppins text-3xl font-extrabold text-text-heading leading-tight sm:text-4xl lg:text-5xl">
        {title}
      </h1>
      {description && (
        <p className="mx-auto mt-4 max-w-xl text-base text-text-muted sm:text-lg leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  )
}
