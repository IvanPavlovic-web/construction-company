import { ArrowRight, Phone } from 'lucide-react'

import { Monogram, shell } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { ScrollExpand } from '@/components/ui/scroll-expand'
import { company } from '@/config/company'
import { useConsent } from '@/consent/consent'
import { useContent } from '@/content'
import { legalTitles, type LegalDoc } from '@/legal/documents'
import { useLegal } from '@/legal/legal'
import { cn } from '@/lib/utils'

const year = new Date().getFullYear()

// AGB erscheinen erst, wenn das Unternehmen freigegebene AGB liefert (company.agbAvailable)
const legalLinks: Array<{ doc: LegalDoc; label: string }> = [
  { doc: 'impressum', label: legalTitles.impressum },
  { doc: 'datenschutz', label: legalTitles.datenschutz },
  { doc: 'cookies', label: legalTitles.cookies },
  ...(company.agbAvailable ? [{ doc: 'agb' as const, label: 'AGB' }] : []),
]

// Telefon: veća površina za dodir (py) bez pomjeranja rasporeda (-my); footer nema viška visine
const tapArea = 'max-md:-my-1.5 max-md:inline-block max-md:py-1.5'
const legalLink = cn('text-white/60 underline-offset-4 transition-colors duration-100 hover:text-white hover:underline', tapArea)

/* Slika se širi dok se skroluje, a kad dođe do punog ekrana na njenom dnu se pojavi footer */
export function SiteFooter() {
  const { brand, contact, footer, nav, ui } = useContent()
  const { openDoc } = useLegal()
  const { openSettings } = useConsent()
  const closing = footer

  return (
    <footer className="mt-10">
      <ScrollExpand
        src={closing.image}
        alt={closing.imageAlt}
        title={closing.title}
        scrollHint={closing.hint}
        startWidth={56}
        startHeight={62}
        startRadius={14}
        mediaZoom={1.25}
        scrollDistance={1.1}
        holdDistance={0.25}
        overlayScrim={0.85}
        useWindowScroll
        overlayClassName="scroll-expand__overlay--bottom"
      >
        {/* Tamni prelaz ispod teksta, da CTA i linkovi budu čitljivi i preko svijetlih dijelova fotografije */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.6)_40%,rgba(0,0,0,0.38)_70%,rgba(0,0,0,0.3)_100%)] lg:bg-[linear-gradient(to_top,rgba(0,0,0,0.82)_0%,rgba(0,0,0,0.55)_38%,rgba(0,0,0,0.3)_65%,rgba(0,0,0,0.15)_100%)]"
        />
        {/* CTA zauzima prostor iznad footera; naslov preuzima rečenicu koja je bila preko slike */}
        <div className={cn(shell, 'flex min-h-0 flex-1 items-end pt-20 pb-7 text-white sm:pt-24 sm:pb-10 lg:items-center lg:pb-0')}>
          <div className="grid w-full gap-6 lg:grid-cols-12 lg:items-end lg:gap-8">
            <div className="lg:col-span-7">
              <h2 className="heading text-balance [text-shadow:0_2px_24px_rgba(0,0,0,0.35)]">{footer.title}</h2>
              <p className="mt-4 max-w-[42ch] text-[0.9375rem] text-white/75 sm:text-base">{contact.call.text}</p>
            </div>
            <div className="flex flex-wrap gap-2 lg:col-span-5 lg:justify-end">
              <Button asChild variant="soft" size="lg">
                <a href="#kontakt">
                  {contact.form.submit}
                  <ArrowRight strokeWidth={1.75} />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white/10 text-white ring-1 ring-white/30 backdrop-blur-sm ring-inset hover:bg-white/20"
              >
                <a href={brand.phoneHref}>
                  <Phone strokeWidth={1.75} />
                  {contact.call.cta}
                </a>
              </Button>
            </div>
          </div>
        </div>

        <div className={cn(shell, 'pb-6 text-white sm:pb-8')}>
          <div className="grid gap-8 border-t border-white/25 pt-8 md:grid-cols-12">
            {/* Na telefonu sakriveno: logo je već u headeru, a CTA treba prostor */}
            <div className="hidden items-start gap-4 md:col-span-5 md:flex">
              <Monogram className="size-10 shrink-0" />
              <p className="max-w-[30ch] text-sm text-white/75">{footer.line}</p>
            </div>
            <nav aria-label={ui.footerNav} className="md:col-span-4">
              <ul className="grid grid-cols-2 gap-y-1.5 text-[0.9375rem]">
                {nav.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className={cn('text-white/75 hover:text-white', tapArea)}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-1.5 text-[0.9375rem] md:col-span-3">
              <a href={brand.phoneHref} className="block hover:text-white/75 max-md:-my-1.5 max-md:py-1.5">
                {brand.phone}
              </a>
              <a href={`mailto:${brand.email}`} className="block hover:text-white/75 max-md:-my-1.5 max-md:py-1.5">
                {brand.email}
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/15 pt-5 md:flex-row md:items-center md:justify-between">
            <nav aria-label="Rechtliches" lang="de-AT">
              <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[0.875rem]">
                {legalLinks.map((l) => (
                  <li key={l.doc}>
                    <button type="button" onClick={() => openDoc(l.doc)} className={legalLink} aria-haspopup="dialog">
                      {l.label}
                    </button>
                  </li>
                ))}
                <li>
                  <button type="button" onClick={openSettings} className={legalLink} aria-haspopup="dialog">
                    Cookie-Einstellungen
                  </button>
                </li>
              </ul>
            </nav>
            <div className="eyebrow flex flex-wrap gap-x-4 gap-y-1 text-white/60">
              <span>
                © {year} {brand.name}
              </span>
              <span>{brand.region}</span>
            </div>
          </div>
        </div>
      </ScrollExpand>
    </footer>
  )
}
