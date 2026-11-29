import { SectionTitle, shell } from '@/components/brand'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { useContent } from '@/content'
import { cn } from '@/lib/utils'

export function Materials() {
  const { materials } = useContent()
  return (
    <section id="materijali" className="py-10 sm:py-12 lg:py-14">
      <div className={cn(shell, 'grid gap-8 lg:grid-cols-12 lg:gap-8')}>
        <div className="lg:col-span-4">
          <SectionTitle>{materials.title}</SectionTitle>
          <p className="mt-4 max-w-[34ch] text-muted-foreground">{materials.intro}</p>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue={materials.groups[0].id}
          className="border-t border-foreground/15 lg:col-span-8"
        >
          {materials.groups.map((group) => (
            <AccordionItem key={group.id} value={group.id} className="border-foreground/15">
              <AccordionTrigger>
                <span className="flex items-baseline gap-3">
                  <span className="title">{group.name}</span>
                  <span className="text-sm text-muted-foreground tabular-nums">{group.items.length}</span>
                </span>
              </AccordionTrigger>
              <AccordionContent>
                <p className="max-w-[52ch] text-muted-foreground">{group.text}</p>
                <ul className="mt-4 grid gap-x-8 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item} className="border-t border-foreground/10 py-2.5 text-[0.9375rem]">
                      {item}
                    </li>
                  ))}
                </ul>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  )
}
