import { ArrowUpRight } from 'lucide-react'

import { shell } from '@/components/brand'
import { useContent } from '@/content'

export function Construction() {
  const { construction } = useContent()
  const href = construction.catalogHref
  const isFile = href.toLowerCase().endsWith('.pdf')

  return (
    <section id="konstrukcija" className="py-6 lg:py-10">
      <div className={shell}>
        <div className="overflow-hidden rounded-xl bg-ink p-1 text-white">
          <img
            src={construction.image}
            alt={construction.imageAlt}
            loading="lazy"
            className="aspect-[16/10] w-full rounded-lg object-cover sm:aspect-[2/1] lg:aspect-[5/2]"
          />
          <div className="grid gap-6 px-3 pt-6 pb-2 sm:px-5 lg:grid-cols-12 lg:gap-8 lg:px-6 lg:pt-8 lg:pb-5">
            <div className="lg:col-span-7">
              <p className="eyebrow text-ink-muted">{construction.eyebrow}</p>
              <p className="mt-4 font-display text-[1.375rem] leading-[1.12] font-medium tracking-[-0.03em] sm:text-[1.75rem]">
                {construction.text}
              </p>
            </div>
            <a
              href={href}
              {...(isFile ? { download: true } : {})}
              className="ml-auto flex min-h-36 w-full max-w-[22rem] flex-col justify-between rounded-lg bg-ink-raised p-4 transition-colors duration-100 hover:bg-ink-line lg:col-span-5 lg:self-end"
            >
              <span className="text-sm text-ink-muted">.PDF</span>
              <span className="flex items-end justify-between gap-4">
                <span className="title max-w-[12ch]">{construction.cardTitle}</span>
                <ArrowUpRight strokeWidth={1.75} className="mb-0.5 size-5 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
