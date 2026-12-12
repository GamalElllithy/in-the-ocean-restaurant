import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function MenuSection() {
  const { lang } = useLang()
  const ref = useReveal()
  const [active, setActive] = useState('surface')
  const [open, setOpen] = useState(null)

  const counts = useMemo(() => {
    const c = {}
    DISHES.forEach((d) => { c[d.cat] = (c[d.cat] || 0) + 1 })
    return c
  }, [])

  const list = DISHES.filter((d) => d.cat === active)

  const pattern = ['dish--wide', '', 'dish--tall', '', 'dish--tall', 'dish--wide', '', '']

  return (
    <section className="section menu" id="menu" ref={ref}>
      <div className="wrap">
        <div className="menu__head">
          <div>
            <p className="eyebrow reveal">{lang === 'ar' ? '٠٣ — قائمة المحيط' : '03 — The Ocean Menu'}</p>
            <h2 className="reveal">{lang === 'ar' ? 'استكشف الأعماق' : 'Explore the Depths'}</h2>
          </div>
          <p className="lede reveal">
            {lang === 'ar'
              ? 'اختار العمق اللي عايز تاكل منه. كل مجموعة ليها أطباقها وطريقتها في التقديم.'
              : 'Choose the depth you want to eat from. Each collection has its own dishes and its own way of arriving at the table.'}
          </p>
        </div>

        <div className="tabs reveal">
          {COLLECTIONS.map((c) => (
            <button
              key={c.id}
              className={'tab' + (active === c.id ? ' is-on' : '')}
              onClick={() => setActive(c.id)}
            >
              {pick(c, lang)}
              <b>{counts[c.id] || 0}</b>
            </button>
          ))}
        </div>

        <div className="dishes">
          {list.map((d, i) => (
            <article className={'dish reveal ' + pattern[i % pattern.length]} key={d.id}>
              <button className="dish__frame" onClick={() => setOpen(d)} aria-label={pick(d, lang).name}>
                <img src={`img/dishes/${d.id}-640.jpg`} alt={pick(d, lang).name} loading="lazy" />
                {d.badge && (
                  <span className="dish__badge">
                    {d.badge === 'signature'
                      ? (lang === 'ar' ? 'توقيع الشيف' : 'Signature')
                      : (lang === 'ar' ? 'اختيار الشيف' : "Chef's Choice")}
                  </span>
                )}
              </button>
              <div className="dish__row">
                <h3 className="dish__name">{pick(d, lang).name}</h3>
                <span className="dish__price">
                  {money(d.price, lang)}{d.serves ? ' · ' + pick(d.serves, lang) : ''}
                </span>
              </div>
              <p className="dish__desc">{pick(d, lang).desc}</p>
              <button className="dish__open" onClick={() => setOpen(d)}>
                {lang === 'ar' ? 'شوف الطبق' : 'View Dish'} <ArrowUpRight size={13} />
              </button>
            </article>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && <DishModal dish={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  )
}

export function DishModal({ dish, onClose }) {
  const { lang } = useLang()
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev }
  }, [onClose])

  return (
    <motion.div
      className="modal"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      onClick={onClose}
    >
      <motion.div
        className="modal__card"
        initial={{ y: 24, opacity: 0, scale: 0.99 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 16, opacity: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <img src={`img/dishes/${dish.id}-1400.avif`} alt={pick(dish, lang).name} />
        <div className="modal__body">
          <span className="modal__price">{money(dish.price, lang)}{dish.serves ? ' · ' + pick(dish.serves, lang) : ''}</span>
          <h3>{pick(dish, lang).name}</h3>
          <p>{pick(dish, lang).desc}</p>
          <div>
            <a className="btn btn--solid" href="#reserve" onClick={(e) => { e.preventDefault(); onClose(); setTimeout(() => { const el = document.querySelector('#reserve'); el && el.scrollIntoView({ behavior: 'smooth' }) }, 120) }}>
              {lang === 'ar' ? 'احجز طاولة' : 'Book a Table'}
            </a>
          </div>
        </div>
        <button className="modal__close" onClick={onClose} aria-label="Close"><X size={17} /></button>
      </motion.div>
    </motion.div>
  )
}
