import { useState } from 'react'
import { config } from './config'
import FloatingHearts from './components/FloatingHearts.jsx'
import Bursts from './components/Bursts.jsx'
import Envelope from './components/Envelope.jsx'
import Hero from './components/Hero.jsx'
import Reveal from './components/Reveal.jsx'
import Nakupenda from './components/Nakupenda.jsx'
import Counter from './components/Counter.jsx'
import Reasons from './components/Reasons.jsx'
import Gallery from './components/Gallery.jsx'
import Letter from './components/Letter.jsx'
import Question from './components/Question.jsx'
import Wishes from './components/Wishes.jsx'
import Heartbeat from './components/Heartbeat.jsx'
import Install from './components/Install.jsx'
import Music from './components/Music.jsx'

export default function App() {
  const [opened, setOpened] = useState(false)
  const hasPhotos = Array.isArray(config.photos) && config.photos.length > 0

  return (
    <>
      <FloatingHearts />
      <Bursts />
      <Music />
      {!opened && (
        <Envelope
          her={config.her}
          onOpen={() => {
            setOpened(true)
            window.scrollTo(0, 0)
          }}
        />
      )}
      {opened && (
        <main className="app fade-in">
          <Hero lines={config.heroLines} name={config.her} eyebrow={config.heroEyebrow} />
          <Reveal><Nakupenda /></Reveal>
          <Reveal><Counter /></Reveal>
          <Reveal><Reasons /></Reveal>
          {hasPhotos && <Reveal><Gallery /></Reveal>}
          <Reveal><Letter /></Reveal>
          <Reveal><Wishes /></Reveal>
          <Reveal><Question /></Reveal>
          <Reveal><Heartbeat /></Reveal>
          <Reveal className="footer">
            <p className="script sign-big">
              {config.signOff} {config.him} 💜
            </p>
            <Install />
          </Reveal>
        </main>
      )}
    </>
  )
}
