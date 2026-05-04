'use client'

import { motion } from 'framer-motion'
import { personalInfo } from '@/lib/data'
import { FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi'
import { VIEWPORT_ONCE } from '@/lib/motion'
import SectionHeader from './SectionHeader'

const socials = [
  { icon: FiGithub, href: personalInfo.github, label: 'PrismaKisar' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'alessandrosarchi' },
]

export default function About() {
  return (
    <section id="about" className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader index="01" label="About" title="Who I am" marginBottom="mb-12" />

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6 }}
          >
            <p className="text-base leading-relaxed mb-6 text-foreground-muted">
              {personalInfo.summary}
            </p>

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 text-sm text-foreground-muted">
                <FiMapPin className="w-4 h-4 flex-shrink-0 text-accent" />
                {personalInfo.location}
              </div>
              <div className="flex items-center gap-4 mt-2">
                {socials.map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-foreground-muted transition-colors hover:text-accent"
                  >
                    <Icon className="w-4 h-4" />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-3"
          >
            <p className="text-xs font-mono uppercase tracking-widest mb-2 text-foreground-muted">
              Languages
            </p>
            {personalInfo.languages.map((lang) => (
              <div
                key={lang.name}
                className="flex items-center justify-between px-4 py-3 rounded-lg bg-card border border-border"
              >
                <span className="text-sm font-medium text-foreground">{lang.name}</span>
                <span className="text-xs font-mono text-accent">{lang.level}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
