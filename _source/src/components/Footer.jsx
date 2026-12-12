import React from 'react'
import { useNavigate } from 'react-router-dom'
import { Clock, Phone } from 'lucide-react'
import { SITE } from '../data'
import { pick, useLang } from '../lib'
import { waveTo } from '../motion'

const PAGES = [
  { to: '/menu', en: 'Menu', ar: 'القائمة' },
  { to: '/fresh-catch', en: 'Fresh Catch', ar: 'صيد اليوم' },
  { to: '/ocean-world', en: 'Ocean World', ar: 'عالم المحيط' },
  { to: '/experience', en: 'Experience', ar: 'التجربة' },
  { to: '/story', en: 'Our Story', ar: 'حكايتنا' },
  { to: '/gallery', en: 'Gallery', ar: 'الصور' },
  { to: '/reservations', en: 'Reservations', ar: 'الحجز' },
]

export default function Footer() {
  const { lang } = useLang()
  const navigate = useNavigate()
  const go = (to) => (e) => {
    e.preventDefault()
    waveTo(navigate, to)
  }
  return (
    <footer className="foot">
      <div className="foot__grid">
        <div>
          <div className="foot__mark">IN THE OCEAN</div>
          <p className="foot__tag">{pick(SITE.tagline, lang)}</p>
        </div>
        <div>
          <h4>{lang === 'ar' ? 'المواعيد' : 'Hours'}</h4>
          <p>
            <Clock size={13} style={{ marginInlineEnd: 6, verticalAlign: -1 }} />
            {pick(SITE.hours, lang)}
          </p>
          <p>{lang === 'ar' ? 'الحجز بيتأكد على واتساب.' : 'Reservations are confirmed on WhatsApp.'}</p>
        </div>
        <div>
          <h4>{lang === 'ar' ? 'تواصل' : 'Contact'}</h4>
          <p>
            <a href={SITE.phoneHref} dir="ltr" style={{ display: 'inline-block' }}>
              {SITE.phone}
            </a>
          </p>
          <p>
            <a href={`https://wa.me/${SITE.whatsapp}`} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
          </p>
        </div>
        <div>
          <h4>{lang === 'ar' ? 'الصفحات' : 'The site'}</h4>
          {PAGES.map((p) => (
            <p key={p.to}>
              <a href={p.to} onClick={go(p.to)}>
                {lang === 'ar' ? p.ar : p.en}
              </a>
            </p>
          ))}
        </div>
      </div>
      <div className="foot__base">
        <span>© {new Date().getFullYear()} IN THE OCEAN</span>
        <span>{lang === 'ar' ? 'الموقع من تصميم جمال الليثي' : 'Site by Gamal Ellithy'}</span>
      </div>
    </footer>
  )
}
