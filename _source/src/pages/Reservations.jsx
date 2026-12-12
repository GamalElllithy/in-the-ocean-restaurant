import React, { useState } from 'react'
import { Clock, Phone } from 'lucide-react'
import { SITE } from '../data'
import { pick, useLang, usePageTheme } from '../lib'
import PageHead from '../components/PageHead'
import Photo from '../components/Photo'
import Magnetic from '../components/Magnetic'
import EmptyState from '../components/EmptyState'

export default function Reservations() {
  const { lang } = useLang()
  const [form, setForm] = useState({ name: '', phone: '', guests: '2', date: '', time: '20:00', notes: '' })
  usePageTheme('dark', 'dark')
  const t = (en, ar) => (lang === 'ar' ? ar : en)

  const [err, setErr] = useState({})
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => {
    setForm({ ...form, [k]: e.target.value })
    setErr({ ...err, [k]: '', all: '' })
    setSent(false)
  }
  const OPEN_H = 12
  const CLOSE_H = 24
  const hourOf = (v) => {
    const [h, m] = String(v || '').split(':').map(Number)
    return Number.isNaN(h) ? null : h + (m || 0) / 60
  }
  const hr = hourOf(form.time)
  const outOfHours = hr !== null && (hr < OPEN_H || hr >= CLOSE_H)

  const submit = (e) => {
    e.preventDefault()
    const next = {}
    if (String(form.name).trim().length < 2) next.name = t('We need a name for the table.', 'محتاجين اسم للحجز.')
    if (!/^01[0125][0-9]{8}$/.test(String(form.phone).replace(/[^0-9]/g, '')))
      next.phone = t('An Egyptian mobile number, like 01012345678.', 'رقم موبايل مصري، زي 01012345678.')
    if (!form.date) next.date = t('Pick a day.', 'اختار اليوم.')
    if (Object.keys(next).length || outOfHours) {
      setErr(next)
      return
    }
    const lines =
      lang === 'ar'
        ? [
            'حجز طاولة في IN THE OCEAN',
            `الاسم: ${form.name}`,
            `الموبايل: ${form.phone}`,
            `عدد الأفراد: ${form.guests}`,
            `التاريخ: ${form.date}`,
            `الوقت: ${form.time}`,
            form.notes ? `ملاحظات: ${form.notes}` : '',
          ]
        : [
            'Table reservation at IN THE OCEAN',
            `Name: ${form.name}`,
            `Phone: ${form.phone}`,
            `Guests: ${form.guests}`,
            `Date: ${form.date}`,
            `Time: ${form.time}`,
            form.notes ? `Notes: ${form.notes}` : '',
          ]
    const text = encodeURIComponent(lines.filter(Boolean).join('\n'))
    window.open(`https://wa.me/${SITE.whatsapp}?text=${text}`, '_blank', 'noopener')
    setSent(true)
  }

  return (
    <div className="pg pg--dark rs">
      <PageHead
        tone="dark"
        eyebrow={t('Reservations', 'الحجز')}
        title={t('YOUR TABLE IS WAITING BENEATH THE WAVES.', 'طاولتك مستنياك تحت الموج.')}
        lede={t(
          'Send the request and we confirm on WhatsApp within minutes. Parties above eight, call the same number.',
          'ابعت الطلب وهنأكده على واتساب في دقايق. للمجموعات فوق ٨ أفراد، كلّم نفس الرقم.'
        )}
      />
      <section className="rs__wrap">
        <div className="shell rs__grid">
          <div className="rs__aside">
            <figure className="rs__fig">
              <Photo path="restaurant/room-02" size={1400} alt={t('A table by the water', 'طاولة على البحر')} />
            </figure>
            <div className="rs__info">
              <p>
                <Clock size={14} /> {pick(SITE.hours, lang)}
              </p>
              <p>
                <Phone size={14} /> <a href={SITE.phoneHref} dir="ltr">{SITE.phone}</a>
              </p>
              <p className="rs__note">
                {t(
                  'The room seats sixty. The tables by the glass are the first to go.',
                  'الصالة ٦٠ كرسي. الطرابيزة اللي جنب الشباك أول اللي بتخلص.'
                )}
              </p>
            </div>
          </div>

          <form className="form rs__form" onSubmit={submit}>
            <div className="form__row">
              <div className="field">
                <label htmlFor="r-name">{t('Name', 'الاسم')}</label>
                <input id="r-name" value={form.name} onChange={set('name')} required placeholder={t('Your name', 'اسمك')} aria-invalid={!!err.name} />
                {err.name && <span className="rs__err">{err.name}</span>}
              </div>
              <div className="field">
                <label htmlFor="r-phone">{t('Phone', 'رقم الموبايل')}</label>
                <input id="r-phone" value={form.phone} onChange={set('phone')} required placeholder="01xxxxxxxxx" dir="ltr" aria-invalid={!!err.phone} />
                {err.phone && <span className="rs__err">{err.phone}</span>}
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label htmlFor="r-guests">{t('Guests', 'عدد الأفراد')}</label>
                <select id="r-guests" value={form.guests} onChange={set('guests')}>
                  {['1', '2', '3', '4', '5', '6', '7', '8'].map((n) => (
                    <option key={n} value={n}>
                      {n} {lang === 'ar' ? 'أفراد' : n === '1' ? 'guest' : 'guests'}
                    </option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="r-date">{t('Date', 'التاريخ')}</label>
                <input id="r-date" type="date" value={form.date} onChange={set('date')} required aria-invalid={!!err.date} />
                {err.date && <span className="rs__err">{err.date}</span>}
              </div>
            </div>
            <div className="form__row">
              <div className="field">
                <label htmlFor="r-time">{t('Time', 'الوقت')}</label>
                <input id="r-time" type="time" value={form.time} onChange={set('time')} />
              </div>
              <div className="field">
                <label htmlFor="r-notes">{t('Notes', 'ملاحظات')}</label>
                <input id="r-notes" value={form.notes} onChange={set('notes')} placeholder={t('Occasion, seating, allergies…', 'مناسبة، مكان، حساسية…')} />
              </div>
            </div>
            {outOfHours && (
              <EmptyState
                tone="dark"
                title={t('We are not at the table at that hour.', 'مش بنكون على الترابيزة الساعة دي.')}
                body={t(
                  'We seat from 12 in the afternoon until midnight, every day. Send the hour you want and we will answer on WhatsApp.',
                  'بنسِتّ من ١٢ الضهر لحد نص الليل، كل يوم. ابعت الساعة اللي تناسبك وهنرد عليك على واتساب.'
                )}
                action={
                  <a className="btn btn--ghost" href={SITE.phoneHref} dir="ltr">
                    {SITE.phone}
                  </a>
                }
              />
            )}
            {sent && !outOfHours && (
              <p className="rs__sent">
                {t('WhatsApp is open with your request. Send it and we will confirm.', 'واتساب فتح والطلب جاهز. ابعته وهنأكدلك.')}
              </p>
            )}
            <Magnetic>
              <button className="btn btn--solid rs__submit" type="submit" data-cursor="BOOK">
                {t('RESERVE YOUR OCEAN TABLE', 'احجز طاولتك')}
              </button>
            </Magnetic>
            <p className="rs__hint">{t('Opens WhatsApp with your request ready to send.', 'هيفتح واتساب والرسالة جاهزة للإرسال.')}</p>
          </form>
        </div>
      </section>
    </div>
  )
}
