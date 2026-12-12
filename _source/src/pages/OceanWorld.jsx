import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight } from 'lucide-react'
import { OCEAN_WORLD } from '../data'
import { pick, useLang, usePageTheme } from '../lib'
import { revealWords, reduced, waveTo } from '../motion'
import Photo from '../components/Photo'
import Magnetic from '../components/Magnetic'
import DepthIndicator from '../components/DepthIndicator'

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

const STRIP = [
  'ocean/open-sea-02',
  'beaches/beach-02',
  'underwater/underwater-02',
  'coastlines/coast-02',
  'beaches/beach-03',
  'ocean/open-sea-03',
  'underwater/underwater-03',
  'coastlines/coast-03',
  'beaches/beach-05',
]

export default function OceanWorld() {
  const { lang } = useLang()
  const navigate = useNavigate()
  const rootRef = useRef(null)
  const stripRef = useRef(null)
  usePageTheme('dark', 'dark')

  const t = (en, ar) => (lang === 'ar' ? ar : en)
  const go = (to) => (e) => {
    e.preventDefault()
    waveTo(navigate, to)
  }

  useEffect(() => {
    const el = rootRef.current
    if (!el) return
    const heads = el.querySelectorAll('.ow__title')
    heads.forEach((h) => {
      const tl = revealWords(h.closest('.ow__head'), { stagger: 0.06 })
      if (tl) {
        ScrollTrigger.create({ trigger: h, start: 'top 82%', once: true, onEnter: () => tl.play() })
        tl.pause()
      }
    })
    return () => ScrollTrigger.getAll().forEach((s) => s.kill())
  }, [lang])

  useEffect(() => {
    if (reduced()) return
    const mm = gsap.matchMedia()
    mm.add('(min-width: 900px)', () => {
      const strip = stripRef.current
      if (!strip) return
      const distance = strip.scrollWidth - window.innerWidth * 0.92
      const tween = gsap.to(strip, {
        x: -distance,
        ease: 'none',
        scrollTrigger: {
          trigger: '.ow__rail',
          start: 'top top',
          end: () => '+=' + distance,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      })
      return () => tween.kill()
    })
    mm.add('(max-width: 899px)', () => {
      const strip = stripRef.current
      if (!strip) return
      gsap.utils.toArray('.ow__railItem').forEach((item) => {
        gsap.fromTo(
          item,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: item, start: 'top 88%', once: true } }
        )
      })
    })
    return () => mm.revert()
  }, [])

  return (
    <div className="pg pg--dark ow" ref={rootRef}>
      <section className="ow__hero">
        <div className="ow__heroMedia">
          <Photo path="ocean/open-sea-01" size={1400} alt="" loading="eager" />
          <span className="ow__heroScrim" />
        </div>
        <div className="shell ow__heroInner">
          <p className="label">{t('Ocean World', 'عالم المحيط')}</p>
          <h1 className="ow__heroTitle">
            <Words text={t('THE WORLD IS MORE BEAUTIFUL UNDER THE BLUE.', 'الدنيا أحلى تحت الأزرق.')} />
          </h1>
          <p className="ow__heroSub">
            {t(
              'Five chapters of real ocean photography: open water, hidden beaches, coral, coastline, and the deep. No illustration, no render.',
              'خمس فصول من تصوير المحيط الحقيقي: البحر المفتوح، الشواطئ المخفية، الشعاب، السواحل، والأعماق. مفيش رسم ولا مؤثرات.'
            )}
          </p>
        </div>
      </section>

      {OCEAN_WORLD.map((ch, i) => {
        const c = pick(ch, lang)
        return (
          <section className={'ow__chapter ow__chapter--' + ch.tone} key={ch.id}>
            <div className="shell">
              <div className="ow__head">
                <span className="ow__num">{String(i + 1).padStart(2, '0')}</span>
                <h2 className="ow__title">
                  <Words text={c.title} />
                </h2>
                <p className="ow__line">{c.line}</p>
              </div>
            </div>
            <div className="ow__figs">
              <figure className="ow__fig ow__fig--main grain">
                <Photo path={ch.imgs[0]} size={1400} alt={c.title} />
              </figure>
              <figure className="ow__fig ow__fig--a grain">
                <Photo path={ch.imgs[1]} size={800} alt="" />
              </figure>
              <figure className="ow__fig ow__fig--b grain">
                <Photo path={ch.imgs[2]} size={800} alt="" />
              </figure>
            </div>
          </section>
        )
      })}

      <section className="ow__rail">
        <div className="shell ow__railHead">
          <p className="label">{t('A cinematic pass', 'لفّة سينمائية')}</p>
          <h2 className="ow__railTitle">
            <Words text={t('SCROLL SIDEWAYS THROUGH THE WATER.', 'اتحرك بالعرض جوه المية.')} />
          </h2>
        </div>
        <div className="ow__strip" ref={stripRef}>
          {STRIP.map((p, i) => (
            <figure className="ow__railItem grain" key={p}>
              <Photo path={p} size={1400} alt="" />
              <figcaption>{String(i + 1).padStart(2, '0')}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="ow__cta">
        <div className="shell">
          <h2 className="ow__ctaTitle">
            <Words text={t('COME AND EAT BY THE WATER.', 'تعالى كُل جنب المية.')} />
          </h2>
          <div className="ow__ctaActions">
            <Magnetic>
              <a className="btn btn--solid" href="/menu" onClick={go('/menu')} data-cursor="VIEW">
                {t('SEE THE MENU', 'شوف القائمة')} <ArrowRight size={15} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--ghost" href="/reservations" onClick={go('/reservations')} data-cursor="BOOK">
                {t('RESERVE A TABLE', 'احجز طاولة')}
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      <DepthIndicator />
    </div>
  )
}
