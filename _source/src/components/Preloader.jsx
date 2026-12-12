import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Preloader() {
  const [done, setDone] = React.useState(false)
  const ref = useRef(null)
  useEffect(() => {
    let seen = false
    try {
      seen = sessionStorage.getItem('ito-loaded') === '1'
    } catch (e) {}
    if (seen) {
      setDone(true)
      return
    }
    const el = ref.current
    if (!el) return
    const tl = gsap.timeline({
      onComplete: () => {
        try {
          sessionStorage.setItem('ito-loaded', '1')
        } catch (e) {}
        setDone(true)
      },
    })
    tl.to('.pre__mark', { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' })
      .fromTo('.pre__path', { strokeDashoffset: 620 }, { strokeDashoffset: 0, duration: 1.15, ease: 'power2.inOut' }, '-=0.45')
      .to('.pre__mark', { opacity: 0, y: -10, duration: 0.4, ease: 'power2.in' }, '+=0.1')
      .to(el, { yPercent: -100, duration: 0.9, ease: 'power3.inOut' })
    return () => tl.kill()
  }, [])
  if (done) return null
  return (
    <div className="pre" ref={ref} aria-hidden="true">
      <span className="pre__mark">
        <span className="pre__name">IN THE OCEAN</span>
        <svg className="pre__wave" viewBox="0 0 420 60" fill="none" preserveAspectRatio="none">
          <path
            className="pre__path"
            d="M2 40C40 40 58 16 96 16s56 24 94 24 58-24 96-24 56 24 94 24 36-8 38-10"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            pathLength="620"
          />
        </svg>
      </span>
    </div>
  )
}
