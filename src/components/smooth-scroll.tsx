import type { ReactNode } from 'react'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'

/*
  Lenis smooth scroll za cijeli sajt (po uzoru na ui-layouts.com/components/smooth-scroll: <ReactLenis root>).
  - anchors: linkovi #sekcija skroluju glatko i poštuju scroll-margin-top (fiksni header)
  - touch ostaje nativan (syncTouch je isključen), pa mobilni scroll radi kao i do sada
  - korisnici sa "smanji animacije" dobijaju običan scroll
  - elementi sa data-lenis-prevent (dijalozi, lista jezika) skroluju nativno
*/
const reduceMotion = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function SmoothScroll({ children }: { children: ReactNode }) {
  if (reduceMotion) return <>{children}</>

  return (
    <ReactLenis root options={{ lerp: 0.1, wheelMultiplier: 1, anchors: true, autoRaf: true }}>
      {children}
    </ReactLenis>
  )
}
