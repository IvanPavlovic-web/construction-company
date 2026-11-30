import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'

import { shell } from '@/components/brand'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { useContent } from '@/content'
import { cn } from '@/lib/utils'

/*
  Slajder modela:
  - telefon/tablet: nativni swipe sa snap-om (Lenis ne dira touch)
  - touchpad: horizontalni potez ide slajderu (data-lenis-prevent-horizontal), vertikalni skroluje stranicu
  - miš: prevlačenje (drag) sa zamahom, pa poravnanje na najbližu karticu; prevlačenje ne otvara model
  - strelice: na kraju se vraćaju na početak (i obrnuto), pa se uvijek može nastaviti dalje
  - scrollbar je sakriven svuda, i na iOS-u (traka je gurnuta ispod omotača koji je odsijeca)
*/

const DRAG_THRESHOLD = 6

export function Why({ onPickModel }: { onPickModel: (model: string) => void }) {
  const { why, ui } = useContent()
  const track = useRef<HTMLUListElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const [dragging, setDragging] = useState(false)
  const drag = useRef<{ x: number; left: number; moved: boolean; lastX: number; lastT: number; v: number } | null>(null)
  const suppressClick = useRef(false)

  useEffect(() => {
    const el = track.current
    if (!el) return
    const update = () =>
      setEdge({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 })
    update()
    el.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      el.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  /** Pozicije na koje se kartice poravnavaju (početak kartice uz scroll-padding) */
  function snapPoints(el: HTMLUListElement) {
    const pad = Number.parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0
    const max = el.scrollWidth - el.clientWidth
    return [...el.children].map((li) => Math.min(max, Math.max(0, (li as HTMLElement).offsetLeft - pad)))
  }

  function step(dir: 1 | -1) {
    const el = track.current
    if (!el) return
    const max = el.scrollWidth - el.clientWidth
    // Na kraju nastavi od početka, na početku skoči na kraj
    if (dir === 1 && el.scrollLeft >= max - 2) return el.scrollTo({ left: 0, behavior: 'smooth' })
    if (dir === -1 && el.scrollLeft <= 2) return el.scrollTo({ left: max, behavior: 'smooth' })
    const points = snapPoints(el)
    const next =
      dir === 1 ? points.find((p) => p > el.scrollLeft + 2) : [...points].reverse().find((p) => p < el.scrollLeft - 2)
    el.scrollTo({ left: next ?? (dir === 1 ? max : 0), behavior: 'smooth' })
  }

  function onPointerDown(e: PointerEvent<HTMLUListElement>) {
    suppressClick.current = false
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    const el = e.currentTarget
    drag.current = { x: e.clientX, left: el.scrollLeft, moved: false, lastX: e.clientX, lastT: e.timeStamp, v: 0 }
  }

  function onPointerMove(e: PointerEvent<HTMLUListElement>) {
    const d = drag.current
    if (!d) return
    const el = e.currentTarget
    const dx = e.clientX - d.x
    if (!d.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return
      d.moved = true
      el.setPointerCapture(e.pointerId)
      setDragging(true) // isključuje snap dok se vuče
    }
    const dt = Math.max(1, e.timeStamp - d.lastT)
    d.v = (e.clientX - d.lastX) / dt // px/ms
    d.lastX = e.clientX
    d.lastT = e.timeStamp
    el.scrollLeft = d.left - dx
  }

  function endDrag(e: PointerEvent<HTMLUListElement>) {
    const d = drag.current
    drag.current = null
    if (!d?.moved) return
    const el = e.currentTarget
    // Blokira samo klik koji odmah slijedi ovo puštanje; ako ga preglednik ne pošalje, zastavica se gasi sama
    suppressClick.current = true
    window.setTimeout(() => (suppressClick.current = false), 0)
    // Zamah: projektuj poziciju prema brzini, pa uzmi najbližu karticu
    const projected = el.scrollLeft - d.v * 220
    const target = snapPoints(el).reduce((best, p) => (Math.abs(p - projected) < Math.abs(best - projected) ? p : best), 0)
    el.scrollTo({ left: target, behavior: 'smooth' })
    // Snap vraćamo tek kad animacija završi, inače bi je prekinuo
    // (scrollend ne dođe ako je kartica već poravnata, zato uvijek i rezervni tajmer)
    const restore = () => setDragging(false)
    if ('onscrollend' in el) el.addEventListener('scrollend', restore, { once: true })
    window.setTimeout(restore, 700)
  }

  return (
    <section id="zasto" className="py-10 sm:py-12 lg:py-14">
      <div className={shell}>
        <p className="eyebrow text-muted-foreground">{why.eyebrow}</p>
        <ScrollReveal
          as="p"
          baseOpacity={0.12}
          baseRotation={0}
          blurStrength={4}
          stagger={0.05}
          wordAnimationEnd="top 40%"
          containerClassName="statement mt-6 max-w-[34ch]"
        >
          {why.text}
        </ScrollReveal>
      </div>

      <div id="modeli" className={cn(shell, 'mt-12 scroll-mt-20 lg:mt-16')}>
        <div className="flex items-end justify-between gap-4">
          <h2 className="title">{why.modelsTitle}</h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              aria-label={ui.prevModel}
              onClick={() => step(-1)}
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-md transition-colors duration-100 hover:bg-black/5',
                edge.start && 'text-foreground/40',
              )}
            >
              <ArrowLeft strokeWidth={1.75} className="size-5" />
            </button>
            <button
              type="button"
              aria-label={ui.nextModel}
              onClick={() => step(1)}
              className={cn(
                'inline-flex size-10 items-center justify-center rounded-md transition-colors duration-100 hover:bg-black/5',
                edge.end && 'text-foreground/40',
              )}
            >
              <ArrowRight strokeWidth={1.75} className="size-5" />
            </button>
          </div>
        </div>

        {/* Omotač odsijeca donjih 24px: tu završi scrollbar, pa ga nema ni na iOS-u */}
        <div className="-mx-3 mt-5 overflow-hidden sm:-mx-6 lg:mx-0">
          <ul
            ref={track}
            aria-label={why.modelsTitle}
            data-lenis-prevent-horizontal=""
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onClickCapture={(e) => {
              // Klik koji je zapravo kraj prevlačenja ne bira model
              if (suppressClick.current) {
                e.preventDefault()
                e.stopPropagation()
                suppressClick.current = false
              }
            }}
            className={cn(
              'relative -mb-6 flex scroll-px-3 gap-4 overflow-x-auto overscroll-x-contain px-3 pb-8 [scrollbar-width:none] select-none sm:scroll-px-6 sm:px-6 lg:scroll-px-0 lg:px-0 [&::-webkit-scrollbar]:hidden',
              '[@media(pointer:fine)]:cursor-grab',
              dragging ? 'snap-none [@media(pointer:fine)]:cursor-grabbing' : 'snap-x snap-mandatory',
            )}
          >
            {why.models.map((model) => (
              <li key={model.name} className="w-[72%] min-w-0 shrink-0 snap-start sm:w-[42%] lg:w-[calc((100%-3rem)/4)]">
                <button
                  type="button"
                  onClick={() => onPickModel(model.name)}
                  className={cn('group block w-full text-left', dragging && 'pointer-events-none')}
                >
                  <span className="block overflow-hidden rounded-lg">
                    <img
                      src={model.image}
                      alt={`${why.model} ${model.name}`}
                      loading="lazy"
                      draggable={false}
                      className="aspect-square w-full object-cover transition-opacity duration-100 group-hover:opacity-90"
                    />
                  </span>
                  <span className="title mt-3 block">{model.name}</span>
                  <span className="mt-1 block text-[0.9375rem] text-muted-foreground group-hover:text-foreground">
                    {why.modelsNote}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
