import { useEffect, useRef, useState } from 'react'
import { burst } from './Bursts.jsx'
import { config } from '../config'

export default function Envelope({ her, onOpen }) {
  const [open, setOpen] = useState(false)
  const [leaving, setLeaving] = useState(false)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const go = (e) => {
    if (open) return
    setOpen(true)
    burst(e.clientX, e.clientY, 20)
    navigator.vibrate?.(25)
    window.dispatchEvent(new Event('love-open'))
    timers.current.push(setTimeout(() => setLeaving(true), 1500))
    timers.current.push(setTimeout(onOpen, 2500))
  }

  return (
    <div className={'gate' + (leaving ? ' leaving' : '')}>
      <p className="script gate-title">A little something for you…</p>
      <div className="masks" aria-hidden="true">
        {config.masks.map((m, i) => (
          <span
            key={i}
            style={{
              fontSize: `${1.5 + ((i * 7) % 5) * 0.3}rem`,
              animationDelay: `${(i % 5) * 0.3}s`,
              transform: `rotate(${((i * 37) % 31) - 15}deg)`,
            }}
          >
            {m}
          </span>
        ))}
      </div>
      <button className={'envelope' + (open ? ' open' : '')} onClick={go} aria-label="Open your surprise">
        <span className="env-back" />
        <span className="env-letter script">{her} 💗</span>
        <span className="env-front" />
        <span className="env-flap" />
        <span className="env-seal">💗</span>
      </button>
      <p className="gate-hint">{open ? 'opening…' : 'tap the envelope'}</p>
    </div>
  )
}
