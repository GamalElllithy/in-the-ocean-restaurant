import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Philosophy() {
  const { lang } = useLang()
  const ref = useReveal()
  return (
    <section className="section philo" ref={ref}>
      <div className="wrap">
        <p className="eyebrow reveal">{lang === 'ar' ? '٠٨ — فلسفتنا' : '08 — Our Philosophy'}</p>
        <h2 className="reveal">{lang === 'ar' ? 'تلات حاجات بنشتغل بيها' : 'Three things we work by'}</h2>
        <div className="philo__grid">
          {PHILOSOPHY.map((p) => {
            const t = pick(p, lang)
            return (
              <article className="philo__item reveal" key={p.n}>
                <span className="philo__n">{p.n}</span>
                <h3>{t.t}</h3>
                <p>{t.d}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
