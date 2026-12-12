import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { DISHES, CATCH, SPACE, OCEAN_WORLD, REVIEWS } from '../data'
import { money, pick, useLang, usePageTheme, Stars } from '../lib'
import { revealWords, reduced, waveTo } from '../motion'
import DepthIndicator from '../components/DepthIndicator'
import Photo from '../components/Photo'
import Magnetic from '../components/Magnetic'
import Caustics from '../components/Caustics'
import Divider from '../components/Divider'

/* photography: real ocean, swapped in from /img/ocean, /img/beaches, /img/underwater */
const SHOTS = {
  open: 'ocean/open-sea-02',
  beach: 'beaches/beach-01',
  coral: 'underwater/underwater-01',
}

function Words({ text, className }) {
  return (
    <span className={className}>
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

export default function Home() {
  const { lang } = useLang()
  const navigate = useNavigate()
  const heroRef = useRef(null)
  const signRef = useRef(null)
  const ovRef = useRef(null)
  usePageTheme('dark', 'dark')

  const t = (en, ar) => (lang === 'ar' ? ar : en)

  useEffect(() => {
    const tl = revealWords(heroRef.current, { delay: 0.35, stagger: 0.1 })
    const subs = gsap.fromTo(
      heroRef.current.querySelectorAll('.hero2__kicker, .hero2__sub, .hero2__actions'),
      { y: 26, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out', stagger: 0.12, delay: 0.85 }
    )
    return () => {
      tl && tl.kill()
      subs.kill()
    }
  }, [lang])

  useEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.sign__fig img').forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -6, scale: 1.12 },
          {
            yPercent: 6,
            scale: 1.12,
            ease: 'none',
            scrollTrigger: { trigger: img.closest('.sign__item'), start: 'top bottom', end: 'bottom top', scrub: true },
          }
        )
      })
      gsap.utils.toArray('.ov__main img, .ov__a img, .ov__b img').forEach((img, i) => {
        gsap.fromTo(
          img,
          { yPercent: -4 - i * 2 },
          {
            yPercent: 4 + i * 2,
            ease: 'none',
            scrollTrigger: { trigger: '.ov', start: 'top bottom', end: 'bottom top', scrub: true },
          }
        )
      })
    })
    return () => ctx.revert()
  }, [])

  const go = (to) => (e) => {
    e.preventDefault()
    waveTo(navigate, to)
  }

  const picks = ['11', '15', '20', '24'].map((id) => DISHES.find((d) => d.id === id)).filter(Boolean)
  const catchThree = CATCH.slice(0, 3)
  const chapters = (OCEAN_WORLD || []).slice(0, 5)

  return (
    <div className="pg pg--dark">
      <section className="hero2" ref={heroRef}>
        <div className="hero2__media">
          <video
            className="hero2__video"
            src={window.innerWidth < 760 ? 'video/ocean-hero-surface-portrait.mp4' : 'video/ocean-hero-surface.mp4'}
            poster="img/hero-surface.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          />
          <span className="hero2__scrim" />
        </div>
        <div className="hero2__inner shell">
          <p className="hero2__kicker label">{t('A Living Ocean Experience', 'تجربة محيط حيّة')}</p>
          <h1 className="hero2__title">
            <Words text={t('DISCOVER THE WORLD BELOW.', 'وراء زرقة البحر… عالم يستحق الاكتشاف.')} />
          </h1>
          <p className="hero2__sub">
            {t(
              'A seafood table built around the depth of the sea. Charcoal, salt, olive oil, and whatever the boats brought in that morning.',
              'مطعم بحري مبني على عمق البحر. فحم وملح وزيت زيتون، والصيد اللي وصل الصبح.'
            )}
          </p>
          <div className="hero2__actions">
            <Magnetic>
              <a className="btn btn--solid" href="/ocean-world" onClick={go('/ocean-world')} data-cursor="EXPLORE">
                {t('EXPLORE OUR WORLD', 'اكتشف عالمنا')} <ArrowRight size={15} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--ghost" href="/menu" onClick={go('/menu')} data-cursor="VIEW">
                {t('SEE THE MENU', 'شوف القائمة')}
              </a>
            </Magnetic>
          </div>
        </div>
        <button
          className="hero2__cue"
          onClick={() => {
            const el = document.querySelector('.sign')
            if (window.__lenis) window.__lenis.scrollTo(el)
            else el && el.scrollIntoView({ behavior: 'smooth' })
          }}
        >
          {t('DIVE', 'انزل')}
          <ChevronDown size={15} />
        </button>
      </section>

      <DepthIndicator />

      <section className="sign" ref={signRef}>
        <div className="shell">
          <div className="sign__head">
            <div>
              <p className="label">{t('Signature plates', 'أطباق بنتعلّم بيها')}</p>
              <h2 className="sign__title">
                <Words text={t('Four plates we are known for.', 'أربع أطباق بنتعرف بيهم.')} />
              </h2>
            </div>
            <p className="sign__lede">
              {t(
                'If it is your first time, start here. These are the plates people come back for.',
                'لو أول مرة تيجي، ابدأ من هنا. دي الأطباق اللي الناس بترجع عشانها.'
              )}
            </p>
          </div>
          <div className="sign__list">
            {picks.map((d, i) => (
              <article className="sign__item" key={d.id}>
                <figure className="sign__fig grain">
                  <img src={`img/dishes/${d.id}-1400.avif`} alt={pick(d, lang).name} loading="lazy" />
                </figure>
                <div>
                  <span className="sign__num">
                    {String(i + 1).padStart(2, '0')} — {money(d.price, lang)}
                  </span>
                  <h3 className="sign__name">{pick(d, lang).name}</h3>
                  <p className="sign__desc">{pick(d, lang).desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ov" ref={ovRef}>
        <div className="shell ov__grid">
          <div className="ov__stack">
            <figure className="ov__main grain">
              <Photo path={SHOTS.open} size={1400} alt="" />
            </figure>
            <figure className="ov__a grain">
              <Photo path={SHOTS.beach} size={800} alt="" />
            </figure>
            <figure className="ov__b grain">
              <Photo path={SHOTS.coral} size={800} alt="" />
            </figure>
          </div>
          <div>
            <p className="label">{t('Ocean World', 'عالم المحيط')}</p>
            <h2 className="ov__title">
              <Words text={t('THE WORLD IS MORE BEAUTIFUL UNDER THE BLUE.', 'الدنيا أحلى تحت الأزرق.')} />
            </h2>
            <p className="ov__lede">
              {t(
                'Five chapters of open water, hidden beaches, coral, coastline and the deep. Photographed, not illustrated.',
                'خمس فصول: البحر المفتوح، الشواطئ المخفية، الشعاب المرجانية، السواحل، والأعماق. تصوير حقيقي، مش رسم.'
              )}
            </p>
            <div className="ov__chapters">
              {chapters.map((c) => (
                <span className="ov__chip" key={c.id}>
                  {pick(c, lang).title}
                </span>
              ))}
            </div>
            <Magnetic>
              <a className="btn btn--outline" href="/ocean-world" onClick={go('/ocean-world')} data-cursor="VIEW">
                {t('DISCOVER THE OCEAN', 'اكتشف المحيط')} <ArrowRight size={15} />
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      <section className="exp">
        <div className="shell">
          <div className="exp__head">
            <div>
              <p className="label">{t('The Experience', 'التجربة')}</p>
              <h2 className="exp__title">
                <Words text={t('A room built for the sea to be the loudest thing in it.', 'صالة البحر فيها أعلى صوت.')} />
              </h2>
            </div>
            <Magnetic>
              <a className="btn btn--outline" href="/experience" onClick={go('/experience')} data-cursor="VIEW">
                {t('ENTER THE ROOM', 'شوف المكان')} <ArrowRight size={15} />
              </a>
            </Magnetic>
          </div>
          <div className="exp__strip">
            {SPACE.slice(0, 3).map((s) => (
              <figure className="grain" key={s.id}>
                <img src={`img/space/${s.id}-1600.jpg`} alt={pick(s, lang)} loading="lazy" />
                <figcaption>{pick(s, lang)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="cat">
        <div className="shell">
          <div className="cat__head">
            <div>
              <p className="label">{t('Fresh Catch', 'صيد اليوم')}</p>
              <h2 className="cat__title">
                <Words text={t('Written after the boats land.', 'بيتكتب بعد ما المراكب ترجع.')} />
              </h2>
            </div>
            <p className="sign__lede" style={{ color: 'rgba(8,46,58,.66)' }}>
              {t(
                'Priced by weight and it moves with the market. Three of today.',
                'السعر بالكيلو وبيتحرك مع السوق. تلاتة من صيد النهاردة.'
              )}
            </p>
          </div>
          <div className="cat__list">
            {catchThree.map((c) => {
              const x = pick(c, lang)
              return (
                <div className="cat__row" key={c.id}>
                  <img src={`img/catch/${c.img}-600.jpg`} alt={x.name} loading="lazy" />
                  <span className="cat__name">{x.name}</span>
                  <span className="cat__prep">{x.prep}</span>
                  <span className="cat__price">{x.price}</span>
                </div>
              )
            })}
          </div>
          <div style={{ marginBlockStart: 34 }}>
            <Magnetic>
              <a className="btn btn--outline" href="/fresh-catch" onClick={go('/fresh-catch')} data-cursor="VIEW">
                {t('SEE THE FULL CATCH', 'شوف الصيد كله')} <ArrowRight size={15} />
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      <section className="gb">
        <Divider fill="var(--pearl)" />
        <Caustics />
        <div className="shell gb__inner">
          <div className="gb__head">
            <div>
              <p className="label">{t('Guest book', 'دفتر الضيوف')}</p>
              <h2 className="gb__title">{t('What the table said.', 'اللي اتقال على السفرة.')}</h2>
            </div>
            <div className="gb__agg">
              <span className="gb__score">4.9</span>
              <Stars n={5} size={15} />
              <span className="gb__count">{t('7 guests, this season', '٧ ضيوف الموسم ده')}</span>
            </div>
          </div>
          <div className="gb__grid">
            {REVIEWS.map((r, i) => (
              <figure className={'gb__card' + (i === 0 ? ' gb__card--lead' : '')} key={r.id}>
                <Stars n={r.stars} size={i === 0 ? 14 : 12} />
                <blockquote>{pick(r, lang).text}</blockquote>
                <figcaption>
                  <span>{r.name}</span>
                  <span className="gb__note">{pick(r.note, lang)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="rcta">
        <span className="rcta__glow" />
        <div className="shell">
          <p className="label" style={{ color: 'var(--aqua)' }}>
            {t('Reservations', 'الحجز')}
          </p>
          <h2 className="rcta__title">
            <Words text={t('YOUR TABLE IS WAITING BENEATH THE WAVES.', 'طاولتك مستنياك تحت الموج.')} />
          </h2>
          <p className="rcta__sub">
            {t(
              'Reservations are confirmed on WhatsApp within minutes. Parties above eight, call the same number.',
              'الحجز بيتأكد على واتساب في دقايق. للمجموعات فوق ٨ أفراد، كلّم نفس الرقم.'
            )}
          </p>
          <div className="rcta__actions">
            <Magnetic>
              <a className="btn btn--solid" href="/reservations" onClick={go('/reservations')} data-cursor="BOOK">
                {t('RESERVE A TABLE', 'احجز طاولة')} <ArrowRight size={15} />
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  )
}
