import { useEffect, useState } from 'react'
import { config } from '../config'

function diff(start) {
  const ms = Math.max(0, Date.now() - new Date(start + 'T00:00:00').getTime())
  const s = Math.floor(ms / 1000)
  return {
    d: Math.floor(s / 86400),
    h: Math.floor((s % 86400) / 3600),
    m: Math.floor((s % 3600) / 60),
    s: s % 60,
  }
}

export default function Counter() {
  const [t, setT] = useState(() => diff(config.startDate))

  useEffect(() => {
    const id = setInterval(() => setT(diff(config.startDate)), 1000)
    return () => clearInterval(id)
  }, [])

  const pretty = new Date(config.startDate + 'T00:00:00').toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <h2 className="script">{config.counterTitle}</h2>
      <p className="sub">
        {config.counterSub} {pretty}
      </p>
      <div className="counter">
        {[
          ['days', t.d],
          ['hours', t.h],
          ['minutes', t.m],
          ['seconds', t.s],
        ].map(([label, v]) => (
          <div key={label} className="glass">
            <b>{v}</b>
            <span>{label}</span>
          </div>
        ))}
      </div>
    </>
  )
}
