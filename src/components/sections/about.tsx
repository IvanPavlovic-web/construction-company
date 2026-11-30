import { ArrowRight } from 'lucide-react'

import { shell } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { ScrollReveal } from '@/components/ui/scroll-reveal'
import { useContent } from '@/content'
import { cn } from '@/lib/utils'

export function About() {
  const { about, specs } = useContent()
  return (
    <section id="o-nama" className="py-10 sm:py-12 lg:py-14">
      <div className={cn(shell, 'grid gap-10 lg:grid-cols-12 lg:items-end lg:gap-8')}>
        <div className="lg:col-span-7">
          {/* Riječi se otkrivaju skrolom: od ulaska paragrafa u ekran dok mu vrh ne dođe na 40% visine */}
          <ScrollReveal
            as="p"
            baseOpacity={0.12}
            baseRotation={0}
            blurStrength={4}
            stagger={0.05}
            wordAnimationEnd="top 40%"
            containerClassName="statement max-w-[24ch] sm:max-w-[30ch]"
          >
            {about.text}
          </ScrollReveal>
          <Button asChild variant="soft" className="mt-8">
            <a href="#proces">
              {about.cta}
              <ArrowRight strokeWidth={1.75} />
            </a>
          </Button>
        </div>
        <img
          src={about.image}
          alt={about.imageAlt}
          loading="lazy"
          className="aspect-[3/2] w-full rounded-lg object-cover lg:col-span-5"
        />
      </div>

      <dl className={cn(shell, 'mt-14 grid grid-cols-2 gap-x-6 gap-y-8 lg:mt-16 lg:grid-cols-5')}>
        {specs.map((s, i) => (
          <div
            key={s.label}
            className={cn('flex flex-col-reverse justify-end gap-2 border-t border-foreground/15 pt-4', i === specs.length - 1 && 'col-span-2 lg:col-span-1')}
          >
            <dt className="text-sm leading-snug text-muted-foreground">{s.label}</dt>
            <dd className="flex items-baseline gap-1.5">
              <span className="font-display text-[2.75rem] leading-none font-bold tracking-[-0.06em] lg:text-[3.5rem]">
                {s.value}
              </span>
              <span className="text-sm text-muted-foreground">{s.unit}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
