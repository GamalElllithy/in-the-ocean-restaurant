import React, { useRef } from 'react'
import gsap from 'gsap'
import { reduced } from '../motion'

export default function Magnetic({ children, strength = 0.26, className = '' }) {
  const ref = useRef(null)
  const move = (e) => {
    if (reduced()) return
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    gsap.to(el, {
      x: (e.clientX - (r.left + r.width / 2)) * strength,
      y: (e.clientY - (r.top + r.height / 2)) * strength,
      duration: 0.45,
      ease: 'power3.out',
    })
  }
  const leave = () => {
    if (!ref.current) return
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.8, ease: 'elastic.out(1, 0.55)' })
  }
  return (
    <span className={'mag ' + className} ref={ref} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </span>
  )
}
