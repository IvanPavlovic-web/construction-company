import { useId, useLayoutEffect, useRef, type ReactNode } from 'react'
import type Lenis from 'lenis'
import { useLenis } from 'lenis/react'
import { X } from 'lucide-react'

import { cn } from '@/lib/utils'

/*
  Zentrierter Dialog auf Basis von <dialog>.showModal(): der Browser sperrt Fokus und Hintergrund
  (inert), Escape schließt. Zusätzlich: Klick auf den abgedunkelten Hintergrund schließt,
  die Seite darunter scrollt nicht, und der Fokus kehrt danach zum auslösenden Element zurück.
*/

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'

// Zählt offene Dialoge, damit verschachtelte Dialoge die Sperre nicht zu früh aufheben.
// Lenis (Smooth Scroll) wird zusätzlich angehalten, sonst würde das Mausrad die Seite dahinter bewegen.
let scrollLocks = 0
let stoppedLenis: Lenis | undefined
function lockScroll(lenis: Lenis | undefined) {
  if (scrollLocks++ > 0) return
  const gap = window.innerWidth - document.documentElement.clientWidth
  stoppedLenis = lenis
  stoppedLenis?.stop()
  document.documentElement.style.overflow = 'hidden'
  if (gap > 0) document.body.style.paddingRight = `${gap}px`
}
function unlockScroll() {
  if (--scrollLocks > 0) return
  document.documentElement.style.overflow = ''
  document.body.style.paddingRight = ''
  stoppedLenis?.start()
  stoppedLenis = undefined
}

type ModalProps = {
  open: boolean
  onClose: () => void
  title: string
  /** Kleine Zeile über dem Titel */
  eyebrow?: string
  /** Fixierter Bereich unter dem scrollbaren Inhalt, z. B. Schaltflächen */
  footer?: ReactNode
  lang?: string
  className?: string
  children: ReactNode
}

export function Modal(props: ModalProps) {
  return props.open ? <ModalInner {...props} /> : null
}

function ModalInner({ onClose, title, eyebrow, footer, lang, className, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  const pressedOnBackdrop = useRef(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const titleId = useId()
  const lenis = useLenis()
  const lenisRef = useRef(lenis)

  useLayoutEffect(() => {
    lenisRef.current = lenis
  }, [lenis])

  // Layout effect: showModal() noch vor dem ersten Zeichnen, sonst blitzt der Dialog kurz im Seitenfluss auf
  useLayoutEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    const trigger = document.activeElement as HTMLElement | null
    dialog.showModal()
    // Fokus na sadržaj: čitač ekrana počinje od teksta, strelice odmah skroluju dugi dokument
    bodyRef.current?.focus({ preventScroll: true })
    lockScroll(lenisRef.current)
    return () => {
      if (dialog.open) dialog.close()
      unlockScroll()
      trigger?.focus?.({ preventScroll: true })
    }
  }, [])

  return (
    <dialog
      ref={ref}
      lang={lang}
      aria-labelledby={titleId}
      // Sadržaj dijaloga skroluje nativno, Lenis ga ne dira
      data-lenis-prevent=""
      // Tab kruži unutar dijaloga (nativni <dialog> inače pušta fokus u UI preglednika)
      onKeyDown={(e) => {
        if (e.key !== 'Tab') return
        const focusables = [...e.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE)].filter((el) => el.offsetParent !== null)
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        const active = document.activeElement
        if (e.shiftKey && (active === first || !e.currentTarget.contains(active))) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && active === last) {
          e.preventDefault()
          first.focus()
        }
      }}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      // Nur schließen, wenn Drücken UND Loslassen auf dem Hintergrund passieren (kein Schließen beim Markieren von Text)
      onPointerDown={(e) => (pressedOnBackdrop.current = e.target === e.currentTarget)}
      onClick={(e) => {
        if (pressedOnBackdrop.current && e.target === e.currentTarget) onClose()
        pressedOnBackdrop.current = false
      }}
      className={cn(
        'modal m-auto flex max-h-[min(88svh,56rem)] w-[min(100vw-1.5rem,46rem)] max-w-none flex-col overflow-hidden rounded-xl bg-card p-0 text-card-foreground shadow-[0_24px_64px_-16px_rgba(0,0,0,0.45)]',
        className,
      )}
    >
      <header className="flex items-start justify-between gap-4 border-b border-border px-5 pt-5 pb-4 sm:px-7 sm:pt-6">
        <div className="min-w-0">
          {eyebrow && <p className="eyebrow mb-1.5 text-muted-foreground">{eyebrow}</p>}
          <h2 id={titleId} className="title text-balance">
            {title}
          </h2>
        </div>
        <button
          type="button"
          onClick={() => onClose()}
          aria-label="Schließen"
          className="-mt-1 -mr-2 inline-flex size-10 shrink-0 items-center justify-center rounded-md transition-colors duration-100 hover:bg-black/5"
        >
          <X strokeWidth={1.75} className="size-5" aria-hidden="true" />
        </button>
      </header>
      <div ref={bodyRef} tabIndex={-1} className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5 outline-none sm:px-7 sm:py-6">{children}</div>
      {footer && <footer className="border-t border-border px-5 py-4 sm:px-7">{footer}</footer>}
    </dialog>
  )
}
