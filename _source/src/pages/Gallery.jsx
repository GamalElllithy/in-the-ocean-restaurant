import React, { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { X } from 'lucide-react'
import { DISHES } from '../data'
import { pick, useLang, usePageTheme, useReveal } from '../lib'
import PageHead from '../components/PageHead'
import Photo from '../components/Photo'

const EDITORIAL = [
  'ocean/open-sea-04',
  'beaches/beach-04',
  'underwater/underwater-03',
  'coastlines/coast-04',
  'restaurant/room-04',
  'beaches/beach-06',
  'ocean/open-sea-05',
  'coastlines/coast-06',
]

export default function Gallery() {
  const { lang } = useLang()
  const ref = useReveal()
  const [open, setOpen] = useState(null)
  usePageTheme('light', 'light')
  const t = (en, ar) => (lang === 'ar' ? ar : en)

  useEffect(() => {
    document.documentElement.style.overflow = open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [open])

  const dishCells = ['01', '11', '18', '21', '24', '30']
    .map((id) => DISHES.find((d) => d.id === id))
    .filter(Boolean)

  return (
    <div className="pg gl" ref={ref}>
      <PageHead
        eyebrow={t('Gallery', 'الصور')}
        title={t('SEEN FROM THE TABLE.', 'من على الطرابيزة.')}
        lede={t(
          'Frames from the room, the plates, and the water outside the window.',
          'صور من الصالة، ومن الأطباق، ومن المية اللي ورا الشباك.'
        )}
      />
      <section className="gl__wrap">
        <div className="shell">
          <div className="gl__grid">
            {dishCells.map((d, i) => (
              <figure
                className={'gl__cell gl__cell--' + ((i % 4) + 1) + ' reveal'}
                key={d.id}
                onClick={() => setOpen({ src: `img/dishes/${d.id}-1400.avif`, cap: pick(d, lang).name })}
                data-cursor="VIEW"
              >
                <img src={`img/dishes/${d.id}-1400.avif`} alt={pick(d, lang).name} loading="lazy" />
                <figcaption>{pick(d, lang).name}</figcaption>
              </figure>
            ))}
            {EDITORIAL.map((p, i) => (
              <figure
                className={'gl__cell gl__cell--' + ((i % 4) + 1) + ' reveal'}
                key={p}
                onClick={() => setOpen({ photo: p, cap: t('Ocean World', 'عالم المحيط') })}
                data-cursor="VIEW"
              >
                <Photo path={p} size={800} alt="" />
                <figcaption>{t('Ocean World', 'عالم المحيط')}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open && (
          <motion.div className="glv" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(null)}>
            <button className="glv__close" aria-label="Close">
              <X size={22} />
            </button>
            <motion.figure
              className="glv__fig"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 0.61, 0.36, 1] }}
            >
              {open.photo ? <Photo path={open.photo} size={1400} alt="" loading="eager" /> : <img src={open.src} alt="" />}
              <figcaption>{open.cap}</figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
