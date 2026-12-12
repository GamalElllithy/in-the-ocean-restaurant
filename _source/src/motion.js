import gsap from 'gsap'

export const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Wave page transition: a water panel sweeps up, the route swaps behind it, then it lifts away. */
export function waveTo(navigate, path) {
  const el = document.getElementById('wave')
  const mark = el && el.querySelector('.wave__mark')
  const finish = () => {
    navigate(path)
    window.scrollTo(0, 0)
  }
  if (!el || reduced()) {
    finish()
    return
  }
  const tl = gsap.timeline()
  tl.set(el, { display: 'block', yPercent: 100 })
    .set(mark, { opacity: 0, y: 18 })
    .to(el, { yPercent: 0, duration: 0.62, ease: 'power3.inOut' })
    .to(mark, { opacity: 1, y: 0, duration: 0.38, ease: 'power2.out' }, '-=0.2')
    .add(finish)
    .to(mark, { opacity: 0, duration: 0.24 }, '+=0.06')
    .to(el, { yPercent: -100, duration: 0.74, ease: 'power3.inOut' }, '-=0.08')
    .set(el, { display: 'none' })
}

/* Word-by-word mask reveal for headings. Expects .wl > span children. */
export function revealWords(scope, opts = {}) {
  const inner = scope.querySelectorAll('.wl > span')
  if (!inner.length) return null
  if (reduced()) {
    gsap.set(inner, { yPercent: 0, opacity: 1 })
    return null
  }
  return gsap.fromTo(
    inner,
    { yPercent: 118 },
    { yPercent: 0, duration: opts.duration || 1.05, ease: 'power3.out', stagger: opts.stagger || 0.075, delay: opts.delay || 0 }
  )
}
