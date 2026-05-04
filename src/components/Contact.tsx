'use client'

import { motion } from 'framer-motion'
import { personalInfo } from '@/lib/data'
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import { VIEWPORT_ONCE } from '@/lib/motion'
import SectionHeader from './SectionHeader'

const links = [
  {
    icon: FiMail,
    label: 'Email',
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    external: false,
  },
  {
    icon: FiGithub,
    label: 'GitHub',
    value: 'PrismaKisar',
    href: personalInfo.github,
    external: true,
  },
  {
    icon: FiLinkedin,
    label: 'LinkedIn',
    value: 'alessandrosarchi',
    href: personalInfo.linkedin,
    external: true,
  },
]

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 py-32 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <SectionHeader
            index="05"
            label="Contact"
            title="Get in touch"
            align="center"
            marginBottom="mb-4"
          />
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-base max-w-md mx-auto text-foreground-muted"
          >
            I&apos;m currently open to ML/AI internship opportunities. Whether you have a
            question or just want to say hi — feel free to reach out.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="grid sm:grid-cols-3 gap-4 mb-16"
        >
          {links.map(({ icon: Icon, label, value, href, external }) => (
            <a
              key={label}
              href={href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              className="group flex flex-col items-center gap-3 p-6 rounded-xl text-center bg-card border border-border transition-all duration-200 hover:scale-105"
            >
              <Icon className="w-5 h-5 text-foreground-muted transition-colors group-hover:text-accent" />
              <div>
                <p className="text-xs font-mono uppercase tracking-widest mb-0.5 text-foreground-muted">
                  {label}
                </p>
                <p className="text-sm font-medium text-foreground transition-colors group-hover:text-accent">
                  {value}
                </p>
              </div>
            </a>
          ))}
        </motion.div>

        <p className="text-xs font-mono text-center text-foreground-muted">
          © {new Date().getFullYear()} Alessandro Sarchi
        </p>
      </div>
    </section>
  )
}
