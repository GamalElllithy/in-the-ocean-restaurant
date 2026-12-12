import React from 'react'

/* Serves AVIF with a WebP fallback from /img/<dir>/<name>-<size>.*  */
export default function Photo({ path, size = 1400, alt = '', className = '', loading = 'lazy', sizes }) {
  const [dir, name] = String(path).split('/')
  const big = Math.min(size, 1400)
  const small = size <= 800 ? 800 : 1400
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={`img/${dir}/${name}-1400.avif`} sizes={sizes} />
      <source type="image/webp" srcSet={`img/${dir}/${name}-${big}.webp`} sizes={sizes} />
      <img src={`img/${dir}/${name}-${small > 800 ? 1400 : 800}.webp`} alt={alt} loading={loading} />
    </picture>
  )
}
