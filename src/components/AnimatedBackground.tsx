'use client'

import { useEffect, useRef } from 'react'

interface Dot {
  baseX: number
  baseY: number
  phaseX: number
  phaseY: number
  phaseSize: number
  speed: number
  baseSize: number
}

const SPACING = 48
const AMPLITUDE = 8
const BASE_SIZE = 1.5

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let dots: Dot[] = []
    let raf = 0
    let t = 0
    let isDark = document.documentElement.classList.contains('dark')

    function buildGrid() {
      if (!canvas) return
      const cols = Math.ceil(window.innerWidth / SPACING) + 1
      const rows = Math.ceil(window.innerHeight / SPACING) + 1
      dots = new Array(cols * rows)
      let k = 0
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          dots[k++] = {
            baseX: i * SPACING,
            baseY: j * SPACING,
            phaseX: Math.random() * Math.PI * 2,
            phaseY: Math.random() * Math.PI * 2,
            phaseSize: Math.random() * Math.PI * 2,
            speed: 0.3 + Math.random() * 0.3,
            baseSize: BASE_SIZE + Math.random() * 0.5,
          }
        }
      }
    }

    function resize() {
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      canvas.style.width = `${window.innerWidth}px`
      canvas.style.height = `${window.innerHeight}px`
      buildGrid()
    }

    function drawDot(x: number, y: number, size: number, color: string, alpha: number) {
      if (!ctx) return
      ctx.beginPath()
      ctx.arc(x, y, Math.max(size, 0.1), 0, Math.PI * 2)
      ctx.closePath()
      ctx.fillStyle = `rgba(${color}, ${alpha})`
      ctx.fill()
    }

    function drawStatic() {
      if (!canvas || !ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const color = isDark ? '0, 212, 255' : '0, 102, 204'
      const alpha = isDark ? 0.08 : 0.12
      for (const dot of dots) {
        drawDot(dot.baseX, dot.baseY, dot.baseSize, color, alpha)
      }
    }

    function drawAnimated() {
      if (!canvas || !ctx) return
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const color = isDark ? '0, 212, 255' : '0, 102, 204'
      const baseAlpha = isDark ? 0.08 : 0.12
      const alphaJitter = isDark ? 0.04 : 0.05

      for (const dot of dots) {
        const x = dot.baseX + Math.sin(t * dot.speed + dot.phaseX) * AMPLITUDE
        const y = dot.baseY + Math.cos(t * dot.speed + dot.phaseY) * AMPLITUDE
        const size = dot.baseSize + Math.sin(t * dot.speed * 0.7 + dot.phaseSize) * 0.6
        const alpha = baseAlpha + Math.sin(t * dot.speed * 0.5 + dot.phaseSize) * alphaJitter
        drawDot(x, y, size, color, alpha)
      }
      t += 0.008
      raf = requestAnimationFrame(drawAnimated)
    }

    function start() {
      cancelAnimationFrame(raf)
      if (reducedMotion || document.hidden) {
        drawStatic()
        return
      }
      raf = requestAnimationFrame(drawAnimated)
    }

    const onVisibility = () => start()

    const themeObserver = new MutationObserver(() => {
      const next = document.documentElement.classList.contains('dark')
      if (next !== isDark) {
        isDark = next
      }
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['class'],
    })

    resize()
    start()
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      themeObserver.disconnect()
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden="true"
    />
  )
}
