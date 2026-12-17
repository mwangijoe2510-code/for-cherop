import { useEffect, useState } from 'react'

function useTypewriter(lines, speed = 55, pause = 800) {
  const [st, setSt] = useState({ l: 0, c: 0 })

  useEffect(() => {
    if (st.l >= lines.length) return
    const line = lines[st.l]
    const typing = st.c < line.length
    const t = setTimeout(
      () => setSt(typing ? { l: st.l, c: st.c + 1 } : { l: st.l + 1, c: 0 }),
      typing ? speed : pause
    )
    return () => clearTimeout(t)
  }, [st, lines, speed, pause])

  return { st, done: st.l >= lines.length }
}

export default function Hero({ lines, name, eyebrow }) {
  const { st, done } = useTypewriter(lines)

  return (
    <header className="hero">
      <p className="hero-eyebrow">{eyebrow}</p>
      <h1 className="script hero-name">{name}</h1>
      <div className="hero-lines" aria-live="polite">
        {lines.map((line, i) => {
          if (i > st.l) return null
          const text = i < st.l ? line : line.slice(0, st.c)
          const active = i === st.l
          return (
            <p key={i} className={active ? 'caret' : ''}>
              {text}
            </p>
          )
        })}
      </div>
      <p className={'scroll-hint' + (done ? ' show' : '')}>scroll down, there is more ↓</p>
    </header>
  )
}
