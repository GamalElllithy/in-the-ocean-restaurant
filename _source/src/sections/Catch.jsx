import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Catch() {
  const { lang } = useLang()
  const ref = useReveal()
  return (
    <section className="section catch" ref={ref}>
      <div className="wrap">
        <div className="catch__head">
          <div>
            <p className="eyebrow reveal">{lang === 'ar' ? '٠٦ — صيد اليوم' : '06 — Today’s Catch'}</p>
            <h2 className="reveal">{lang === 'ar' ? 'طازج من البحر. بيتقدّم بشغف.' : 'Fresh from the sea. Served with passion.'}</h2>
          </div>
          <p className="lede reveal">
            {lang === 'ar'
              ? 'الأسعار بالكيلو، وبتتغيّر مع السوق. اسأل الجرسون على صيد النهاردة — القائمة بتتكتب بعد ما المراكب ترجع.'
              : 'Priced by weight, and it moves with the market. Ask your waiter what came in this morning — the list is written after the boats land.'}
          </p>
        </div>
        <div className="catch__list">
          {CATCH.map((c) => {
            const t = pick(c, lang)
            return (
              <div className="catch__row reveal" key={c.id}>
                <img src={`img/catch/${c.img}-600.jpg`} alt={t.name} loading="lazy" />
                <span className="catch__name">{t.name}</span>
                <span className="catch__prep">{t.prep}</span>
                <span className="catch__price">{t.price}</span>
                <span className="catch__note">{t.note}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
