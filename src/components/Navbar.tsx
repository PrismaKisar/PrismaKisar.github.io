'use client'

import { useEffect, useState } from 'react'
import ThemeToggle from './ThemeToggle'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function navigate(href: string) {
    setMenuOpen(false)
    scrollToId(href.slice(1))
  }

  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b"
      style={{
        backgroundColor: scrolled
          ? 'color-mix(in srgb, var(--background) 85%, transparent)'
          : 'transparent',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(12px)' : 'none',
        borderBottomColor: scrolled ? 'var(--border)' : 'transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-mono text-sm font-semibold tracking-widest uppercase text-accent"
          aria-label="Back to top"
        >
          AS
        </button>

        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => navigate(link.href)}
              className="text-sm font-medium text-foreground-muted transition-colors duration-200 hover:text-accent"
            >
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <button
            type="button"
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span
              className="block w-5 h-0.5 bg-foreground-muted transition-all duration-200"
              style={{ transform: menuOpen ? 'rotate(45deg) translate(3px, 3px)' : '' }}
            />
            <span
              className="block w-5 h-0.5 bg-foreground-muted transition-all duration-200"
              style={{ opacity: menuOpen ? 0 : 1 }}
            />
            <span
              className="block w-5 h-0.5 bg-foreground-muted transition-all duration-200"
              style={{ transform: menuOpen ? 'rotate(-45deg) translate(3px, -3px)' : '' }}
            />
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="md:hidden px-6 pb-4 flex flex-col gap-3"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--background) 95%, transparent)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
        >
          {links.map((link) => (
            <button
              key={link.href}
              onClick={() => navigate(link.href)}
              className="text-sm font-medium py-2 text-left text-foreground-muted transition-colors hover:text-accent"
            >
              {link.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
