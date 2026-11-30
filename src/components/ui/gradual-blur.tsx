import { useEffect, useRef } from 'react'

import './gradual-blur.css'

/*
  Zamućenje na dnu ekrana. Nikad ne prelazi preko hero sekcije (#top): gornja ivica blura
  se odsijeca tačno na dnu heroja, pa se blur "otkriva" tek kako sljedeća sekcija ulazi u ekran.
  Na samom kraju stranice nestaje, da footer ostane oštar.
*/
export function GradualBlur({ afterId = 'top' }: { afterId?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    let frame = 0
    const update = () => {
      frame = 0
      const vh = window.innerHeight
      const blurH = el.offsetHeight
      const blurTop = vh - blurH
      const hero = document.getElementById(afterId)
      const heroBottom = hero ? hero.getBoundingClientRect().bottom : 0

      // Koliko piksela od vrha blura još zauzima hero
      const cut = Math.min(Math.max(heroBottom - blurTop, 0), blurH)
      // Rez ide kroz varijablu na svaki sloj posebno: clip-path na roditelju bi ga učinio
      // "backdrop root"-om, pa slojevi ne bi imali šta da zamute i blur bi nestao
      el.style.setProperty('--gb-cut', `${cut}px`)
      el.style.visibility = cut >= blurH ? 'hidden' : ''

      const left = document.documentElement.scrollHeight - vh - window.scrollY
      el.classList.toggle('is-visible', left > blurH)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [afterId])

  return (
    <div ref={ref} className="gradual-blur" aria-hidden="true">
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
    </div>
  )
}
