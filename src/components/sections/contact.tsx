import { useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'

import { SectionTitle, shell } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useContent } from '@/content'
import { cn } from '@/lib/utils'

// Na telefonu link pokriva cijelu visinu reda (lakše se pogodi prstom), izgled ostaje isti
const tapRow = 'max-sm:-my-3.5 max-sm:inline-block max-sm:py-3.5'

type Props = {
  type: string
  onTypeChange: (value: string) => void
}

export function Contact({ type, onTypeChange }: Props) {
  const { brand, contact, why } = useContent()
  const f = contact.form
  const [sent, setSent] = useState(false)

  // Vrijednost polja je 'villa' ili 'model:Versailles', a u emailu i polju se prikazuje tekst na izabranom jeziku
  const typeLabel = (value: string) =>
    value.startsWith('model:')
      ? `${why.model} ${value.slice(6)}`
      : (contact.typeOptions.find((o) => o.value === value)?.label ?? value)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const get = (key: string) => String(data.get(key) ?? '').trim()

    const lines = [
      `${f.name}: ${get('ime')}`,
      `${f.email}: ${get('email')}`,
      `${f.phone}: ${get('telefon') || '-'}`,
      `${f.location}: ${get('lokacija') || '-'}`,
      `${f.type}: ${type ? typeLabel(type) : '-'}`,
      `${f.area}: ${get('povrsina') ? `${get('povrsina')} m²` : '-'}`,
      '',
      get('poruka'),
    ]
    const subject = `${f.subject}${type ? `, ${typeLabel(type)}` : ''}`

    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\n'))}`
    setSent(true)
  }

  return (
    <section id="kontakt" className="py-10 sm:py-12 lg:py-14">
      <div className={cn(shell, 'grid gap-10 lg:grid-cols-12 lg:gap-8')}>
        <div className="lg:col-span-5">
          <SectionTitle>{contact.title}</SectionTitle>
          <p className="mt-4 max-w-[36ch] text-muted-foreground">{contact.intro}</p>

          <dl className="mt-8 border-t border-foreground/15 text-[0.9375rem]">
            {[
              { k: f.phone, v: <a href={brand.phoneHref} className={tapRow}>{brand.phone}</a> },
              { k: f.email, v: <a href={`mailto:${brand.email}`} className={tapRow}>{brand.email}</a> },
              { k: contact.regionLabel, v: brand.region },
            ].map((row) => (
              <div key={row.k} className="flex items-baseline justify-between gap-4 border-b border-foreground/15 py-3.5">
                <dt className="shrink-0 text-muted-foreground">{row.k}</dt>
                <dd className="text-right max-sm:text-balance">{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <form onSubmit={handleSubmit} className="rounded-xl bg-card p-4 sm:p-7 lg:col-span-7">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="ime" label={f.name}>
              <Input id="ime" name="ime" autoComplete="name" required />
            </Field>
            <Field id="email" label={f.email}>
              <Input id="email" name="email" type="email" autoComplete="email" required />
            </Field>
            <Field id="telefon" label={f.phone}>
              <Input id="telefon" name="telefon" type="tel" autoComplete="tel" />
            </Field>
            <Field id="lokacija" label={f.location}>
              <Input id="lokacija" name="lokacija" placeholder={f.locationPlaceholder} />
            </Field>
            <Field id="tip" label={f.type}>
              <Select value={type} onValueChange={onTypeChange}>
                <SelectTrigger id="tip">
                  <SelectValue placeholder={f.typePlaceholder} />
                </SelectTrigger>
                <SelectContent>
                  <SelectGroup>
                    {contact.typeOptions.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                  <SelectSeparator />
                  <SelectGroup>
                    <SelectLabel>{f.modelsGroup}</SelectLabel>
                    {why.models.map((m) => (
                      <SelectItem key={m.name} value={`model:${m.name}`}>
                        {why.model} {m.name}
                      </SelectItem>
                    ))}
                  </SelectGroup>
                </SelectContent>
              </Select>
            </Field>
            <Field id="povrsina" label={f.area}>
              <div className="relative">
                <Input
                  id="povrsina"
                  name="povrsina"
                  inputMode="numeric"
                  placeholder={f.areaPlaceholder}
                  className="pr-11"
                />
                <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-muted-foreground">
                  m²
                </span>
              </div>
            </Field>
            <Field id="poruka" label={f.message} className="sm:col-span-2">
              <Textarea id="poruka" name="poruka" placeholder={f.messagePlaceholder} />
            </Field>
          </div>

          <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-[24rem] text-sm text-muted-foreground">
              {sent ? (
                <>
                  {f.fallback}{' '}
                  <a href={`mailto:${brand.email}`} className="text-foreground underline underline-offset-4">
                    {brand.email}
                  </a>
                  .
                </>
              ) : (
                f.note
              )}
            </p>
            <Button type="submit" size="lg" className="shrink-0">
              {f.submit}
              <ArrowRight strokeWidth={1.75} />
            </Button>
          </div>
        </form>
      </div>

      <div className={cn(shell, 'mt-10 lg:mt-14')}>
        <div className="rounded-xl bg-ink p-5 text-white sm:p-8">
          <h2 className="title">{contact.call.title}</h2>
          <p className="mt-4 max-w-[40ch] text-ink-muted">{contact.call.text}</p>
          <a
            href={brand.phoneHref}
            className="group mt-10 flex items-center gap-3 font-display text-[clamp(2.5rem,1.4rem+5.4vw,6.5rem)] leading-[0.9] font-bold tracking-[-0.05em] uppercase sm:gap-5"
          >
            <ArrowRight
              strokeWidth={2.25}
              className="size-[0.62em] shrink-0 transition-transform duration-100 group-hover:translate-x-1"
              aria-hidden="true"
            />
            {contact.call.cta}
          </a>
          <p className="mt-4 text-sm text-ink-muted">{brand.phone}</p>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  className,
  children,
}: {
  id: string
  label: string
  className?: string
  children: ReactNode
}) {
  return (
    <div className={cn('grid gap-2', className)}>
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  )
}
