import { useState } from 'react'
import { config } from '../config'
import { burst } from './Bursts.jsx'

export default function Reasons() {
  const [on, setOn] = useState(() => new Set())
  const all = on.size === config.reasons.length

  const flip = (i, e) => {
    const r = e.currentTarget.getBoundingClientRect()
    if (!on.has(i)) burst(r.left + r.width / 2, r.top + r.height / 2, 8)
    setOn((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  }

  return (
    <>
      <h2 className="script">{config.reasonsTitle}</h2>
      <p className="sub">{config.reasonsSub}</p>
      <div className="cards">
        {config.reasons.map((r, i) => (
          <button
            key={i}
            className={'flip' + (on.has(i) ? ' on' : '')}
            onClick={(e) => flip(i, e)}
            aria-pressed={on.has(i)}
          >
            <span className="flip-inner">
              <span className="face front">
                <span className="emoji">{r.emoji}</span>
                <span className="t">{r.front}</span>
              </span>
              <span className="face back">{r.back}</span>
            </span>
          </button>
        ))}
      </div>
      {all && <p className="script done-line">{config.reasonsDone}</p>}
    </>
  )
}
