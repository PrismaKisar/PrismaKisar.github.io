'use client'

import { motion } from 'framer-motion'
import { experience } from '@/lib/data'
import { fadeUp, VIEWPORT_ONCE } from '@/lib/motion'
import SectionHeader from './SectionHeader'

export default function Experience() {
  return (
    <section id="experience" className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader index="02" label="Experience" title="Where I've worked" />

        <div className="relative">
          <div className="absolute left-0 top-2 bottom-2 w-px hidden md:block bg-border" />

          <div className="flex flex-col gap-12 md:pl-10">
            {experience.map((job, i) => (
              <motion.div
                key={`${job.company}-${i}`}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                variants={fadeUp}
                className="relative"
              >
                <div
                  className="absolute -left-[44px] top-1.5 w-2.5 h-2.5 rounded-full hidden md:block border-2 border-accent"
                  style={{
                    background: job.current ? 'var(--accent)' : 'var(--background-secondary)',
                    boxShadow: job.current ? '0 0 8px rgba(var(--accent-rgb), 0.5)' : 'none',
                  }}
                />

                <div className="p-6 rounded-xl bg-card border border-border transition-colors duration-200 hover:border-accent">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{job.role}</h3>
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-medium text-sm text-accent">{job.company}</span>
                        {job.type && (
                          <span
                            className="text-xs px-2 py-0.5 rounded-full font-mono text-accent"
                            style={{ background: 'rgba(var(--accent-rgb), 0.1)' }}
                          >
                            {job.type}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p
                        className={`text-sm font-mono ${
                          job.current ? 'text-accent' : 'text-foreground-muted'
                        }`}
                      >
                        {job.period}
                      </p>
                      <p className="text-xs text-foreground-muted">{job.location}</p>
                    </div>
                  </div>

                  <ul className="flex flex-col gap-2 mt-4">
                    {job.bullets.map((b, j) => (
                      <li
                        key={j}
                        className="flex gap-3 text-sm leading-relaxed text-foreground-muted"
                      >
                        <span className="mt-1.5 flex-shrink-0 w-1 h-1 rounded-full bg-accent" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
