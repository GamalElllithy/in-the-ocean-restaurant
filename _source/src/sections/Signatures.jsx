import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Signatures() {
  const { lang } = useLang()
  const ref = useReveal()
  const picks = ['11', '15', '20', '24']
  const items = picks.map((id) => DISHES.find((d) => d.id === id))

  return (
    <section className="section sig" ref={ref}>
      <div className="wrap">
        <div className="sig__head">
          <div>
            <p className="eyebrow reveal">{lang === 'ar' ? '٠٤ — أطباق التوقيع' : '04 — Signature Dishes'}</p>
            <h2 className="reveal">{lang === 'ar' ? 'أربع أطباق بنتعرف بيها' : 'Four plates we are known for'}</h2>
          </div>
          <p className="lede reveal">
            {lang === 'ar'
              ? 'لو أول مرة تيجي، ابدأ من هنا. دي الأطباق اللي الناس بترجع عشانها.'
              : 'If it is your first time, start here. These are the plates people come back for.'}
          </p>
        </div>
        <div className="sig__list">
          {items.map((d, i) => (
            <article className="sig__item reveal" key={d.id}>
              <figure className="sig__figure">
                <img src={`img/dishes/${d.id}-1400.avif`} alt={pick(d, lang).name} loading="lazy" />
              </figure>
              <div className="sig__body">
                <span className="sig__num">{String(i + 1).padStart(2, '0')} — {money(d.price, lang)}</span>
                <h3>{pick(d, lang).name}</h3>
                <p className="lede">{pick(d, lang).desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
