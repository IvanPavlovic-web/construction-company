import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'

import {
  CONSENT_KEY,
  CONSENT_MAX_AGE_DAYS,
  CONSENT_VERSION,
  LANG_KEY,
  activeOptionalCategories,
  optionalScripts,
  type OptionalCategory,
} from './registry'

export type ConsentChoices = Record<OptionalCategory, boolean>
export type ConsentRecord = ConsentChoices & { version: number; timestamp: string }

const none: ConsentChoices = { functional: false, analytics: false, marketing: false }

/** Liest eine gültige Einwilligung. Abgelaufene, veraltete oder kaputte Einträge zählen als "keine Entscheidung". */
export function readConsent(): ConsentRecord | null {
  try {
    const raw = localStorage.getItem(CONSENT_KEY)
    if (!raw) return null
    const data = JSON.parse(raw) as Partial<ConsentRecord>
    if (data.version !== CONSENT_VERSION || typeof data.timestamp !== 'string') return null
    const age = Date.now() - Date.parse(data.timestamp)
    if (!(age >= 0) || age > CONSENT_MAX_AGE_DAYS * 86_400_000) return null
    return {
      version: CONSENT_VERSION,
      timestamp: data.timestamp,
      // Nur Kategorien, die tatsächlich eingesetzt werden, können erteilt sein
      functional: data.functional === true && activeOptionalCategories.includes('functional'),
      analytics: data.analytics === true && activeOptionalCategories.includes('analytics'),
      marketing: data.marketing === true && activeOptionalCategories.includes('marketing'),
    }
  } catch {
    return null
  }
}

function writeConsent(choices: ConsentChoices): ConsentRecord {
  const record: ConsentRecord = { ...choices, version: CONSENT_VERSION, timestamp: new Date().toISOString() }
  try {
    localStorage.setItem(CONSENT_KEY, JSON.stringify(record))
    // Widerruf wirkt sofort: Daten der abgewählten Kategorie entfernen
    if (!choices.functional) localStorage.removeItem(LANG_KEY)
  } catch {
    // Speicher nicht verfügbar: Entscheidung gilt nur für diese Sitzung
  }
  return record
}

type Ctx = {
  consent: ConsentRecord | null
  /** true, wenn die Kategorie erlaubt ist ('necessary' immer). */
  allowed: (category: OptionalCategory | 'necessary') => boolean
  acceptAll: () => void
  rejectOptional: () => void
  save: (choices: ConsentChoices) => void
  settingsOpen: boolean
  openSettings: () => void
  closeSettings: () => void
}

const ConsentContext = createContext<Ctx | null>(null)

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentRecord | null>(readConsent)
  const [settingsOpen, setSettingsOpen] = useState(false)
  const loaded = useRef(new Set<string>())

  // Optionale Skripte erst nach Einwilligung laden (derzeit sind keine registriert)
  useEffect(() => {
    if (!consent) return
    for (const script of optionalScripts) {
      if (consent[script.category] && !loaded.current.has(script.id)) {
        loaded.current.add(script.id)
        script.load()
      }
    }
  }, [consent])

  const apply = useCallback((choices: ConsentChoices) => {
    // Bereits geladene Skripte lassen sich nicht entladen: bei Widerruf Seite neu laden
    const revokesLoaded = optionalScripts.some((s) => loaded.current.has(s.id) && !choices[s.category])
    setConsent(writeConsent(choices))
    setSettingsOpen(false)
    if (revokesLoaded) window.location.reload()
  }, [])

  const value = useMemo<Ctx>(
    () => ({
      consent,
      allowed: (category) => category === 'necessary' || consent?.[category] === true,
      acceptAll: () =>
        apply({
          functional: activeOptionalCategories.includes('functional'),
          analytics: activeOptionalCategories.includes('analytics'),
          marketing: activeOptionalCategories.includes('marketing'),
        }),
      rejectOptional: () => apply(none),
      save: (choices) => apply(choices),
      settingsOpen,
      openSettings: () => setSettingsOpen(true),
      closeSettings: () => setSettingsOpen(false),
    }),
    [consent, settingsOpen, apply],
  )

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>
}

export function useConsent() {
  const ctx = useContext(ConsentContext)
  if (!ctx) throw new Error('useConsent muss innerhalb von <ConsentProvider> verwendet werden')
  return ctx
}
