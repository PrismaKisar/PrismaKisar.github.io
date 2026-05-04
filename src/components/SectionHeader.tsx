'use client'

import { motion } from 'framer-motion'
import { VIEWPORT_ONCE } from '@/lib/motion'

interface SectionHeaderProps {
  index: string
  label: string
  title: string
  align?: 'left' | 'center'
  marginBottom?: string
}

export default function SectionHeader({
  index,
  label,
  title,
  align = 'left',
  marginBottom = 'mb-16',
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.6 }}
      className={align === 'center' ? 'text-center' : ''}
    >
      <p className="font-mono text-xs tracking-widest uppercase mb-3 text-accent">
        {index}. {label}
      </p>
      <h2 className={`text-3xl md:text-4xl font-bold ${marginBottom} text-foreground`}>
        {title}
      </h2>
    </motion.div>
  )
}
