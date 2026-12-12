import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'

export const LangCtx = createContext({ lang: 'en', setLang: () => {} })
export const useLang = () => useContext(LangCtx)
export const pick = (obj, lang) => (obj && obj[lang] !== undefined ? obj[lang] : obj && obj.en)

export function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const items = el.querySelectorAll('.reveal')
    if (!items.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])
  return ref
}

export const money = (n, lang) => {
  const s = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { maximumFractionDigits: 0 }).format(n)
  return lang === 'ar' ? s + ' ج.م' : 'EGP ' + s
}

export function Stars({ n = 5, size = 13 }) {
  return (
    <span className="stars" aria-label={`${n} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} strokeWidth={1.2} className={i <= n ? 'star star--on' : 'star'} />
      ))}
    </span>
  )
}

export function useGo() {
  return (target) => {
    const el = typeof target === 'string' ? document.querySelector(target) : target
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -10 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }
}

export function usePageTheme(theme = 'light', nav = 'light') {
  useEffect(() => {
    const h = document.documentElement
    h.dataset.theme = theme
    h.dataset.nav = nav
  }, [theme, nav])
}

export function useReduced() {
  const [r, setR] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false
  )
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setR(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return r
}
