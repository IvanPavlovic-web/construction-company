import { SectionTitle, shell } from '@/components/brand'
import { useContent } from '@/content'
import { cn } from '@/lib/utils'

export function Buildings() {
  const { buildings } = useContent()
  return (
    <section id="objekti" className="py-10 sm:py-12 lg:py-14">
      <div className={shell}>
        <SectionTitle>{buildings.title}</SectionTitle>

        <div className="mt-8 grid gap-12 md:grid-cols-3 md:gap-5 lg:mt-10">
          {buildings.items.map((item) => (
            <article key={item.label}>
              <h3 className="eyebrow text-muted-foreground">{item.label}</h3>
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className={cn('mt-4 aspect-[2/1] w-full rounded-lg object-cover md:aspect-[4/3]')}
              />
              <p className="mt-3 max-w-[34ch] text-[0.9375rem] text-muted-foreground">{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
