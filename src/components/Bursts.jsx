import { useEffect, useRef, useState } from 'react'

const EMOJI = ['💗', '💖', '💜', '💕', '✨', '🌸', '💞']

// Call burst(x, y, count) from anywhere to throw hearts on screen.
export function burst(x, y, count = 14) {
  window.dispatchEvent(new CustomEvent('love-burst', { detail: { x, y, count } }))
}

export default function Bursts() {
  const [items, setItems] = useState([])
  const id = useRef(0)

  useEffect(() => {
    const add = (x, y, count) => {
      const batch = Array.from({ length: count }, () => {
        const a = Math.random() * Math.PI * 2
        const d = 50 + Math.random() * (count > 6 ? 170 : 70)
        return {
          id: id.current++,
          x,
          y,
          dx: Math.cos(a) * d,
          dy: Math.sin(a) * d - 80,
          e: EMOJI[Math.floor(Math.random() * EMOJI.length)],
          s: 0.8 + Math.random() * 1.1,
          r: (Math.random() - 0.5) * 70,
        }
      })
      setItems((p) => [...p, ...batch])
      setTimeout(() => setItems((p) => p.filter((i) => !batch.includes(i))), 1700)
    }
    const onBurst = (e) => add(e.detail.x, e.detail.y, e.detail.count)
    const onTap = (e) => {
      if (e.target.closest && e.target.closest('button, a, input')) return
      add(e.clientX, e.clientY, 5)
    }
    // sparkle trail for mouse users
    let last = 0
    const onMove = (e) => {
      if (e.pointerType !== 'mouse') return
      const now = performance.now()
      if (now - last < 80) return
      last = now
      add(e.clientX, e.clientY, 1)
    }
    window.addEventListener('love-burst', onBurst)
    window.addEventListener('pointerdown', onTap)
    window.addEventListener('pointermove', onMove)
    return () => {
      window.removeEventListener('love-burst', onBurst)
      window.removeEventListener('pointerdown', onTap)
      window.removeEventListener('pointermove', onMove)
    }
  }, [])

  return (
    <div className="bursts" aria-hidden="true">
      {items.map((i) => (
        <span
          key={i.id}
          className="burst"
          style={{ left: i.x, top: i.y, '--dx': i.dx + 'px', '--dy': i.dy + 'px', '--s': i.s, '--r': i.r + 'deg' }}
        >
          {i.e}
        </span>
      ))}
    </div>
  )
}
