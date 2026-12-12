import React, { useEffect, useRef } from 'react'
import { revealWords } from '../motion'

export default function PageHead({ eyebrow, title, lede, tone = 'light', children }) {
  const ref = useRef(null)
  useEffect(() => {
    const tl = revealWords(ref.current, { delay: 0.15 })
    return () => tl && tl.kill()
  }, [title])
  const words = String(title || '').split(' ')
  return (
    <header className={'pghead pghead--' + tone} ref={ref}>
      <div className="shell">
        {eyebrow && <p className="label pghead__eb">{eyebrow}</p>}
        <h1 className="pghead__title">
          {words.map((w, i) => (
            <span className="wl" key={i}>
              <span>{w}</span>
            </span>
          ))}
        </h1>
        {lede && <p className="pghead__lede">{lede}</p>}
        {children}
      </div>
    </header>
  )
}
