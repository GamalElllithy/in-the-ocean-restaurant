import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Atmosphere() {
  const { lang } = useLang()
  const ref = useReveal()
  return (
    <section className="section space" id="experience" ref={ref}>
      <div className="wrap">
        <div className="space__head">
          <div>
            <p className="eyebrow reveal">{lang === 'ar' ? '٠٧ — المكان' : '07 — The Atmosphere'}</p>
            <h2 className="reveal">
              {lang === 'ar' ? 'أكتر من مطعم. تجربة محيط.' : 'More than a restaurant. An ocean experience.'}
            </h2>
          </div>
          <p className="lede reveal">
            {lang === 'ar'
              ? 'نور أزرق هادي، حجر طبيعي، وطاولات بعيدة عن بعضها. المكان متصمّم عشان تسمع اللي معاك، مش الموسيقى.'
              : 'Low blue light, natural stone, tables set far apart. The room is built so you hear the person across from you, not the music.'}
          </p>
        </div>
        <div className="space__strip">
          {SPACE.map((s) => (
            <figure className="space__item reveal" key={s.id}>
              <img src={`img/space/${s.id}-1600.jpg`} alt={pick(s, lang)} loading="lazy" />
              <span>{pick(s, lang)}</span>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
