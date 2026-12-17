import { config } from '../config'
import { burst } from './Bursts.jsx'

export default function Vow() {
  const pop = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top + r.height / 2, 16)
    navigator.vibrate?.(20)
  }

  return (
    <>
      <h2 className="script">{config.promiseTitle}</h2>
      <blockquote className="promise" onClick={pop}>
        <p className="script">{config.promise}</p>
        <span className="promise-masks" aria-hidden="true">🎭💗🃏</span>
      </blockquote>
    </>
  )
}
