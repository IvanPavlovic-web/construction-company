import { useEffect, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import {
  AL, BA, BG, CN, CZ, DE, DK, EE, ES, FI, FR, GB, GR, HR, HU, IE, IS, IT,
  LT, LV, ME, MK, MT, NL, NO, PL, PT, RO, RS, RU, SE, SI, SK, TR, UA,
} from 'country-flag-icons/react/3x2'

type FlagComponent = typeof GB

import { useI18n } from '@/i18n/i18n'
import { languages } from '@/i18n/languages'
import { cn } from '@/lib/utils'

// Uvozimo samo zastave koje koristimo, da bundle ostane mali
const flags: Record<string, FlagComponent> = {
  AL, BA, BG, CN, CZ, DE, DK, EE, ES, FI, FR, GB, GR, HR, HU, IE, IS, IT,
  LT, LV, ME, MK, MT, NL, NO, PL, PT, RO, RS, RU, SE, SI, SK, TR, UA,
}

function Flag({ code, className }: { code: string; className?: string }) {
  const Svg = flags[code]
  return Svg ? (
    <Svg aria-hidden="true" className={cn('h-auto w-5 shrink-0 rounded-[2px] ring-1 ring-white/15', className)} />
  ) : null
}

export function LanguageSwitcher({ compact }: { compact: boolean }) {
  const { lang, setLang, t } = useI18n()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const current = languages.find((l) => l.code === lang) ?? languages[0]

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const onClick = (e: MouseEvent) => {
      if (root.current && !root.current.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener('mousedown', onClick)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('mousedown', onClick)
    }
  }, [open])

  return (
    <div ref={root} className="pointer-events-auto relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`${t.ui.language}: ${current.name}`}
        className={cn(
          'inline-flex h-11 items-center gap-2 rounded-lg px-3 font-display text-[0.875rem] font-medium text-white uppercase transition-colors duration-100',
          compact ? 'bg-ink hover:bg-ink-raised' : 'hover:bg-ink-raised',
        )}
      >
        <Flag code={current.flag} />
        <span className="hidden sm:inline">{current.code === 'cnr' ? 'me' : current.code}</span>
        <ChevronDown
          strokeWidth={2}
          className={cn('size-3.5 text-ink-muted transition-transform duration-100', open && 'rotate-180')}
          aria-hidden="true"
        />
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={t.ui.language}
          data-lenis-prevent=""
          className="absolute top-full right-0 mt-2 grid max-h-[min(70svh,32rem)] w-[min(92vw,26rem)] grid-cols-2 gap-0.5 overflow-y-auto rounded-xl bg-ink p-2 text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)]"
        >
          {languages.map((l) => {
            const active = l.code === lang
            return (
              <li key={l.code} role="option" aria-selected={active}>
                <button
                  type="button"
                  lang={l.code}
                  onClick={() => {
                    setLang(l.code)
                    setOpen(false)
                  }}
                  className={cn(
                    'flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-[0.875rem] transition-colors duration-100 hover:bg-ink-raised',
                    active ? 'text-white' : 'text-ink-muted hover:text-white',
                  )}
                >
                  <Flag code={l.flag} />
                  <span className="flex-1 truncate">{l.name}</span>
                  {active && <Check strokeWidth={2} className="size-4 shrink-0" aria-hidden="true" />}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
