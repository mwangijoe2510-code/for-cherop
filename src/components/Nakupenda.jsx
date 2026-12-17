import { useState } from 'react'
import { config } from '../config'
import { burst } from './Bursts.jsx'

export default function Nakupenda() {
  const [n, setN] = useState(0)
  const notes = config.nakupendaNotes
  const note = n > 0 ? notes[(n - 1) % notes.length] : null

  const tap = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2, 28)
    navigator.vibrate?.([30, 40, 30])
    setN((c) => c + 1)
  }

  let idx = 0
  return (
    <>
      <p className="hero-eyebrow">{config.nakupendaEyebrow}</p>
      <button className="naku" onClick={tap} aria-label={config.nakupendaWord}>
        {config.nakupendaWord.split(' ').map((word, wi) => (
          <span key={wi} className="naku-word">
            {[...word].map((ch) => (
              <span key={idx} className="naku-l" style={{ animationDelay: `${idx++ * 0.12}s` }}>
                {ch}
              </span>
            ))}
          </span>
        ))}
      </button>
      <div key={n} className="naku-note">
        {note ? <p className="script sw">{note}</p> : <p className="sub">{config.nakupendaSub}</p>}
      </div>
    </>
  )
}
