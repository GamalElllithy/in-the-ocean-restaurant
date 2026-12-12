import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { Menu as MenuIcon, X, ArrowUpRight } from 'lucide-react'
import { useLang } from '../lib'
import { waveTo } from '../motion'

const LINKS = [
  { to: '/menu', en: 'Menu', ar: 'القائمة' },
  { to: '/fresh-catch', en: 'Fresh Catch', ar: 'صيد اليوم' },
  { to: '/ocean-world', en: 'Ocean World', ar: 'عالم المحيط' },
  { to: '/experience', en: 'Experience', ar: 'التجربة' },
  { to: '/gallery', en: 'Gallery', ar: 'الصور' },
  { to: '/story', en: 'Our Story', ar: 'حكايتنا' },
]

const ALL = [
  ...LINKS,
  { to: '/fresh-catch', en: 'Fresh Catch', ar: 'صيد اليوم' },
  { to: '/gallery', en: 'Gallery', ar: 'الصور' },
  { to: '/reservations', en: 'Reservations', ar: 'الحجز' },
]

export default function Nav() {
  const { lang, setLang } = useLang()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [stuck, setStuck] = useState(false)
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState({ left: 0, width: 0, ready: false })
  const linksRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => setOpen(false), [pathname])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  useLayoutEffect(() => {
    const measure = () => {
      const box = linksRef.current
      if (!box) return
      const active = box.querySelector('.nav2__link.is-active')
      if (!active) {
        setPos((p) => ({ ...p, width: 0 }))
        return
      }
      setPos({ left: active.offsetLeft, width: active.offsetWidth, ready: true })
    }
    measure()
    const t = setTimeout(measure, 260)
    window.addEventListener('resize', measure)
    return () => {
      clearTimeout(t)
      window.removeEventListener('resize', measure)
    }
  }, [pathname, lang])

  const go = (to) => (e) => {
    e.preventDefault()
    if (to === pathname) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    waveTo(navigate, to)
  }

  const toggleLang = () => setLang(lang === 'en' ? 'ar' : 'en')

  return (
    <>
      <header className={'nav2' + (stuck ? ' is-stuck' : '') + (open ? ' is-open' : '')}>
        <a className="nav2__mark" href="/" onClick={go('/')} data-cursor="">
          IN THE OCEAN
        </a>

        <nav className="nav2__links" ref={linksRef}>
          <span
            className="nav2__wave"
            style={{ transform: `translateX(${pos.left}px)`, width: pos.width, opacity: pos.ready ? 1 : 0 }}
          />
          {LINKS.map((l) => (
            <a
              key={l.to}
              className={'nav2__link' + (pathname === l.to ? ' is-active' : '')}
              href={l.to}
              onClick={go(l.to)}
            >
              {lang === 'ar' ? l.ar : l.en}
            </a>
          ))}
        </nav>

        <div className="nav2__right">
          <button className="nav2__lang" onClick={toggleLang} aria-label="Switch language">
            <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
            <i>/</i>
            <span className={lang === 'ar' ? 'is-on' : ''}>AR</span>
          </button>
          <a className="btn btn--solid nav2__cta" href="/reservations" onClick={go('/reservations')} data-cursor="BOOK">
            {lang === 'ar' ? 'احجز طاولة' : 'Book a table'}
          </a>
          <button className="nav2__burger" onClick={() => setOpen(true)} aria-label="Open menu">
            <MenuIcon size={20} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="sheet"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.62, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="sheet__bg" />
            <div className="sheet__top">
              <span className="nav2__mark">IN THE OCEAN</span>
              <button className="sheet__close" onClick={() => setOpen(false)} aria-label="Close menu">
                <X size={22} />
              </button>
            </div>
            <nav className="sheet__links">
              {ALL.map((l, i) => (
                <motion.a
                  key={l.to}
                  href={l.to}
                  onClick={go(l.to)}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.12 + i * 0.045, duration: 0.5, ease: 'power3.out' }}
                >
                  <span className="sheet__num">{String(i + 1).padStart(2, '0')}</span>
                  {lang === 'ar' ? l.ar : l.en}
                  <ArrowUpRight size={18} />
                </motion.a>
              ))}
            </nav>
            <div className="sheet__foot">
              <button className="nav2__lang" onClick={toggleLang}>
                <span className={lang === 'en' ? 'is-on' : ''}>EN</span>
                <i>/</i>
                <span className={lang === 'ar' ? 'is-on' : ''}>AR</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
