/*
  UNTERNEHMENSANGABEN für Impressum, Datenschutzerklärung und Kontaktbereich.

  Hier steht ausschließlich, was vom Unternehmen bestätigt wurde. Alles, was `null` ist,
  FEHLT und muss vom Unternehmen geliefert werden. Solange etwas fehlt, zeigen Impressum und
  Datenschutzerklärung einen deutlichen Hinweis "Entwurf – nicht veröffentlichen" und die
  fehlende Angabe als [PLATZHALTER]. Nichts davon darf geraten oder erfunden werden.

  Benötigte Angaben (ECG § 5, UGB § 14, MedienG § 25, GewO § 63, DSGVO Art. 13):
  - name                 [FIRMENNAME]           Firmenwortlaut laut Firmenbuch bzw. Name des Einzelunternehmers
  - legalForm            [RECHTSFORM]           z. B. GmbH, e.U., KG (bestimmt, welche Felder Pflicht sind)
  - street/postalCode/city [GESCHÄFTSADRESSE]   Sitz bzw. ladungsfähige Anschrift in Österreich
  - registerNumber       [FIRMENBUCHNUMMER]     nur bei Eintragung im Firmenbuch
  - registerCourt        [FIRMENBUCHGERICHT]    nur bei Eintragung im Firmenbuch
  - vatId                [UID-NUMMER]           nur wenn eine UID vergeben wurde
  - representatives      [GESCHÄFTSFÜHRUNG]     vertretungsbefugte Personen (bei Gesellschaften)
  - phone, email         [TELEFON], [E-MAIL]    echte, erreichbare Kontaktdaten
  - chamber              [WKO-MITGLIEDSCHAFT]   Landeskammer und Fachgruppe/Innung
  - tradeLicence         [GEWERBEBERECHTIGUNG]  z. B. Baumeister, Holzbau-Meister, Trockenbau …
  - tradeAuthority       [GEWERBEBEHÖRDE]       zuständige Bezirkshauptmannschaft/Magistrat
  - businessPurpose      [UNTERNEHMENSGEGENSTAND] für die Offenlegung nach MedienG § 25
  - hostingProvider      [HOSTING-ANBIETER]     Name, Sitz, Serverstandort, Log-Speicherdauer
  - emailProvider        [E-MAIL-ANBIETER]      Anbieter des Firmenpostfachs, Serverstandort
  - agbAvailable         AGB werden nur angezeigt, wenn das Unternehmen eigene, freigegebene AGB liefert
*/

export type CompanyField = {
  key: string
  label: string
  placeholder: string
}

export const company = {
  /** Markenname auf der Website. Laut Projektvorgabe vorläufig, nicht der Firmenwortlaut. */
  brandName: 'Okvir',

  name: null as string | null,
  legalForm: null as string | null,
  street: null as string | null,
  postalCode: null as string | null,
  city: null as string | null,
  /** Bestätigt: Sitz und einziger Markt ist Österreich. */
  country: 'Österreich',

  registerNumber: null as string | null,
  registerCourt: null as string | null,
  vatId: null as string | null,
  representatives: null as string[] | null,

  /** Vorläufige Kontaktdaten aus dem Design-Entwurf. KEINE echten Daten, nur Anzeige-Platzhalter. */
  phone: '+43 000 000 000',
  phoneHref: 'tel:+43000000000',
  email: 'info@vasadomena.com',
  contactIsPlaceholder: true,

  chamber: null as string | null,
  tradeLicence: null as string | null,
  tradeAuthority: null as string | null,
  businessPurpose: null as string | null,

  hostingProvider: null as string | null,
  emailProvider: null as string | null,

  /** Erst auf `true` setzen, wenn vom Unternehmen freigegebene AGB vorliegen. */
  agbAvailable: false,
}

const required: Array<CompanyField & { value: () => unknown }> = [
  { key: 'name', label: 'Firmenwortlaut', placeholder: '[FIRMENNAME]', value: () => company.name },
  { key: 'legalForm', label: 'Rechtsform', placeholder: '[RECHTSFORM]', value: () => company.legalForm },
  { key: 'address', label: 'Geschäftsadresse', placeholder: '[GESCHÄFTSADRESSE]', value: () => company.street && company.postalCode && company.city },
  { key: 'contact', label: 'Telefon und E-Mail (derzeit Platzhalter)', placeholder: '[TELEFON] / [E-MAIL]', value: () => !company.contactIsPlaceholder },
  { key: 'registerNumber', label: 'Firmenbuchnummer und -gericht (falls eingetragen)', placeholder: '[FIRMENBUCHNUMMER]', value: () => company.registerNumber },
  { key: 'vatId', label: 'UID-Nummer (falls vergeben)', placeholder: '[UID-NUMMER]', value: () => company.vatId },
  { key: 'representatives', label: 'Vertretungsbefugte Personen / Geschäftsführung', placeholder: '[GESCHÄFTSFÜHRUNG]', value: () => company.representatives?.length },
  { key: 'chamber', label: 'Kammerzugehörigkeit (WKO)', placeholder: '[WKO-MITGLIEDSCHAFT]', value: () => company.chamber },
  { key: 'tradeLicence', label: 'Gewerbeberechtigung', placeholder: '[GEWERBEBERECHTIGUNG]', value: () => company.tradeLicence },
  { key: 'tradeAuthority', label: 'Zuständige Gewerbebehörde', placeholder: '[GEWERBEBEHÖRDE]', value: () => company.tradeAuthority },
  { key: 'businessPurpose', label: 'Unternehmensgegenstand', placeholder: '[UNTERNEHMENSGEGENSTAND]', value: () => company.businessPurpose },
  { key: 'hostingProvider', label: 'Hosting-Anbieter', placeholder: '[HOSTING-ANBIETER]', value: () => company.hostingProvider },
  { key: 'emailProvider', label: 'E-Mail-Anbieter', placeholder: '[E-MAIL-ANBIETER]', value: () => company.emailProvider },
]

/** Alle Pflichtangaben, die noch fehlen. Leer = Angaben vollständig (Rechtsprüfung trotzdem nötig). */
export function missingCompanyFields(): CompanyField[] {
  return required.filter((f) => !f.value()).map(({ key, label, placeholder }) => ({ key, label, placeholder }))
}
