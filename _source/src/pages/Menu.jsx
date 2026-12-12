import React, { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowRight, X } from 'lucide-react'
import { COLLECTIONS, DISHES } from '../data'
import { money, pick, useLang, usePageTheme } from '../lib'
import { revealWords, waveTo } from '../motion'
import Magnetic from '../components/Magnetic'

const PATTERN = ['full', 'half', 'half', 'tall', 'wide', 'half', 'half', 'full']

function Words({ text }) {
  return (
    <span>
      {String(text)
        .split(' ')
        .map((w, i) => (
          <span className="wl" key={i}>
            <span>{w}</span>
          </span>
        ))}
    </span>
  )
}

function DishDetail({ dish, onClose }) {
  const { lang } = useLang()
  const navigate = useNavigate()
  return (
    <motion.div className="dd" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <div className="dd__backdrop" onClick={onClose} />
      <motion.div className="dd__panel" initial={{ y: 26 }} animate={{ y: 0 }} exit={{ y: 18 }} transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}>
        <motion.figure className="dd__fig" layoutId={'dish-fig-' + dish.id}>
          <img src={`img/dishes/${dish.id}-1400.avif`} alt={pick(dish, lang).name} />
        </motion.figure>
        <div className="dd__body">
          <button className="dd__close" onClick={onClose} aria-label="Close">
            <X size={20} />
          </button>
          <span className="label">{dish.badge ? dish.badge : lang === 'ar' ? 'من القائمة' : 'From the menu'}</span>
          <h2>{pick(dish, lang).name}</h2>
          <p>{pick(dish, lang).desc}</p>
          <span className="dd__price">{money(dish.price, lang)}</span>
          <Magnetic>
            <a
              className="btn btn--solid"
              href="/reservations"
              onClick={(e) => {
                e.preventDefault()
                onClose()
                waveTo(navigate, '/reservations')
              }}
            >
              {lang === 'ar' ? 'احجز طاولة' : 'RESERVE A TABLE'} <ArrowRight size={15} />
            </a>
          </Magnetic>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Menu() {
  const { lang } = useLang()
  const navigate = useNavigate()
  const [cat, setCat] = useState('surface')
  const [open, setOpen] = useState(null)
  const headRef = useRef(null)
  usePageTheme('light', 'light')

  const t = (en, ar) => (lang === 'ar' ? ar : en)
  const list = DISHES.filter((d) => d.cat === cat)
  const collection = COLLECTIONS.find((c) => c.id === cat)

  useEffect(() => {
    const tl = revealWords(headRef.current, { delay: 0.12 })
    return () => tl && tl.kill()
  }, [lang])

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const go = (to) => (e) => {
    e.preventDefault()
    waveTo(navigate, to)
  }

  return (
    <div className="pg mn" data-cat={cat}>
      <header className="mn__head" ref={headRef}>
        <div className="shell">
          <p className="label">{t('Our Menu', 'القائمة')}</p>
          <h1 className="mn__title">
            <Words text={t('A JOURNEY OF FLAVOR.', 'حكاية تبدأ من البحر وتنتهي على مائدتك.')} />
          </h1>
          <div className="mn__headFoot">
            <p className="mn__lede">
              {t(
                'Thirty plates, four depths. Every dish has its own photograph, shot the same way, so you order with your eyes first.',
                'تلاتين طبق على أربع أعماق. كل طبق له صورته الخاصة، متصوّرة بنفس الطريقة، عشان تختار بعينك الأول.'
              )}
            </p>
            <span className="mn__depthTag">
              {collection ? collection.depth : ''} · {collection ? (lang === 'ar' ? collection.ar : collection.en) : ''}
            </span>
          </div>
        </div>
      </header>

      <div className="mn__bar">
        <div className="shell mn__barInner">
          <div className="mn__tabs">
            {COLLECTIONS.map((c) => (
              <button
                key={c.id}
                className={'mn__tab' + (cat === c.id ? ' is-on' : '')}
                onClick={() => setCat(c.id)}
                data-cursor=""
              >
                {lang === 'ar' ? c.ar : c.en}
                <span className="mn__count">{DISHES.filter((d) => d.cat === c.id).length}</span>
              </button>
            ))}
          </div>
          <span className="mn__line">{collection ? pick(collection.line, lang) : ''}</span>
        </div>
      </div>

      <section className="mn__wrap">
        <div className="shell">
          <AnimatePresence mode="wait">
            <motion.div
              className="mn__grid"
              key={cat}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.32 }}
            >
              {list.map((d, i) => {
                const kind = PATTERN[i % PATTERN.length]
                const x = pick(d, lang)
                return (
                  <motion.article
                    className={'dish2 dish2--' + kind}
                    key={d.id}
                    initial={{ opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * i, duration: 0.6, ease: [0.22, 0.61, 0.36, 1] }}
                  >
                    <motion.figure
                      className="dish2__fig grain"
                      layoutId={'dish-fig-' + d.id}
                      onClick={() => setOpen(d)}
                      data-cursor="VIEW"
                    >
                      <img src={`img/dishes/${d.id}-1400.avif`} alt={x.name} loading="lazy" />
                    </motion.figure>
                    <div className="dish2__body">
                      <span className="dish2__num">
                        {d.id}
                        {d.badge ? ' · ' + d.badge : ''}
                      </span>
                      <h3>{x.name}</h3>
                      <p>{x.desc}</p>
                      <span className="dish2__price">{money(d.price, lang)}</span>
                    </div>
                  </motion.article>
                )
              })}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      <section className="mn__cta">
        <div className="shell">
          <h2 className="mn__ctaTitle">
            <Words text={t('HUNGRY YET?', 'جعان؟')} />
          </h2>
          <div className="mn__ctaActions">
            <Magnetic>
              <a className="btn btn--solid" href="/reservations" onClick={go('/reservations')} data-cursor="BOOK">
                {t('RESERVE A TABLE', 'احجز طاولة')} <ArrowRight size={15} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--outline" href="/fresh-catch" onClick={go('/fresh-catch')} data-cursor="VIEW">
                {t("TODAY'S CATCH", 'صيد اليوم')}
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      <AnimatePresence>{open && <DishDetail dish={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </div>
  )
}
