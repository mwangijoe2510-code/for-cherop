import { useRef, useState } from 'react'
import { config } from '../config'
import { burst } from './Bursts.jsx'

export default function Wishes() {
  const [idx, setIdx] = useState(-1)
  const [n, setN] = useState(0)
  const seen = useRef(new Set())

  const pick = (e) => {
    const total = config.wishes.length
    let next = Math.floor(Math.random() * total)
    if (total > 1) while (next === idx) next = Math.floor(Math.random() * total)
    seen.current.add(next)
    setIdx(next)
    setN((c) => c + 1)
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2, 10)
    navigator.vibrate?.(15)
  }

  return (
    <>
      <h2 className="script">{config.wishesTitle}</h2>
      <p className="sub">{config.wishesSub}</p>
      <button className="btn" onClick={pick}>
        {config.wishesButton}
      </button>
      {idx >= 0 && (
        <div key={n} className="glass wish">
          <p>{config.wishes[idx]}</p>
        </div>
      )}
    </>
  )
}
