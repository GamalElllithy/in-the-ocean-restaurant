import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Feast() {
  const { lang } = useLang()
  const ref = useReveal()
  const cells = ['01', '18', '07', '13', '24', '30', '21']
  const cls = ['cell-a', 'cell-b', 'cell-c', 'cell-d', 'cell-e', 'cell-f', 'cell-g']

  return (
    <section className="section feast" id="gallery" ref={ref}>
      <div className="wrap">
        <p className="eyebrow reveal">{lang === 'ar' ? '٠٥ — وليمة من الأعماق' : '05 — A Feast From The Deep'}</p>
        <h2 className="reveal">{lang === 'ar' ? 'الطعام هو البطل' : 'The food is the hero'}</h2>
        <div className="feast__grid">
          {cells.map((id, i) => {
            const d = DISHES.find((x) => x.id === id)
            return (
              <figure className={'feast__cell reveal ' + cls[i]} key={id}>
                <img src={`img/dishes/${id}-1400.avif`} alt={pick(d, lang).name} loading="lazy" />
                <figcaption className="feast__cap">
                  <strong>{pick(d, lang).name}</strong>
                  <span>{pick(d, lang).desc}</span>
                </figcaption>
              </figure>
            )
          })}
        </div>
      </div>
    </section>
  )
}
