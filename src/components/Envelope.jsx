import { useEffect, useRef, useState } from 'react'
import { burst } from './Bursts.jsx'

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
