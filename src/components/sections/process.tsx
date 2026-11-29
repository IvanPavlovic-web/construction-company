import { SectionTitle, shell } from '@/components/brand'
import { useContent } from '@/content'

export function Process() {
  const { process } = useContent()
  return (
    <section id="proces" className="py-10 sm:py-12 lg:py-14">
      <div className={shell}>
        <SectionTitle>{process.title}</SectionTitle>

        <ol className="mt-8 border-t border-foreground/15 lg:mt-10">
          {process.steps.map((step, i) => (
            <li
              key={step.title}
              className="grid grid-cols-[2.25rem_1fr] gap-y-1.5 border-b border-foreground/15 py-5 md:grid-cols-12 md:gap-x-8 md:py-6"
            >
              <span className="pt-1 text-sm text-muted-foreground tabular-nums md:col-span-1">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="title md:col-span-4">{step.title}</h3>
              <p className="col-start-2 max-w-[44ch] text-muted-foreground md:col-span-6 md:col-start-auto md:pt-0.5">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
