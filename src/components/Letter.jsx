import { useState } from 'react'
import { config } from '../config'
import { burst } from './Bursts.jsx'

export default function Letter() {
  const [open, setOpen] = useState(false)

  const show = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top, 12)
    setOpen(true)
  }

  return (
    <>
      <h2 className="script">{config.letterTitle}</h2>
      {!open ? (
        <button className="btn" onClick={show}>
          {config.letterButton}
        </button>
      ) : (
        <article className="paper">
          {config.letter.map((p, i) => (
            <p key={i} style={{ animationDelay: `${i * 0.9}s` }} className={i === 0 ? 'script first' : ''}>
              {p}
            </p>
          ))}
          <p className="script sig" style={{ animationDelay: `${config.letter.length * 0.9}s` }}>
            {config.signOff} {config.him} {config.maskTrail}
          </p>
        </article>
      )}
    </>
  )
}
