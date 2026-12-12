import React, { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronDown, X, Phone, Clock, Star } from 'lucide-react'
import { SITE, DISHES, COLLECTIONS, CATCH, SPACE, STORIES, PHILOSOPHY } from './data'

gsap.registerPlugin(ScrollTrigger)

/* ------------------------------------------------------------------ i18n */
const LangCtx = createContext({ lang: 'en', setLang: () => {} })
const useLang = () => useContext(LangCtx)
const pick = (obj, lang) => (obj && obj[lang] !== undefined ? obj[lang] : obj && obj.en)

/* ------------------------------------------------------------------ helpers */
function useReveal() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const items = el.querySelectorAll('.reveal')
    if (!items.length) return
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
    )
    items.forEach((i) => io.observe(i))
    return () => io.disconnect()
  }, [])
  return ref
}

const money = (n, lang) => {
  const s = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-EG', { maximumFractionDigits: 0 }).format(n)
  return lang === 'ar' ? s + ' ج.م' : 'EGP ' + s
}

/* ------------------------------------------------------------------ app */
export default function App() {
  const [lang, setLang] = useState(() => {
    if (typeof localStorage !== 'undefined') return localStorage.getItem('ito-lang') || 'en'
    return 'en'
  })

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'
    try { localStorage.setItem('ito-lang', lang) } catch (e) {}
  }, [lang])

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 })
    const raf = (time) => lenis.raf(time * 1000)
    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)
    lenis.on('scroll', ScrollTrigger.update)
    window.__lenis = lenis
    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      window.__lenis = null
    }
  }, [])

  const go = (id) => {
    const el = document.querySelector(id)
    if (!el) return
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -10 })
    else el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <LangCtx.Provider value={{ lang, setLang }}>
      <Nav onGo={go} />
      <Hero onGo={go} />
      <Dive />
      <MenuSection />
      <Signatures />
      <Feast />
      <Catch />
      <Atmosphere />
      <Philosophy />
      <Stories />
      <Reserve />
      <Footer onGo={go} />
    </LangCtx.Provider>
  )
}

/* ------------------------------------------------------------------ nav */
function Nav({ onGo }) {
  const { lang, setLang } = useLang()
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    { id: '#home', en: 'Home', ar: 'الرئيسية' },
    { id: '#story', en: 'Our Story', ar: 'حكايتنا' },
    { id: '#menu', en: 'Menu', ar: 'القائمة' },
    { id: '#experience', en: 'Experience', ar: 'التجربة' },
    { id: '#gallery', en: 'Gallery', ar: 'الصور' },
  ]

  return (
    <header className={'nav' + (stuck ? ' is-stuck' : '')}>
      <a className="nav__mark" href="#home" onClick={(e) => { e.preventDefault(); onGo('#home') }}>
        IN THE OCEAN
      </a>
      <nav className="nav__links">
        {links.map((l) => (
          <a key={l.id} href={l.id} onClick={(e) => { e.preventDefault(); onGo(l.id) }}>
            {lang === 'ar' ? l.ar : l.en}
          </a>
        ))}
      </nav>
      <div className="nav__right">
        <button className="lang" onClick={() => setLang(lang === 'en' ? 'ar' : 'en')} aria-label="Switch language">
          {lang === 'en' ? 'عربي' : 'EN'}
        </button>
        <a className="btn btn--solid nav__cta" href="#reserve" onClick={(e) => { e.preventDefault(); onGo('#reserve') }}>
          {lang === 'ar' ? 'احجز طاولة' : 'Book a Table'}
        </a>
      </div>
    </header>
  )
}

