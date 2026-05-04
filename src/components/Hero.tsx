'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { FiDownload, FiArrowDown } from 'react-icons/fi'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-16 z-10"
    >
      <div className="flex flex-col items-center text-center max-w-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="mb-8 relative"
        >
          <div
            className="w-32 h-32 rounded-full overflow-hidden relative"
            style={{
              border: '2px solid var(--accent)',
              boxShadow:
                '0 0 24px rgba(var(--accent-rgb), 0.35), 0 0 60px rgba(var(--accent-rgb), 0.1)',
            }}
          >
            <Image
              src="/foto-profilo.jpg"
              alt="Alessandro Sarchi"
              fill
              sizes="128px"
              className="object-cover"
              priority
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glitch text-5xl md:text-7xl font-bold tracking-tight mb-4 text-foreground"
          data-text="Alessandro Sarchi"
        >
          Alessandro Sarchi
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-mono text-sm md:text-base mb-2 tracking-wider text-accent"
        >
          MSc CS Student · ML/AI
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-sm mb-10 text-foreground-muted"
        >
          Milan, Italy
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <a
            href="/cv.pdf"
            download
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg"
            style={{
              background: 'var(--accent)',
              color: '#fff',
              boxShadow: '0 0 20px rgba(var(--accent-rgb), 0.35)',
            }}
          >
            <FiDownload className="w-4 h-4" />
            Download CV
          </a>
          <button
            onClick={() => scrollToId('contact')}
            className="flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold border border-border bg-card text-foreground transition-all duration-200 hover:scale-105"
          >
            Contact me
          </button>
        </motion.div>
      </div>

      <motion.button
        onClick={() => scrollToId('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ delay: 1.2, y: { repeat: Infinity, duration: 1.8, ease: 'easeInOut' } }}
        className="absolute bottom-10 flex flex-col items-center gap-2 text-foreground-muted"
        aria-label="Scroll to about section"
      >
        <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
        <FiArrowDown className="w-4 h-4" />
      </motion.button>
    </section>
  )
}
