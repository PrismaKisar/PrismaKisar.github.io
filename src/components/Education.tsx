'use client'

import { motion } from 'framer-motion'
import { education } from '@/lib/data'
import { fadeUp, VIEWPORT_ONCE } from '@/lib/motion'
import SectionHeader from './SectionHeader'

export default function Education() {
  return (
    <section id="education" className="relative z-10 py-32 px-6">
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to bottom, transparent, color-mix(in srgb, var(--background-secondary) 50%, transparent), transparent)',
        }}
      />
      <div className="max-w-4xl mx-auto relative z-10">
        <SectionHeader index="04" label="Education" title="Academic background" />

        <div className="flex flex-col gap-8">
          {education.map((edu, i) => (
            <motion.div
              key={edu.degree}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={VIEWPORT_ONCE}
              variants={fadeUp}
              className="p-6 rounded-xl bg-card border border-border"
            >
              <div className="flex flex-wrap items-start justify-between gap-2 mb-4">
                <div>
                  <h3 className="text-lg font-semibold mb-1 text-foreground">{edu.degree}</h3>
                  <p className="text-sm font-medium text-accent">{edu.institution}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-sm font-mono ${
                      edu.current ? 'text-accent' : 'text-foreground-muted'
                    }`}
                  >
                    {edu.period}
                  </p>
                  <p className="text-xs text-foreground-muted">{edu.location}</p>
                </div>
              </div>

              <ul className="flex flex-col gap-2">
                {edu.highlights.map((h, j) => (
                  <li
                    key={j}
                    className="flex gap-3 text-sm leading-relaxed text-foreground-muted"
                  >
                    <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
