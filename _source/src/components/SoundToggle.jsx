import React, { useEffect, useRef, useState } from 'react'
import { Waves, VolumeX } from 'lucide-react'
import { useLang } from '../lib'
import seaLoop from '../assets/audio/sea-loop.mp3'

/* Optional ocean ambience. Never autoplays: the audio element is only created
   after the guest presses the button. */
export default function SoundToggle() {
  const { lang } = useLang()
  const [on, setOn] = useState(false)
  const audio = useRef(null)
  const t = (en, ar) => (lang === 'ar' ? ar : en)

  useEffect(() => {
    return () => {
      if (audio.current) {
        audio.current.pause()
        audio.current = null
      }
    }
  }, [])

  const toggle = () => {
    if (!audio.current) {
      const a = new Audio()
      a.src = seaLoop
      a.loop = true
      a.volume = 0
      audio.current = a
    }
    const a = audio.current
    if (on) {
      const fade = setInterval(() => {
        a.volume = Math.max(0, a.volume - 0.06)
        if (a.volume <= 0.001) {
          clearInterval(fade)
          a.pause()
        }
      }, 40)
      setOn(false)
    } else {
      a.play()
        .then(() => {
          const fade = setInterval(() => {
            a.volume = Math.min(0.42, a.volume + 0.05)
            if (a.volume >= 0.419) clearInterval(fade)
          }, 40)
        })
        .catch(() => setOn(false))
      setOn(true)
    }
  }

  return (
    <button
      type="button"
      className={'sound' + (on ? ' is-on' : '')}
      onClick={toggle}
      aria-pressed={on}
      aria-label={on ? t('Turn the ocean sound off', 'اقفل صوت البحر') : t('Turn the ocean sound on', 'شغّل صوت البحر')}
      data-cursor={on ? 'OFF' : 'SOUND'}
    >
      {on ? <Waves size={15} strokeWidth={1.4} /> : <VolumeX size={15} strokeWidth={1.4} />}
      <span>{on ? t('Ocean sound on', 'صوت البحر شغال') : t('Ocean sound', 'صوت البحر')}</span>
    </button>
  )
}
