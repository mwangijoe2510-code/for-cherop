import { useEffect, useRef } from 'react'

const COLORS = ['#ff7ac6', '#f472b6', '#d8b4fe', '#c084fc', '#a855f7', '#ffb3de']

function heart(ctx, x, y, s) {
  ctx.beginPath()
  ctx.moveTo(x, y + s * 0.3)
  ctx.bezierCurveTo(x, y - s * 0.1, x - s * 0.6, y - s * 0.1, x - s * 0.6, y + s * 0.3)
  ctx.bezierCurveTo(x - s * 0.6, y + s * 0.65, x - s * 0.1, y + s * 0.8, x, y + s * 1.05)
  ctx.bezierCurveTo(x + s * 0.1, y + s * 0.8, x + s * 0.6, y + s * 0.65, x + s * 0.6, y + s * 0.3)
  ctx.bezierCurveTo(x + s * 0.6, y - s * 0.1, x, y - s * 0.1, x, y + s * 0.3)
  ctx.closePath()
  ctx.fill()
}

export default function FloatingHearts() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let h = 0
    let raf
    let parts = []

    const make = (initial) => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : h + 30,
      s: 7 + Math.random() * 20,
      vy: 0.25 + Math.random() * 0.7,
      ph: Math.random() * Math.PI * 2,
      sway: 0.3 + Math.random() * 0.8,
      a: 0.12 + Math.random() * 0.45,
      c: COLORS[Math.floor(Math.random() * COLORS.length)],
      star: Math.random() < 0.3,
    })

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const n = Math.min(46, Math.floor(w / 18))
      parts = Array.from({ length: n }, () => make(true))
    }

    const tick = (t) => {
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        p.y -= p.vy
        const x = p.x + Math.sin(t / 1000 * p.sway + p.ph) * 18
        ctx.globalAlpha = p.a
        ctx.fillStyle = p.c
        ctx.shadowColor = p.c
        ctx.shadowBlur = 12
        if (p.star) {
          ctx.beginPath()
          ctx.arc(x, p.y, p.s * 0.12 + 1, 0, Math.PI * 2)
          ctx.fill()
        } else {
          heart(ctx, x, p.y, p.s)
        }
        if (p.y < -40) Object.assign(p, make(false))
      }
      ctx.globalAlpha = 1
      raf = requestAnimationFrame(tick)
    }

    resize()
    window.addEventListener('resize', resize)
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={ref} className="bg" aria-hidden="true" />
}
