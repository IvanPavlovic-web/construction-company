import { useEffect, useState } from 'react'
import { Plus } from 'lucide-react'

import { Monogram, Wordmark, shell } from '@/components/brand'
import { LanguageSwitcher } from '@/components/language-switcher'
import { useConsent } from '@/consent/consent'
import { useContent } from '@/content'
import { legalTitles } from '@/legal/documents'
import { useLegal } from '@/legal/legal'
import { cn } from '@/lib/utils'

/*
  Dva stanja kao u prototipu.
  Preko hero fotografije je puna crna traka sa nazivom, ispod nje samo monogram, izbor jezika i dugme Meni.
*/
export function SiteHeader() {
  const { brand, nav, ui } = useContent()
  const { openDoc } = useLegal()
  const { openSettings } = useConsent()
  const [open, setOpen] = useState(false)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const onScroll = () => {
      const limit = hero ? hero.offsetHeight - 120 : 400
      setCompact(window.scrollY > limit)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const menuButton = (
    <button
      type="button"
      onClick={() => setOpen((v) => !v)}
      aria-expanded={open}
      aria-controls="glavni-meni"
      className={cn(
        'pointer-events-auto inline-flex h-11 items-center gap-3 rounded-lg px-4 font-display text-[0.9375rem] font-medium tracking-[-0.01em] text-white transition-colors duration-100',
        compact ? 'bg-ink hover:bg-ink-raised' : 'hover:bg-ink-raised',
      )}
    >
      {ui.menu}
      <Plus
        strokeWidth={2}
        className={cn('size-4 transition-transform duration-100', open && 'rotate-45')}
        aria-hidden="true"
      />
    </button>
  )

  const actions = (
    <div className="flex items-center gap-1">
      <LanguageSwitcher compact={compact} />
      {menuButton}
    </div>
  )

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-3">
      <div className={shell}>
        {compact ? (
          <div className="flex items-center justify-between">
            <a href="#top" aria-label={`${brand.name}, ${ui.home}`} className="pointer-events-auto">
              <Monogram />
            </a>
            {actions}
          </div>
        ) : (
          <div className="pointer-events-auto flex h-12 items-center justify-between gap-3 rounded-lg bg-ink pr-0.5 pl-4 text-white">
            <a href="#top" aria-label={ui.home} className="min-w-0 truncate max-sm:py-3">
              <Wordmark />
            </a>
            <nav aria-label={ui.mainNav} className="hidden items-center gap-6 xl:flex">
              {nav.slice(0, 5).map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className="text-[0.875rem] whitespace-nowrap text-ink-muted transition-colors duration-100 hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            {actions}
          </div>
        )}

        {open && (
          <nav
            id="glavni-meni"
            aria-label={ui.menu}
            className="pointer-events-auto mt-2 ml-auto w-full max-w-sm rounded-xl bg-ink p-2 text-white shadow-[0_16px_40px_-16px_rgba(0,0,0,0.5)]"
          >
            <ul>
              {nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between rounded-lg px-3 py-2.5 font-display text-2xl font-semibold tracking-[-0.035em] transition-colors duration-100 hover:bg-ink-raised"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
            {/* max-sm: veće površine za dodir na telefonu; na većim ekranima izgled ostaje isti */}
            <div className="mt-2 border-t border-ink-line px-3 pt-3 pb-1.5 text-sm text-ink-muted max-sm:pt-1.5">
              <a href={brand.phoneHref} className="block text-white max-sm:py-2">
                {brand.phone}
              </a>
              <a href={`mailto:${brand.email}`} className="block max-sm:py-2">
                {brand.email}
              </a>
            </div>
            {/* Impressum muss jederzeit erreichbar sein, der Footer erscheint erst ganz unten */}
            <div
              lang="de-AT"
              className="flex flex-wrap gap-x-4 gap-y-1 px-3 pt-2 pb-1.5 text-[0.8125rem] text-ink-muted max-sm:gap-y-0 max-sm:pt-0 [&>button]:max-sm:py-2.5"
            >
              {(['impressum', 'datenschutz'] as const).map((doc) => (
                <button
                  key={doc}
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    openDoc(doc)
                  }}
                  className="hover:text-white"
                >
                  {legalTitles[doc]}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  openSettings()
                }}
                className="hover:text-white"
              >
                Cookie-Einstellungen
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
