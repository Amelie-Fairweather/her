'use client'

import { useEffect, useRef, useState } from 'react'

const COLORS = ['#EB89B5', '#FFD7E9', '#7A2454', '#F8C4D6', '#FFE08A', '#FFFFFF', '#F4A9C4']

type Piece = {
  x: number
  y: number
  vx: number
  vy: number
  w: number
  h: number
  rot: number
  vr: number
  color: string
  life: number
  heart: boolean
}

function burst(pieces: Piece[], ox: number, oy: number, count: number) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2
    const speed = 7 + Math.random() * 11
    pieces.push({
      x: ox,
      y: oy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 5,
      w: 6 + Math.random() * 7,
      h: 8 + Math.random() * 8,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.28,
      color: COLORS[i % COLORS.length],
      life: 1,
      heart: Math.random() > 0.84,
    })
  }
}

export default function ScholarshipConfetti() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      return
    }
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const resize = () => {
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
    }
    resize()

    const pieces: Piece[] = []
    const pop = () => {
      const w = window.innerWidth
      const h = window.innerHeight
      burst(pieces, w * 0.5, h * 0.34, 110)
      burst(pieces, w * 0.18, h * 0.42, 46)
      burst(pieces, w * 0.82, h * 0.42, 46)
    }
    pop()
    const second = window.setTimeout(pop, 180)

    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(32, now - last) / 16.67
      last = now
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)
      let alive = false
      for (const piece of pieces) {
        piece.vy += 0.2 * dt
        piece.vx *= 0.992
        piece.x += piece.vx * dt
        piece.y += piece.vy * dt
        piece.rot += piece.vr * dt
        piece.life -= 0.007 * dt
        if (piece.life <= 0) continue
        alive = true
        ctx.save()
        ctx.translate(piece.x, piece.y)
        ctx.rotate(piece.rot)
        ctx.globalAlpha = Math.max(0, piece.life)
        ctx.fillStyle = piece.color
        if (piece.heart) {
          ctx.beginPath()
          ctx.moveTo(0, 2)
          ctx.bezierCurveTo(-7, -5, -11, 2, 0, 9)
          ctx.bezierCurveTo(11, 2, 7, -5, 0, 2)
          ctx.fill()
        } else {
          ctx.fillRect(-piece.w / 2, -piece.h / 2, piece.w, piece.h)
        }
        ctx.restore()
      }
      if (alive) raf = requestAnimationFrame(tick)
      else setDone(true)
    }
    raf = requestAnimationFrame(tick)

    return () => {
      window.clearTimeout(second)
      cancelAnimationFrame(raf)
    }
  }, [])

  if (done) return null

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[80] h-full w-full"
    />
  )
}
