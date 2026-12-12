import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Footer({ onGo }) {
  const { lang } = useLang()
  return (
    <footer className="foot">
      <div className="foot__grid">
        <div>
          <div className="foot__mark">IN THE OCEAN</div>
          <p className="foot__tag">{pick(SITE.tagline, lang)}</p>
        </div>
        <div>
          <h4>{lang === 'ar' ? 'المواعيد' : 'Hours'}</h4>
          <p><Clock size={13} style={{ marginInlineEnd: 6, verticalAlign: -1 }} />{pick(SITE.hours, lang)}</p>
          <p>{lang === 'ar' ? 'الحجز بيتأكد على واتساب.' : 'Reservations are confirmed on WhatsApp.'}</p>
        </div>
        <div>
          <h4>{lang === 'ar' ? 'تواصل' : 'Contact'}</h4>
          <p><a href={SITE.phoneHref} dir="ltr" style={{ display: 'inline-block' }}>{SITE.phone}</a></p>
          <p><a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">WhatsApp</a></p>
        </div>
        <div>
          <h4>{lang === 'ar' ? 'الموقع' : 'The site'}</h4>
          <p><a href="#menu" onClick={(e) => { e.preventDefault(); onGo('#menu') }}>{lang === 'ar' ? 'القائمة' : 'Menu'}</a></p>
          <p><a href="#reserve" onClick={(e) => { e.preventDefault(); onGo('#reserve') }}>{lang === 'ar' ? 'الحجز' : 'Reservations'}</a></p>
          <p><a href="#experience" onClick={(e) => { e.preventDefault(); onGo('#experience') }}>{lang === 'ar' ? 'المكان' : 'The room'}</a></p>
        </div>
      </div>
      <div className="foot__base">
        <span>© {new Date().getFullYear()} IN THE OCEAN</span>
        <span>{lang === 'ar' ? 'الموقع من تصميم جمال الليثي' : 'Site by Gamal Ellithy'}</span>
      </div>
    </footer>
  )
}