/* ------------------------------------------------------------------ hero */
function Hero({ onGo }) {
  const { lang } = useLang()
  const root = useRef(null)
  const [videoOk, setVideoOk] = useState(false)
  const [mobile, setMobile] = useState(false)

  useEffect(() => {
    const m = window.matchMedia('(max-width: 860px)').matches
    setMobile(m)
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce) setVideoOk(true)
  }, [])

  useGSAP(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
    tl.from('.hero__title i', { yPercent: 108, duration: 1.5, stagger: 0.12 }, 0.15)
      .from('.hero__sub', { y: 22, opacity: 0, duration: 1.1 }, 0.7)
      .from('.hero__actions', { y: 18, opacity: 0, duration: 1 }, 0.9)
      .from('.hero__meta > *', { opacity: 0, y: 10, duration: 0.8, stagger: 0.1 }, 1)
      .from('.scrollcue', { opacity: 0, duration: 1 }, 1.2)

    gsap.fromTo('.hero__media video, .hero__media img', { scale: 1.02 }, { scale: 1.14, duration: 18, ease: 'none' })

    gsap.to('.hero__media', {
      scale: 1.1,
      yPercent: 8,
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    })
    gsap.to('.hero__deep', {
      opacity: 1,
      scrollTrigger: { trigger: root.current, start: '35% top', end: 'bottom top', scrub: true },
    })
    gsap.to('.hero__scrim', {
      opacity: 1,
      scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
    })
  }, { scope: root })

  return (
    <section className="hero" id="home" ref={root}>
      <div className="hero__media">
        {videoOk ? (
          <video
            src={mobile ? 'video/ocean-hero-portrait.mp4' : 'video/ocean-hero.mp4'}
            poster="img/hero-poster.jpg"
            autoPlay muted loop playsInline preload="metadata"
          />
        ) : (
          <img src="img/hero-poster.jpg" alt="" />
        )}
        <video className="hero__deep" src="video/ocean-deep.mp4" poster="img/hero-poster.jpg" autoPlay muted loop playsInline preload="none" style={{ opacity: 0 }} />
      </div>
      <div className="hero__scrim" style={{ opacity: 0.62 }} />

      <div className="hero__meta">
        <span>{lang === 'ar' ? 'مأكولات بحرية · القاهرة' : 'Seafood · Cairo'}</span>
        <span>{pick(SITE.hours, lang)}</span>
      </div>

      <div className="hero__inner">
        <div>
          <h1 className="hero__title">
            <span><i>In The</i></span>
            <span><i>Ocean</i></span>
          </h1>
          <p className="hero__kicker">
            {lang === 'ar' ? 'البحر مش مجرد مكان… البحر عالم من النكهات.' : 'The ocean is calling.'}
          </p>
          <p className="hero__sub">
            {lang === 'ar'
              ? 'تجربة كاملة تحت الموج: سمك على الفحم، محار يُفتح وقت الطلب، وسفرة هادية على عمق واحد.'
              : 'A different world of seafood, flavour and unforgettable moments.'}
          </p>
          <div className="hero__actions">
            <button className="btn btn--solid" onClick={() => onGo('#story')}>
              {lang === 'ar' ? 'ادخل التجربة' : 'Explore the Experience'}
              <ArrowRight size={15} />
            </button>
            <button className="btn btn--ghost" onClick={() => onGo('#menu')}>
              {lang === 'ar' ? 'شوف القائمة' : 'See the Menu'}
            </button>
          </div>
        </div>

        <figure className="hero__dish">
          <img src="img/hero-dish-1200.jpg" alt={lang === 'ar' ? 'برج المحيط' : 'Royal Seafood Tower'} />
          <figcaption>{lang === 'ar' ? 'برج المحيط — للتلاتة' : 'Royal Seafood Tower — for three'}</figcaption>
        </figure>
      </div>

      <div className="scrollcue">
        <span>{lang === 'ar' ? 'انزل' : 'Dive'}</span>
        <span className="scrollcue__line" />
        <ChevronDown size={14} />
      </div>
    </section>
  )
}

/* ------------------------------------------------------------------ 02 dive */
function Dive() {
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

/* ------------------------------------------------------------------ 03 menu */
function MenuSection() {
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

function DishModal({ dish, onClose }) {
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
        <img src={`img/dishes/${dish.id}-1400.jpg`} alt={pick(dish, lang).name} />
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

/* ------------------------------------------------------------------ 04 signatures */
function Signatures() {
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
                <img src={`img/dishes/${d.id}-1400.jpg`} alt={pick(d, lang).name} loading="lazy" />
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

/* ------------------------------------------------------------------ 05 feast */
function Feast() {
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
                <img src={`img/dishes/${id}-1400.jpg`} alt={pick(d, lang).name} loading="lazy" />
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

/* ------------------------------------------------------------------ 06 catch */
function Catch() {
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

/* ------------------------------------------------------------------ 07 atmosphere */
function Atmosphere() {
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

/* ------------------------------------------------------------------ 08 philosophy */
function Philosophy() {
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

/* ------------------------------------------------------------------ 09 stories */
function Stars({ n = 5, size = 13 }) {
  return (
    <span className="stars" aria-label={`${n} / 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} size={size} strokeWidth={1.2} className={i <= n ? 'star star--on' : 'star'} />
      ))}
    </span>
  )
}

function Stories() {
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

/* ------------------------------------------------------------------ 10 reserve */
function Reserve() {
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

/* ------------------------------------------------------------------ 11 footer */
function Footer({ onGo }) {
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
