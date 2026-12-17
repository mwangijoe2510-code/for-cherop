import { useRef, useState } from 'react'
import { config } from '../config'
import { burst } from './Bursts.jsx'

export default function Heartbeat() {
  const [fast, setFast] = useState(false)
  const timer = useRef(null)

  const start = (e) => {
    setFast(true)
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    navigator.vibrate?.([60, 80, 60, 400, 60, 80, 60])
    clearInterval(timer.current)
    timer.current = setInterval(() => burst(x, y, 4), 450)
  }
  const stop = () => {
    setFast(false)
    clearInterval(timer.current)
  }

  return (
    <>
      <h2 className="script">{config.heartTitle}</h2>
      <p className="sub">{fast ? config.heartFast : config.heartSub}</p>
      <button
        className={'heart-btn' + (fast ? ' fast' : '')}
        onPointerDown={start}
        onPointerUp={stop}
        onPointerLeave={stop}
        onPointerCancel={stop}
        onContextMenu={(e) => e.preventDefault()}
        aria-label="Press and hold the heart"
      >
        💗
      </button>
    </>
  )
}
