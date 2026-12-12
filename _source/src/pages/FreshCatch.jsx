import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { CATCH } from '../data'
import { pick, useLang, usePageTheme, useReveal } from '../lib'
import { waveTo } from '../motion'
import PageHead from '../components/PageHead'
import Magnetic from '../components/Magnetic'

export default function FreshCatch() {
  const { lang } = useLang()
  const navigate = useNavigate()
  const ref = useReveal()
  usePageTheme('light', 'light')
  const t = (en, ar) => (lang === 'ar' ? ar : en)
  const go = (to) => (e) => {
    e.preventDefault()
    waveTo(navigate, to)
  }

  return (
    <div className="pg fc" ref={ref}>
      <PageHead
        eyebrow={t('Fresh Catch', 'صيد اليوم')}
        title={t("TODAY'S CATCH", 'صيد النهاردة')}
        lede={t(
          'The list is written after the boats land, so it changes. Prices are by weight and move with the market.',
          'القائمة بتتكتب بعد ما المراكب ترجع، عشان كده بتتغير. الأسعار بالكيلو وبتتحرك مع السوق.'
        )}
      />
      <section className="fc__wrap">
        <div className="shell">
          <div className="fc__status">
            <span className="fc__dot" />
            {t('Updated this morning', 'اتحدّثت الصبح')}
          </div>
          <div className="fc__list">
            {CATCH.map((c, i) => {
              const x = pick(c, lang)
              return (
                <article className="fc__row reveal" key={c.id} style={{ transitionDelay: i * 60 + 'ms' }}>
                  <img src={`img/catch/${c.img}-600.jpg`} alt={x.name} loading="lazy" />
                  <div className="fc__body">
                    <h3>{x.name}</h3>
                    <span className="fc__prep">{x.prep}</span>
                  </div>
                  <span className={'fc__note' + (/last|آخر/i.test(x.note) ? ' is-low' : '')}>{x.note}</span>
                  <span className="fc__price">{x.price}</span>
                </article>
              )
            })}
          </div>
          <p className="fc__empty">
            {t(
              'On days when the water is rough, the list can come in short. That is the honest version of a fish restaurant.',
              'في أيام البحر فيها بيسيب القائمة قصيرة. دي الحقيقة في أي مطعم سمك.'
            )}
          </p>
          <div className="fc__actions">
            <Magnetic>
              <a className="btn btn--solid" href="/reservations" onClick={go('/reservations')} data-cursor="BOOK">
                {t('RESERVE A TABLE', 'احجز طاولة')} <ArrowRight size={15} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--outline" href="/menu" onClick={go('/menu')} data-cursor="VIEW">
                {t('SEE THE FULL MENU', 'شوف القائمة كاملة')}
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  )
}
