import { useEffect, useState } from 'react'

export default function Install() {
  const [evt, setEvt] = useState(null)
  const [installed, setInstalled] = useState(false)
  const [help, setHelp] = useState(false)

  const standalone =
    window.matchMedia?.('(display-mode: standalone)').matches || window.navigator.standalone === true
  const ua = navigator.userAgent
  const isIOS = /iphone|ipad|ipod/i.test(ua)
  const inApp = /FBAN|FBAV|Instagram|WhatsApp|Line\//i.test(ua)

  useEffect(() => {
    const before = (e) => {
      e.preventDefault()
      setEvt(e)
    }
    const done = () => setInstalled(true)
    window.addEventListener('beforeinstallprompt', before)
    window.addEventListener('appinstalled', done)
    return () => {
      window.removeEventListener('beforeinstallprompt', before)
      window.removeEventListener('appinstalled', done)
    }
  }, [])

  if (standalone || installed) {
    return <p className="small">Saved on your phone 💗 I am always one tap away.</p>
  }

  const click = async () => {
    if (evt) {
      evt.prompt()
      await evt.userChoice
      setEvt(null)
    } else {
      setHelp(true)
    }
  }

  return (
    <div className="install">
      <button className="btn" onClick={click}>
        Keep this on your phone 📱💗
      </button>
      {help && (
        <p className="small help">
          {isIOS
            ? 'Open this link in Safari, tap the Share button, then “Add to Home Screen”.'
            : 'Open this link in Chrome, tap the ⋮ menu, then “Install app” (or “Add to Home screen”).'}
          {inApp && ' (If you are inside WhatsApp right now, use the ⋮ menu and choose “Open in browser” first.)'}
        </p>
      )}
    </div>
  )
}
