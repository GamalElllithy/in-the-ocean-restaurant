import React, { useEffect, useState } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'

// Router base: an absolute VITE_BASE wins; otherwise derive the folder the site
// is served from, so the same build works at a domain root or under /repo/.
const BASENAME = (() => {
  const b = import.meta.env.BASE_URL
  if (b && b.startsWith('/')) return b.replace(/\/$/, '')
  const seg = window.location.pathname.split('/').filter(Boolean)
  if (!seg.length) return '/'
  if (/\.html?$/.test(seg[seg.length - 1])) return seg.length > 1 ? '/' + seg[0] : '/'
  return '/' + seg[0]
})()
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'

import { LangCtx } from './lib'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import SoundToggle from './components/SoundToggle'

import Home from './pages/Home'
import Menu from './pages/Menu'
import FreshCatch from './pages/FreshCatch'
import OceanWorld from './pages/OceanWorld'
import Experience from './pages/Experience'
import Story from './pages/Story'
import Gallery from './pages/Gallery'
import Reservations from './pages/Reservations'

gsap.registerPlugin(ScrollTrigger)

function Smooth() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 })
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', ScrollTrigger.update)
    window.__lenis = lenis
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])
  return null
}

function RouteReset({ children }) {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
    const t = setTimeout(() => ScrollTrigger.refresh(), 260)
    return () => clearTimeout(t)
  }, [pathname])
  return children
}

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem('ito-lang') || 'en'
    } catch (e) {
      return 'en'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try {
      localStorage.setItem('ito-lang', lang)
    } catch (e) {}
  }, [lang])

  return (
    <BrowserRouter basename={BASENAME}>
      <LangCtx.Provider value={{ lang, setLang }}>
        <Smooth />
        <Preloader />
        <Cursor />
        <SoundToggle />
        <div id="wave" className="wave" aria-hidden="true">
          <span className="wave__crest" />
          <span className="wave__mark">IN THE OCEAN</span>
        </div>
        <Nav />
        <RouteReset>
          <main className="app">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/fresh-catch" element={<FreshCatch />} />
              <Route path="/ocean-world" element={<OceanWorld />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/story" element={<Story />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </main>
          <Footer />
        </RouteReset>
      </LangCtx.Provider>
    </BrowserRouter>
  )
}
