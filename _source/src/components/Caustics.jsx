import React from 'react'
import causticA from '../assets/light/caustic-01.png'
import causticB from '../assets/light/caustic-02.png'

/* Underwater light caustics: two slow-drifting light nets over dark sections.
   CSS-only motion (transform + opacity), quieter on mobile and with reduced motion. */
export default function Caustics({ tone = 'warm' }) {
  return (
    <span className={'caustics caustics--' + tone} aria-hidden="true">
      <span className="caustics__l caustics__l--a" style={{ backgroundImage: `url(${causticA})` }} />
      <span className="caustics__l caustics__l--b" style={{ backgroundImage: `url(${causticB})` }} />
    </span>
  )
}
