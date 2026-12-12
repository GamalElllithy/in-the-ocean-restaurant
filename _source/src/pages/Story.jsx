import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { PHILOSOPHY, STORIES } from '../data'
import { pick, useLang, usePageTheme, useReveal, Stars } from '../lib'
import { waveTo } from '../motion'
import PageHead from '../components/PageHead'
import Magnetic from '../components/Magnetic'

export default function Story() {
  const { lang } = useLang()
  const navigate = useNavigate()
  const ref = useReveal()
  usePageTheme('light', 'light')
  const t = (en, ar) => (lang === 'ar' ? ar : en)
  const go = (to) => (e) => {
    e.preventDefault()
    waveTo(navigate, to)
  }
  const featured = STORIES.find((s) => s.featured) || STORIES[0]

  return (
    <div className="pg st" ref={ref}>
      <PageHead
        eyebrow={t('Our Story', 'حكايتنا')}
        title={t('WHY WE COOK THIS WAY.', 'إحنا بنطبخ كده ليه.')}
        lede={t(
          'Three rules, written before the first service and never changed.',
          'تلات قواعد، اتكتبت قبل أول خدمة ومتغيّرتش.'
        )}
      />
      <section className="st__wrap">
        <div className="shell">
          <div className="st__timeline">
            <span className="st__line" />
            {PHILOSOPHY.map((p, i) => (
              <article className="st__item reveal" key={p.n} style={{ transitionDelay: i * 90 + 'ms' }}>
                <span className="st__dot" />
                <span className="st__num">{p.n}</span>
                <div>
                  <h3>{pick(p, lang).t}</h3>
                  <p>{pick(p, lang).d}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="st__quote reveal">
            <Stars n={featured.rating} size={15} />
            <blockquote>“{pick(featured, lang)}”</blockquote>
            <span className="st__by">
              {pick(featured.name, lang)} · {pick(featured.meta, lang)}
            </span>
          </div>

          <div className="st__actions reveal">
            <Magnetic>
              <a className="btn btn--solid" href="/menu" onClick={go('/menu')} data-cursor="VIEW">
                {t('SEE WHAT WE COOK', 'شوف بنطبخ إيه')} <ArrowRight size={15} />
              </a>
            </Magnetic>
            <Magnetic>
              <a className="btn btn--outline" href="/experience" onClick={go('/experience')} data-cursor="VIEW">
                {t('THE ROOM', 'المكان')}
              </a>
            </Magnetic>
          </div>
        </div>
      </section>
    </div>
  )
}
