import React from 'react'

/* Organic water divider: an irregular surface line, not a straight rule.
   `fill` is the colour of the section above it, `flip` turns it upside down. */
export default function Divider({ fill = 'var(--pearl)', flip = false, height = 84 }) {
  return (
    <span
      className={'divider' + (flip ? ' divider--flip' : '')}
      style={{ height, color: fill }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 1440 84" preserveAspectRatio="none" focusable="false">
        <path
          d="M0,0 L0,34 C92,52 168,14 268,26 C372,39 430,64 540,55 C650,46 700,20 812,24 C918,28 968,58 1078,52 C1176,47 1244,18 1332,24 C1382,27 1416,36 1440,40 L1440,0 Z"
          fill="currentColor"
        />
      </svg>
    </span>
  )
}
