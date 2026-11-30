import { ArrowRight, ArrowUpRight, Download } from 'lucide-react'

import { shell } from '@/components/brand'
import { BlurText } from '@/components/ui/blur-text'
import { Button } from '@/components/ui/button'
import { useContent } from '@/content'
import { cn } from '@/lib/utils'

/* Nebo (boje uzete sa vrha fotografije) se pretapa u gornju ivicu fotografije, pa visina slike (--img-h) određuje gdje gradijent postaje svijetao */
const sky =
  'linear-gradient(180deg, #1d5f9e 0%, #2a7fc0 calc((100% - var(--img-h)) * 0.45), #3397d5 calc(100% - var(--img-h) - 4%), #3397d5 100%)'

export function Hero() {
  const { hero } = useContent()
  const { catalog } = hero
  const isFile = catalog.href.toLowerCase().endsWith('.pdf')
  const CatalogIcon = isFile ? Download : ArrowUpRight

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] flex-col overflow-hidden [--img-h:44%] sm:[--img-h:46%] lg:h-[100svh] lg:max-h-[980px] lg:min-h-[720px] lg:[--img-h:42%]"
      style={{ background: sky }}
    >
      <img
        src={hero.image}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-(--img-h) w-full object-cover object-[35%_0%] select-none"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, #000 22%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 22%)',
        }}
      />

      <div className={cn(shell, 'relative z-10 flex flex-1 flex-col pt-[19svh] pb-3 sm:pb-6 lg:pt-[15svh]')}>
        {/* Riječi izranjaju iz zamućenja pri učitavanju; svaki red kreće 0.2s poslije prethodnog, sve traje ~1.1s */}
        <h1 className="display-hero text-white">
          {hero.lines.map((line, i) => (
            <BlurText
              key={line}
              as="span"
              text={line}
              trigger="load"
              startDelay={0.15 + i * 0.2}
              delay={90}
              stepDuration={0.4}
              blur={12}
              distance={30}
            />
          ))}
        </h1>

        <div className="mt-7">
          <Button asChild variant="soft">
            <a href="#o-nama">
              {hero.cta}
              <ArrowRight strokeWidth={1.75} />
            </a>
          </Button>
        </div>

        <a
          href={catalog.href}
          {...(isFile ? { download: true } : {})}
          className="group mt-auto grid w-full max-w-[30rem] grid-cols-[46%_1fr] overflow-hidden rounded-xl bg-ink p-1 text-white transition-colors duration-100 hover:bg-ink-raised"
        >
          <img src={catalog.image} alt="" className="aspect-[4/3] h-full w-full rounded-lg object-cover" />
          <span className="flex flex-col justify-between gap-6 p-3 pl-4">
            <span className="eyebrow text-ink-muted">{catalog.label}</span>
            <span className="flex items-end justify-between gap-3">
              <span className="title">{catalog.title}</span>
              <CatalogIcon strokeWidth={1.75} className="mb-0.5 size-5 shrink-0" aria-hidden="true" />
            </span>
          </span>
        </a>
      </div>
    </section>
  )
}
