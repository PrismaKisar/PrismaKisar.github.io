'use client'

import { motion } from 'framer-motion'
import { projects } from '@/lib/data'
import { FiGithub } from 'react-icons/fi'
import { fadeUp, VIEWPORT_ONCE } from '@/lib/motion'
import SectionHeader from './SectionHeader'

function NoImagePlaceholder() {
  return (
    <div
      className="w-full h-full flex flex-col justify-center p-5 font-mono text-xs leading-loose"
      style={{ borderRight: '1px solid var(--border)' }}
    >
      <p style={{ color: 'rgba(var(--accent-rgb), 0.5)' }}>$ find . -name &quot;*.png&quot;</p>
      <p className="text-foreground-muted opacity-40 mt-1">find: no results</p>
      <p className="text-foreground-muted opacity-25 mt-3">// TODO: add screenshot</p>
      <p className="text-foreground-muted opacity-25">// priority: low</p>
      <p className="text-foreground-muted opacity-25">// reason: developer was lazy</p>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeader index="03" label="Projects" title="What I&apos;ve built" />

        <div className="flex flex-col gap-6">
          {projects.map((project, i) => {
            const hasRepo = 'github' in project && !!project.github && project.github !== '#'
            const hasImage = 'image' in project && !!project.image

            return (
              <motion.div
                key={project.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={VIEWPORT_ONCE}
                variants={fadeUp}
                className="group relative flex flex-col sm:flex-row rounded-xl overflow-hidden border border-border bg-card transition-all duration-300"
              >
                {/* Left: image or terminal */}
                <div
                  className="sm:w-[42%] flex-shrink-0 overflow-hidden flex items-center"
                  style={{ background: 'rgba(var(--accent-rgb), 0.02)' }}
                >
                  {hasImage ? (
                    <img
                      src={(project as typeof project & { image: string }).image}
                      alt={project.name}
                      className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  ) : (
                    <NoImagePlaceholder />
                  )}
                </div>

                {/* Right: content */}
                <div className="flex flex-col p-6 flex-1 min-w-0">
                  <div
                    className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                    style={{ boxShadow: '0 0 30px rgba(var(--accent-rgb), 0.06) inset' }}
                  />

                  <div className="flex items-start justify-between mb-3">
                    <span
                      className="text-xs font-mono px-2 py-0.5 rounded text-accent"
                      style={{ background: 'rgba(var(--accent-rgb), 0.08)' }}
                    >
                      {project.year}
                    </span>
                    {hasRepo && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-foreground-muted transition-colors hover:text-accent"
                        aria-label={`View ${project.name} on GitHub`}
                      >
                        <FiGithub className="w-4 h-4" />
                      </a>
                    )}
                  </div>

                  <h3 className="text-xl font-semibold mb-0.5 leading-snug text-foreground transition-colors group-hover:text-accent">
                    {project.title}
                  </h3>
                  <p className="text-xs font-mono text-foreground-muted mb-3 opacity-60">
                    {project.name}
                  </p>

                  <p className="text-sm leading-relaxed mb-3 text-foreground-muted">
                    {project.description}
                  </p>

                  {'comment' in project && project.comment && (
                    <p className="text-xs italic leading-relaxed mb-4 flex-1 opacity-50 text-foreground-muted">
                      // {project.comment}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-1.5 mt-auto">
                    {project.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-2 py-0.5 rounded font-mono text-foreground-muted"
                        style={{ background: 'rgba(var(--accent-rgb), 0.06)' }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
