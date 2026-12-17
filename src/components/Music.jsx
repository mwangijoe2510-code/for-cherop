import { useEffect, useRef, useState } from 'react'
import { config } from '../config'

export default function Music() {
  const ref = useRef(null)
  const [on, setOn] = useState(false)

  useEffect(() => {
    const start = () => {
      ref.current?.play().then(() => setOn(true)).catch(() => {})
    }
    window.addEventListener('love-open', start)
    return () => window.removeEventListener('love-open', start)
  }, [])

  if (!config.music) return null

  const toggle = () => {
    const a = ref.current
    if (a.paused) {
      a.play().then(() => setOn(true)).catch(() => {})
    } else {
      a.pause()
      setOn(false)
    }
  }

  return (
    <>
      <audio ref={ref} src={config.music} loop preload="auto" />
      <button className={'music' + (on ? ' on' : '')} onClick={toggle} aria-label="Toggle music">
        {on ? '🎶' : '🎵'}
      </button>
    </>
  )
}
