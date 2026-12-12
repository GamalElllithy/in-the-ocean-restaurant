import React, { useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import gsap from 'gsap'
import { ArrowRight } from 'lucide-react'
import { useLang, usePageTheme, useReveal } from '../lib'
import { reduced, waveTo } from '../motion'
import PageHead from '../components/PageHead'
import Photo from '../components/Photo'
import Magnetic from '../components/Magnetic'

const ROOMS = [
  'restaurant/room-01',
  'restaurant/room-02',
  'restaurant/room-03',
  'restaurant/room-05',
  'restaurant/room-06',
  'restaurant/room-04',
]

export default function Experience() {
  const { lang } = useLang()
  const navigate = useNavigate()
  const revealRef = useReveal()
  const rootRef = useRef(null)
  const setBoth = (el) => {
    rootRef.current = el
    revealRef.current = el
  }
  usePageTheme('light', 'light')
  const t = (en, ar) => (lang === 'ar' ? ar : en)
  const go = (to) => (e) => {
    e.preventDefault()
    waveTo(navigate, to)
  }

  useEffect(() => {
    if (reduced()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.xp__fig').forEach((fig, i) => {
        gsap.fromTo(
          fig.querySelector('picture, img'),
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: fig, start: 'top bottom', end: 'bottom top', scrub: true },
          }
        )
      })
    }, rootRef)
    return () => ctx.revert()
  }, [])

  return (
    <div className="pg xp" ref={setBoth}>
      <PageHead
        eyebrow={t('The Experience', 'التجربة')}
        title={t('MORE THAN A RESTAURANT.', 'أكتر من مطعم.')}
        lede={t(
          'Low light, natural stone, tables set far apart. The room is built so you hear the person across from you, not the music.',
          'نور خفيف، حجر طبيعي، ومسافات بين الطرابيزة. المكان متصمّم عشان تسمع اللي قدامك، مش الموسيقى.'
        )}
      />
      <section className="xp__wrap">
        <div className="shell">
          <div className="xp__intro reveal">
            <p>
              {t(
                'Three things decide how the evening feels: how far the next table is, what the light does after sunset, and how the room sounds when it is full. We built the room around those three.',
                'تلات حاجات بتحدد إحساس السهرة: بعد الطرابيزة عن بعضها، النور بيعمل إيه بعد الغروب، وصوت الصالة وهي مليانة. المكان اتبنى على التلاتة دول.'
              )}
            </p>
          </div>

          <div className="xp__grid">
            <figure className="xp__fig xp__fig--tall reveal">
              <Photo path={ROOMS[0]} size={1400} alt={t('The dining room', 'قاعة الطعام')} />
              <figcaption>{t('The dining room', 'قاعة الطعام')}</figcaption>
            </figure>
            <figure className="xp__fig xp__fig--wide reveal">
              <Photo path={ROOMS[1]} size={1400} alt={t('A table by the water', 'طاولة على البحر')} />
              <figcaption>{t('A table by the water', 'طاولة على البحر')}</figcaption>
            </figure>
            <figure className="xp__fig xp__fig--sq reveal">
              <Photo path={ROOMS[2]} size={800} alt={t('Stone and linen', 'حجر وكتان')} />
              <figcaption>{t('Stone and linen', 'حجر وكتان')}</figcaption>
            </figure>
            <figure className="xp__fig xp__fig--sq reveal">
              <Photo path={ROOMS[3]} size={800} alt={t('After sunset', 'بعد الغروب')} />
              <figcaption>{t('After sunset', 'بعد الغروب')}</figcaption>
            </figure>
          </div>

          <div className="xp__quote reveal">
            <p>
              {t(
                '“The sea is the loudest thing in the room.”',
                '«أعلى صوت في المكان هو البحر.»'
              )}
            </p>
          </div>

          <div className="xp__grid xp__grid--two">
            {[ROOMS[4], ROOMS[5]].map((p, i) => (
              <figure className="xp__fig xp__fig--wide reveal" key={p}>
                <Photo path={p} size={1400} alt={i === 0 ? t('Set for two', 'سفرة لفردين') : t('Evening service', 'خدمة المسا')} />
                <figcaption>{i === 0 ? t('Set for two', 'سفرة لفردين') : t('Evening service', 'خدمة المسا')}</figcaption>
              </figure>
            ))}
          </div>

          <div className="xp__actions reveal">
            <Magnetic>
              <a className="btn btn--solid" href="/reservations" onClick={go('/reservations')} data-cursor="BOOK">
                {t('RESERVE A TABLE', 'احجز طاولة')} <ArrowRight size={15} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--outline" href="/gallery" onClick={go('/gallery')} data-cursor="VIEW">
                {t('SEE THE GALLERY', 'شوف الصور')}
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  )
}
