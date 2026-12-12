import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, X, Phone, Clock, Star, MapPin } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY, OCEAN_WORLD, EXPERIENCE } from '../data'
import { useLang, pick, useReveal, money, Stars, useGo } from '../lib'

export default function Reserve() {
  const { lang } = useLang()
  const ref = useReveal()
  const [form, setForm] = useState({ name: '', phone: '', guests: '2', date: '', time: '20:00', notes: '' })

  const submit = (e) => {
    e.preventDefault()
    const lines = lang === 'ar'
      ? ['حجز طاولة في IN THE OCEAN', `الاسم: ${form.name}`, `الموبايل: ${form.phone}`, `عدد الأفراد: ${form.guests}`, `التاريخ: ${form.date}`, `الوقت: ${form.time}`, form.notes ? `ملاحظات: ${form.notes}` : '']
      : ['Table reservation at IN THE OCEAN', `Name: ${form.name}`, `Phone: ${form.phone}`, `Guests: ${form.guests}`, `Date: ${form.date}`, `Time: ${form.time}`, form.notes ? `Notes: ${form.notes}` : '']
    const text = encodeURIComponent(lines.filter(Boolean).join('\n'))
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, '_blank', 'noopener')
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  return (
    <section className="section reserve" id="reserve" ref={ref}>
      <div className="reserve__bg">
        <img src="img/space/space-03-1600.jpg" alt="" loading="lazy" />
      </div>
      <div className="wrap reserve__inner">
        <div>
          <p className="eyebrow reveal">{lang === 'ar' ? '١٠ — الحجز' : '10 — Reservations'}</p>
          <h2 className="reveal">
            {lang === 'ar' ? 'طاولتك مستنياك تحت الموج.' : 'Your table is waiting beneath the waves.'}
          </h2>
          <p className="reserve__note reveal">
            {lang === 'ar'
              ? 'الحجز بيتأكد على واتساب في دقايق. للمجموعات فوق ٨ أفراد، كلّمنا على نفس الرقم.'
              : 'Reservations are confirmed on WhatsApp within minutes. For parties above eight, call the same number.'}
          </p>
          <p className="reserve__note reveal" style={{ marginBlockStart: 18 }}>
            <a href={SITE.phoneHref} dir="ltr" className="btn btn--text"><Phone size={13} style={{ marginInlineEnd: 8 }} />{SITE.phone}</a>
          </p>
        </div>

        <form className="form reveal" onSubmit={submit}>
          <div className="form__row">
            <div className="field">
              <label htmlFor="r-name">{lang === 'ar' ? 'الاسم' : 'Name'}</label>
              <input id="r-name" required value={form.name} onChange={set('name')} placeholder={lang === 'ar' ? 'اسمك' : 'Your name'} />
            </div>
            <div className="field">
              <label htmlFor="r-phone">{lang === 'ar' ? 'رقم الموبايل' : 'Phone'}</label>
              <input id="r-phone" required value={form.phone} onChange={set('phone')} placeholder="01xxxxxxxxx" inputMode="tel" />
            </div>
          </div>
          <div className="form__row">
            <div className="field">
              <label htmlFor="r-guests">{lang === 'ar' ? 'عدد الأفراد' : 'Guests'}</label>
              <select id="r-guests" value={form.guests} onChange={set('guests')}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                  <option key={n} value={n}>{lang === 'ar' ? `${n} أفراد` : `${n} ${n === 1 ? 'guest' : 'guests'}`}</option>
                ))}
                <option value="9+">{lang === 'ar' ? 'أكتر من ٨' : 'More than 8'}</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="r-date">{lang === 'ar' ? 'التاريخ' : 'Date'}</label>
              <input id="r-date" type="date" required value={form.date} onChange={set('date')} />
            </div>
          </div>
          <div className="form__row">
            <div className="field">
              <label htmlFor="r-time">{lang === 'ar' ? 'الوقت' : 'Time'}</label>
              <input id="r-time" type="time" required value={form.time} onChange={set('time')} />
            </div>
            <div className="field">
              <label htmlFor="r-notes">{lang === 'ar' ? 'ملاحظات' : 'Notes'}</label>
              <input id="r-notes" value={form.notes} onChange={set('notes')} placeholder={lang === 'ar' ? 'مناسبة، تفضيلات، حساسية…' : 'Occasion, seating, allergies…'} />
            </div>
          </div>
          <div className="form__actions">
            <button className="btn btn--solid" type="submit">
              {lang === 'ar' ? 'احجز طاولتك' : 'Reserve Your Ocean Table'}
              <ArrowRight size={15} />
            </button>
            <span className="form__hint">{lang === 'ar' ? 'هيتفتح واتساب برسالة الحجز جاهزة' : 'Opens WhatsApp with your request ready'}</span>
          </div>
        </form>
      </div>
    </section>
  )
}
