import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { Modal } from '@/components/ui/modal'
import { useConsent, type ConsentChoices } from '@/consent/consent'
import { categories, type OptionalCategory } from '@/consent/registry'
import { useLegal } from './legal'

/*
  Einwilligungsbanner beim ersten Besuch und Einstellungsdialog (auch über den Fußbereich erreichbar).
  Die drei Optionen sind gleichwertig gestaltet; optionale Kategorien sind nie vorausgewählt.
*/

const choiceButton = 'h-11 flex-1 basis-40 px-4 max-sm:h-10'

export function CookieBanner() {
  const { consent, settingsOpen, acceptAll, rejectOptional, openSettings } = useConsent()
  const { openDoc } = useLegal()
  if (consent || settingsOpen) return null

  return (
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="consent-title"
      aria-describedby="consent-text"
      lang="de-AT"
      className="consent-banner fixed inset-x-3 bottom-3 z-[70] rounded-xl bg-ink p-4 text-white shadow-[0_16px_48px_-12px_rgba(0,0,0,0.55)] sm:inset-x-auto sm:left-6 sm:bottom-6 sm:max-w-[34rem] sm:p-5"
    >
      {/* Na telefonu isti tekst i ista tri ravnopravna dugmeta, samo zbijeniji raspored */}
      <h2 id="consent-title" className="title max-sm:text-[1.0625rem]">
        Ihre Privatsphäre
      </h2>
      <p
        id="consent-text"
        className="mt-2 text-[0.875rem] leading-relaxed text-white/75 max-sm:mt-1.5 max-sm:text-[0.8125rem] max-sm:leading-snug"
      >
        Wir speichern nur, was für den Betrieb der Website nötig ist. Mit Ihrer Einwilligung merken wir uns zusätzlich
        Ihre Sprachwahl. Analyse- oder Marketing-Dienste setzen wir nicht ein. Ihre Auswahl können Sie jederzeit unter
        „Cookie-Einstellungen“ im Fußbereich ändern. Mehr dazu in der{' '}
        <button type="button" onClick={() => openDoc('datenschutz')} className="text-white underline underline-offset-[3px]">
          Datenschutzerklärung
        </button>{' '}
        und der{' '}
        <span className="whitespace-nowrap">
          <button type="button" onClick={() => openDoc('cookies')} className="text-white underline underline-offset-[3px]">
            Cookie-Richtlinie
          </button>
          .
        </span>
      </p>
      <div className="mt-4 flex flex-wrap gap-2 max-sm:mt-3 max-sm:gap-1.5">
        <Button variant="soft" className={choiceButton} onClick={acceptAll}>
          Alle akzeptieren
        </Button>
        <Button variant="soft" className={choiceButton} onClick={rejectOptional}>
          Nur notwendige Cookies
        </Button>
        <Button variant="soft" className={choiceButton} onClick={openSettings}>
          Einstellungen
        </Button>
      </div>
    </section>
  )
}

export function CookieSettings() {
  const { settingsOpen, closeSettings } = useConsent()
  return (
    <Modal open={settingsOpen} onClose={closeSettings} title="Cookie-Einstellungen" eyebrow="Datenschutz" lang="de-AT">
      <SettingsForm />
    </Modal>
  )
}

function SettingsForm() {
  const { consent, save, acceptAll, rejectOptional } = useConsent()
  const { openDoc } = useLegal()
  // Ohne bisherige Entscheidung: alles Optionale aus
  const [choices, setChoices] = useState<ConsentChoices>({
    functional: consent?.functional ?? false,
    analytics: consent?.analytics ?? false,
    marketing: consent?.marketing ?? false,
  })

  return (
    <div className="text-[0.9375rem]">
      <p className="text-muted-foreground">
        Wählen Sie, welche optionalen Speichereinträge wir verwenden dürfen. Notwendige Einträge sind immer aktiv.
        Details finden Sie in der{' '}
        <button type="button" onClick={() => openDoc('cookies')} className="text-foreground underline underline-offset-[3px]">
          Cookie-Richtlinie
        </button>
        .
      </p>

      <ul className="mt-5 divide-y divide-border border-y border-border">
        {categories.map((c) => {
          const necessary = c.id === 'necessary'
          const unused = !necessary && c.items.length === 0
          const id = `consent-${c.id}`
          const checked = necessary || (!unused && choices[c.id as OptionalCategory])
          return (
            <li key={c.id} className="flex items-start justify-between gap-4 py-4">
              <div className="min-w-0">
                <label htmlFor={id} className="font-display font-semibold tracking-[-0.01em]">
                  {c.title}
                </label>
                <p id={`${id}-desc`} className="mt-1 text-sm text-muted-foreground">
                  {c.description}
                  {necessary && ' Immer aktiv.'}
                  {unused && ' Daher nicht auswählbar.'}
                </p>
              </div>
              <Switch
                id={id}
                describedBy={`${id}-desc`}
                checked={checked}
                disabled={necessary || unused}
                onChange={(v) => setChoices((prev) => ({ ...prev, [c.id]: v }))}
              />
            </li>
          )
        })}
      </ul>

      {consent && (
        <p className="mt-4 text-sm text-muted-foreground">
          Ihre aktuelle Auswahl wurde am{' '}
          {new Date(consent.timestamp).toLocaleString('de-AT', { dateStyle: 'long', timeStyle: 'short' })} gespeichert.
        </p>
      )}

      <div className="mt-6 flex flex-wrap gap-2">
        <Button variant="default" className={choiceButton} onClick={() => save(choices)}>
          Auswahl speichern
        </Button>
        <Button variant="soft" className={choiceButton} onClick={rejectOptional}>
          {consent ? 'Nur notwendige (Einwilligung widerrufen)' : 'Nur notwendige Cookies'}
        </Button>
        <Button variant="soft" className={choiceButton} onClick={acceptAll}>
          Alle akzeptieren
        </Button>
      </div>
    </div>
  )
}

function Switch({
  id,
  checked,
  disabled,
  describedBy,
  onChange,
}: {
  id: string
  checked: boolean
  disabled?: boolean
  describedBy?: string
  onChange: (value: boolean) => void
}) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-describedby={describedBy}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className="relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-input transition-colors duration-150 aria-checked:bg-primary disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span className="sr-only">{checked ? 'Aktiviert' : 'Deaktiviert'}</span>
      <span
        aria-hidden="true"
        className={`inline-block size-5 rounded-full bg-white shadow transition-transform duration-150 ${checked ? 'translate-x-[22px]' : 'translate-x-0.5'}`}
      />
    </button>
  )
}
