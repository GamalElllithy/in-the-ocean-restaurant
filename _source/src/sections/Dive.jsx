import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Dive() {
  const { lang } = useLang()
  const ref = useReveal()
  const tiers = [
    {
      depth: '0–10m',
      en: { name: 'Surface', line: 'Fresh. Light. Pure.', desc: 'Oysters, prawns and cold plates. The part of the sea that meets the sun.' },
      ar: { name: 'السطح', line: 'طازج. خفيف. صافي.', desc: 'محار وجمبري وأطباق باردة. الجزء اللي بيقابل الشمس من البحر.' },
    },
    {
      depth: '10–40m',
      en: { name: 'Reef', line: 'Rich. Unique. Memorable.', desc: 'Our own recipes, built over years: sayadeya, black ink risotto, thermidor.' },
      ar: { name: 'الشعاب', line: 'غني. مختلف. مش بيتنسي.', desc: 'وصفاتنا إحنا، اتبنت على سنين: صيادية، ريزوتو بالحبر، وثيرميدور.' },
    },
    {
      depth: '40–120m',
      en: { name: 'The Deep', line: 'Bold. Grilled. Unforgettable.', desc: 'Whole fish over charcoal, lobster tails, octopus braised then charred.' },
      ar: { name: 'العمق', line: 'جسور. مشوي. مش بيتنسي.', desc: 'سمك كامل على الفحم، ذيول لوبستر، وأوكتوبس مستوي على نار هادية ومتشوّح.' },
    },
  ]

  return (
    <section className="section dive" id="story" ref={ref}>
      <div className="wrap dive__grid">
        <div>
          <p className="eyebrow reveal">{lang === 'ar' ? '٠٢ — انزل جوّه عالمنا' : '02 — Dive Into Our World'}</p>
          <h2 className="reveal">
            {lang === 'ar' ? (
              <>المطعم بيبدأ من السطح<br />وينتهي في العمق.</>
            ) : (
              <>The restaurant starts at the surface<br />and ends in the deep.</>
            )}
          </h2>
          <p className="lede reveal">
            {lang === 'ar'
              ? 'IN THE OCEAN مش مطعم سمك بس. كل قاعة فيه على عمق مختلف: أول ما تدخل تلاقي نور وملح وهوا، وكل ما تنزل جوّه الصالة الصوت يهدى واللون يغمق، لحد ما توصل لطربيزة في أهدى نقطة في المكان. الأكل بيمشي مع النزلة دي: من المحار والجمبري لفوق، لحد الفحم واللوبستر والأوكتوبس تحت.'
              : 'IN THE OCEAN is not one room. It is a descent. You come in at the surface, in light and salt air, and the room gets quieter and darker as you go, until you are sitting at the stillest table in the house. The menu follows the same line: oysters and prawns up top, charcoal, lobster and octopus further down.'}
          </p>
        </div>
        <figure className="dive__figure reveal">
          <img src="img/space/space-05-1600.jpg" alt={lang === 'ar' ? 'قاعة المطعم بالليل' : 'The dining room at night'} loading="lazy" />
        </figure>
      </div>

      <div className="wrap">
        <div className="tiers">
          {tiers.map((t) => {
            const c = pick(t, lang)
            return (
              <article className="tier reveal" key={t.depth}>
                <span className="tier__depth">{t.depth}</span>
                <div>
                  <div className="tier__name">{c.name}</div>
                  <div className="tier__line">{c.line}</div>
                </div>
                <p className="tier__desc" style={{ margin: 0 }}>{c.desc}</p>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
