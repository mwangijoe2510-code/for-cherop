import { useEffect, useRef, useState } from 'react'
import { config } from '../config'
import { burst } from './Bursts.jsx'

const YES_POS = { x: 30, y: 48 }

export default function Question() {
  const [tries, setTries] = useState(0)
  const [pos, setPos] = useState({ x: 70, y: 48 })
  const [yes, setYes] = useState(false)
  const iv = useRef(null)

  useEffect(() => () => clearInterval(iv.current), [])

  const dodge = () => {
    let x = 70
    let y = 48
    for (let i = 0; i < 12; i++) {
      x = 14 + Math.random() * 72
      y = 12 + Math.random() * 76
      if (Math.abs(x - YES_POS.x) > 26 || Math.abs(y - YES_POS.y) > 30) break
    }
    setPos({ x, y })
    setTries((t) => t + 1)
    navigator.vibrate?.(10)
  }

  const sayYes = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const x = r.left + r.width / 2
    const y = r.top + r.height / 2
    setYes(true)
    navigator.vibrate?.([40, 60, 40])
    burst(x, y, 40)
    let n = 0
    iv.current = setInterval(() => {
      burst(x + (Math.random() - 0.5) * 220, y + (Math.random() - 0.5) * 140, 24)
      if (++n > 6) clearInterval(iv.current)
    }, 380)
  }

  if (yes) {
    return (
      <div className="yes-reply">
        <div className="big-heart">💗</div>
        {config.yesReply.map((l, i) => (
          <p key={i} className={i === 0 ? 'script reply-main' : 'sub'} style={{ animationDelay: `${i * 0.8}s` }}>
            {l}
          </p>
        ))}
      </div>
    )
  }

  const label = config.noLabels[Math.min(tries, config.noLabels.length - 1)]
  const scale = Math.min(1 + tries * 0.14, 1.7)

  return (
    <>
      <h2 className="script">{config.questionTitle}</h2>
      <p className="question">{config.question}</p>
      <div className="arena">
        <button
          className="btn yes"
          style={{ left: YES_POS.x + '%', top: YES_POS.y + '%', '--sc': scale }}
          onClick={sayYes}
        >
          {config.yesLabel}
        </button>
        <button
          className="no"
          style={{ left: pos.x + '%', top: pos.y + '%' }}
          onPointerEnter={dodge}
          onPointerDown={(e) => {
            e.preventDefault()
            dodge()
          }}
          onClick={dodge}
        >
          {label}
        </button>
      </div>
    </>
  )
}
