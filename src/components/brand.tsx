import type { ReactNode } from 'react'

import { useContent } from '@/content'
import { cn } from '@/lib/utils'

export const shell = 'mx-auto w-full max-w-[1280px] px-3 sm:px-6 lg:px-8'

export function Wordmark({ className }: { className?: string }) {
  const { brand } = useContent()
  return (
    <span className={cn('font-display text-[0.9375rem] font-bold tracking-[-0.01em] uppercase', className)}>
      {/* Na telefonu samo naziv: opis bi se odsjekao ("OKVIR PREFAB HOM…") */}
      {brand.name} <span className="text-ink-muted max-sm:hidden">{brand.descriptor}</span>
    </span>
  )
}

export function Monogram({ className }: { className?: string }) {
  const { brand } = useContent()
  return (
    <span
      className={cn(
        'inline-flex size-11 items-center justify-center rounded-lg bg-ink font-display text-base font-bold text-white',
        className,
      )}
    >
      {brand.initial}
    </span>
  )
}

export function SectionTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h2 className={cn('heading text-balance', className)}>{children}</h2>
}
