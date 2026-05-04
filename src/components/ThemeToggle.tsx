'use client'

import { useTheme } from 'next-themes'
import { useSyncExternalStore } from 'react'
import { HiSun, HiMoon } from 'react-icons/hi'

const subscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)

  if (!mounted) return <div className="w-9 h-9" aria-hidden="true" />

  const isDark = resolvedTheme === 'dark'

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="w-9 h-9 flex items-center justify-center rounded-lg border border-border text-foreground-muted transition-all duration-200 hover:scale-110 hover:text-accent"
      aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      {isDark ? <HiSun className="w-4 h-4" /> : <HiMoon className="w-4 h-4" />}
    </button>
  )
}
