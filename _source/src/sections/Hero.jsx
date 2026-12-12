import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Hero({ onGo }) {
  const { lang } = useLang()
  const root = useRef(null)
  const [videoOk, setVideoOk] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const m = window.matchMedia('(max-width: 860px)').matches
    setMobile(m)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce) setVideoOk(true)
  }, [])

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero__title i', { yPercent: 108, duration: 1.5, stagger: 0.12 }, 0.15)
      .from('.hero__sub', { y: 22, opacity: 0, duration: 1.1 }, 0.7)
      .from('.hero__actions', { y: 18, opacity: 0, duration: 1 }, 0.9)
      .from('.hero__meta > *', { opacity: 0, y: 10, duration: 0.8, stagger: 0.1 }, 1)
      .from('.scrollcue', { opacity: 0, duration: 1 }, 1.2)

    gsap.fromTo('.hero__media video, .hero__media img', { scale: 1.02 }, { scale: 1.14, duration: 18, ease: 'none' })

    gsap.to('.hero__media', {
      scale: 1.1,
      yPercent: 8,
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to('.hero__deep', {
      opacity: 1,
      scrollTrigger: { trigger: root.current, start: '35% top', end: 'bottom top', scrub: true },
    })
    gsap.to('.hero__scrim', {
      opacity: 1,
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, { scope: root })

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero__media">
        {videoOk ? (
          <video
            src={mobile ? 'video/ocean-hero-portrait.mp4' : 'video/ocean-hero.mp4'}
            poster="img/hero-poster.jpg"
            autoPlay muted loop playsInline preload="metadata"
          />
        ) : (
          <img src="img/hero-poster.jpg" alt="" />
        )}
        <video className="hero__deep" src="video/ocean-deep.mp4" poster="img/hero-poster.jpg" autoPlay muted loop playsInline preload="none" style={{ opacity: 0 }} />
      </div>
      <div className="hero__scrim" style={{ opacity: 0.62 }} />

      <div className="hero__meta">
        <span>{lang === 'ar' ? 'مأكولات بحرية · فحم وبحر' : 'Seafood · Charcoal and sea'}</span>
        <span>{pick(SITE.hours, lang)}</span>
      </div>

      <div className="hero__inner">
        <div>
          <h1 className="hero__title">
            <span><i>In The</i></span>
            <span><i>Ocean</i></span>
          </h1>
          <p className="hero__kicker">
            {lang === 'ar' ? 'البحر مش مجرد مكان… البحر عالم من النكهات.' : 'The ocean is calling.'}
          </p>
          <p className="hero__sub">
            {lang === 'ar'
              ? 'تجربة كاملة تحت الموج: سمك على الفحم، محار يُفتح وقت الطلب، وسفرة هادية على عمق واحد.'
              : 'A different world of seafood, flavour and unforgettable moments.'}
          </p>
          <div className="hero__actions">
            <button className="btn btn--solid" onClick={() => onGo('#story')}>
              {lang === 'ar' ? 'ادخل التجربة' : 'Explore the Experience'}
              <ArrowRight size={15} />
            </button>
            <button className="btn btn--ghost" onClick={() => onGo('#menu')}>
              {lang === 'ar' ? 'شوف القائمة' : 'See the Menu'}
            </button>
          </div>
        </div>

        <figure className="hero__dish">
          <img src="img/hero-dish-1200.jpg" alt={lang === 'ar' ? 'برج المحيط' : 'Royal Seafood Tower'} />
          <figcaption>{lang === 'ar' ? 'برج المحيط — للتلاتة' : 'Royal Seafood Tower — for three'}</figcaption>
        </figure>
      </div>

      <div className="scrollcue">
        <span>{lang === 'ar' ? 'انزل' : 'Dive'}</span>
        <span className="scrollcue__line" />
        <ChevronDown size={14} />
      </div>
    </section>
  )
}
