/*
  EINZIGE QUELLE für alles, was diese Website im Browser speichert oder an Diensten nachlädt.
  Banner, Einstellungen und Cookie-Richtlinie lesen nur von hier.

  Geprüft (Projektstand): keine Cookies, keine Analyse-, Marketing- oder Drittanbieter-Skripte,
  keine eingebetteten Karten/Videos, Schriftarten lokal (@fontsource). Gespeichert wird nur
  im localStorage, siehe unten.

  Wird künftig ein Dienst ergänzt (z. B. Analyse), hier eintragen UND in `optionalScripts`
  die Ladefunktion hinterlegen, dann CONSENT_VERSION erhöhen, damit alle neu gefragt werden.
*/

export type OptionalCategory = 'functional' | 'analytics' | 'marketing'
export type CategoryId = 'necessary' | OptionalCategory

export type StorageItem = {
  name: string
  type: 'localStorage' | 'Cookie' | 'sessionStorage'
  provider: string
  purpose: string
  duration: string
}

export type Category = {
  id: CategoryId
  title: string
  description: string
  items: StorageItem[]
}

export const CONSENT_KEY = 'okvir-consent'
export const LANG_KEY = 'lang'
/** Erhöhen, sobald sich Kategorien oder Dienste ändern: bestehende Einwilligungen verfallen dann. */
export const CONSENT_VERSION = 1
/** Nach dieser Zeit wird die Einwilligung erneut eingeholt. */
export const CONSENT_MAX_AGE_DAYS = 365

export const categories: Category[] = [
  {
    id: 'necessary',
    title: 'Notwendig',
    description:
      'Erforderlich, damit die Website funktioniert und Ihre Datenschutz-Auswahl beachtet werden kann. Diese Einträge können nicht deaktiviert werden.',
    items: [
      {
        name: CONSENT_KEY,
        type: 'localStorage',
        provider: 'Diese Website (Erstanbieter)',
        purpose: 'Speichert Ihre Auswahl in diesem Dialog, die Version der Einstellungen und den Zeitpunkt Ihrer Entscheidung.',
        duration: `Bis Sie ihn löschen; nach ${CONSENT_MAX_AGE_DAYS} Tagen (12 Monaten) fragen wir erneut.`,
      },
    ],
  },
  {
    id: 'functional',
    title: 'Funktional',
    description: 'Merkt sich Einstellungen, die Sie selbst vornehmen, damit Sie diese beim nächsten Besuch nicht wiederholen müssen.',
    items: [
      {
        name: LANG_KEY,
        type: 'localStorage',
        provider: 'Diese Website (Erstanbieter)',
        purpose: 'Speichert die von Ihnen gewählte Sprache der Website. Ohne Einwilligung gilt Ihre Wahl nur bis zum Schließen der Seite.',
        duration: 'Bis Sie ihn löschen oder die Einwilligung widerrufen (dann entfernen wir ihn sofort).',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Analyse',
    description: 'Würde helfen zu verstehen, wie die Website genutzt wird. Derzeit setzen wir keine Analyse-Dienste ein.',
    items: [],
  },
  {
    id: 'marketing',
    title: 'Marketing',
    description: 'Würde für Werbung oder Wiedererkennung über Websites hinweg eingesetzt. Derzeit setzen wir keine Marketing-Dienste ein.',
    items: [],
  },
]

/** Kategorien, in denen tatsächlich etwas eingesetzt wird. Nur diese können gewählt werden. */
export const activeOptionalCategories = categories
  .filter((c) => c.id !== 'necessary' && c.items.length > 0)
  .map((c) => c.id as OptionalCategory)

/*
  Externe Skripte, die erst NACH Einwilligung geladen werden dürfen.
  Derzeit keine vorhanden. Beispiel für später:
  { id: 'matomo', category: 'analytics', load: () => { const s = document.createElement('script'); s.src = '…'; document.head.append(s) } }
*/
export type OptionalScript = { id: string; category: OptionalCategory; load: () => void }
export const optionalScripts: OptionalScript[] = []
