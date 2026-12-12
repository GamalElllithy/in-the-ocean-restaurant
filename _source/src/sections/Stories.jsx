import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Stories() {
  const { lang } = useLang()
  const ref = useReveal()
  const avg = (STORIES.reduce((s, x) => s + x.rating, 0) / STORIES.length).toFixed(1)
  const featured = STORIES.find((s) => s.featured) || STORIES[0]
  const rest = STORIES.filter((s) => s !== featured)

  return (
    <section className="section stories" ref={ref}>
      <div className="wrap">
        <div className="stories__head">
          <div>
            <p className="eyebrow reveal">{lang === 'ar' ? '٠٩ — كلام الضيوف' : '09 — Guest Stories'}</p>
            <h2 className="reveal">{lang === 'ar' ? 'اللي بيقوله اللي زارونا' : 'What our guests say'}</h2>
          </div>
          <div className="rating reveal">
            <div className="rating__row">
              <span className="rating__num">{lang === 'ar' ? avg.replace('.', '٫') : avg}</span>
              <span className="rating__of">/ 5</span>
            </div>
            <Stars n={5} size={15} />
            <span className="rating__meta">
              {lang === 'ar' ? `من ${STORIES.length} ضيوف في آخر شهور` : `From ${STORIES.length} recent guests`}
            </span>
          </div>
        </div>

        <div className="stories__grid">
          <article className="story story--feature reveal">
            <Stars n={featured.rating} size={15} />
            <blockquote>“{pick(featured, lang)}”</blockquote>
            <div className="story__by">
              <span className="story__name">{pick(featured.name, lang)}</span>
              <span className="story__meta">{pick(featured.meta, lang)}</span>
            </div>
          </article>

          {rest.map((s) => (
            <article className="story reveal" key={s.id}>
              <Stars n={s.rating} />
              <blockquote>“{pick(s, lang)}”</blockquote>
              <div className="story__by">
                <span className="story__name">{pick(s.name, lang)}</span>
                <span className="story__meta">{pick(s.meta, lang)}</span>
              </div>
            </article>
          ))}

          <article className="story story--cta reveal">
            <p className="story__eyebrow">{lang === 'ar' ? 'الحجز' : 'Reservations'}</p>
            <h3>{lang === 'ar' ? 'خليها ليلتك الجاية.' : 'Make it your next night out.'}</h3>
            <a href="#reserve" onClick={(e) => { e.preventDefault(); const el = document.querySelector('#reserve'); el && el.scrollIntoView({ behavior: 'smooth' }) }}>
              {lang === 'ar' ? 'احجز طاولة' : 'Book a table'} <ArrowUpRight size={14} />
            </a>
          </article>
        </div>
      </div>
    </section>
  )
}
