import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function Cursor() {
  const dot = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = dot.current
    if (!el) return
    const root = document.documentElement
    root.classList.add('has-cursor')
    const xTo = gsap.quickTo(el, 'x', { duration: 0.42, ease: 'power3' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.42, ease: 'power3' })
    let label = ''
    const onMove = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      const hit = e.target.closest && e.target.closest('[data-cursor]')
      const next = hit ? hit.getAttribute('data-cursor') : ''
      if (next !== label) {
        label = next
        el.dataset.label = next
        el.classList.toggle('is-big', !!next)
      }
    }
    const down = () => el.classList.add('is-down')
    const up = () => el.classList.remove('is-down')
    const out = () => el.classList.remove('is-big')
    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseleave', out)
    return () => {
      root.classList.remove('has-cursor')
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseleave', out)
    }
  }, [])
  return <div className="cur" ref={dot} aria-hidden="true" />
}
