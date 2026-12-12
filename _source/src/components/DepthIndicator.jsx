import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useLang } from '../lib'

const ZONES = [
  { key: 'surface', en: 'SURFACE', ar: 'السطح' },
  { key: 'reef', en: 'REEF', ar: 'الشعاب' },
  { key: 'deep', en: 'DEEP', ar: 'الأعماق' },
]

export default function DepthIndicator() {
  const { lang } = useLang()
  const fill = useRef(null)
  const [zone, setZone] = useState(0)

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress
        if (fill.current) gsap.set(fill.current, { scaleY: Math.max(0.03, p) })
        const z = p < 0.36 ? 0 : p < 0.72 ? 1 : 2
        setZone((prev) => (prev === z ? prev : z))
      },
    })
    return () => st.kill()
  }, [])

  return (
    <div className="depth" data-zone={zone} aria-hidden="true">
      <span className="depth__track">
        <span className="depth__fill" ref={fill} />
      </span>
      <span className="depth__labels">
        {ZONES.map((z, i) => (
          <span className={'depth__label' + (i === zone ? ' is-on' : '')} key={z.key}>
            {lang === 'ar' ? z.ar : z.en}
          </span>
        ))}
      </span>
    </div>
  )
}
