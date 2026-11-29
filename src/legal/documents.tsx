import type { ReactNode } from 'react'

import { company, missingCompanyFields } from '@/config/company'
import { CONSENT_MAX_AGE_DAYS, categories } from '@/consent/registry'

/*
  Rechtstexte auf Deutsch (Österreich). Firmendaten kommen ausschließlich aus src/config/company.ts.
  Fehlende Angaben werden als [PLATZHALTER] markiert und oben steht ein Entwurfshinweis.
  Stand der Texte und Rechtsgrundlagen vor Veröffentlichung von einer österreichischen
  Rechtsberatung prüfen lassen.
*/

export type LegalDoc = 'impressum' | 'datenschutz' | 'cookies' | 'agb'

export const legalTitles: Record<LegalDoc, string> = {
  impressum: 'Impressum',
  datenschutz: 'Datenschutzerklärung',
  cookies: 'Cookie-Richtlinie',
  agb: 'Allgemeine Geschäftsbedingungen',
}

const STAND = 'November 2026'

/** Wert oder deutlich markierter Platzhalter */
function V({ value, ph }: { value: ReactNode | null | undefined; ph: string }) {
  if (value) return <>{value}</>
  return (
    <mark className="rounded-sm bg-[#fff1c2] px-1 font-medium text-[#6b4e00]" title="Angabe fehlt">
      {ph}
    </mark>
  )
}

function Address() {
  const line = company.street && company.postalCode && company.city ? `${company.street}, ${company.postalCode} ${company.city}` : null
  return (
    <>
      <V value={line} ph="[GESCHÄFTSADRESSE]" />, {company.country}
    </>
  )
}

function Phone() {
  return company.contactIsPlaceholder ? <V value={null} ph="[TELEFON]" /> : <a href={company.phoneHref}>{company.phone}</a>
}
function Email() {
  return company.contactIsPlaceholder ? <V value={null} ph="[E-MAIL]" /> : <a href={`mailto:${company.email}`}>{company.email}</a>
}

function DraftNotice() {
  const missing = missingCompanyFields()
  if (missing.length === 0) return null
  return (
    <div role="note" className="rounded-lg border border-[#e8c96a] bg-[#fff8e1] p-4 text-[0.875rem] text-[#4d3b00]">
      <p className="font-semibold">Entwurf – nicht zur Veröffentlichung bestimmt</p>
      <p className="mt-1">Folgende Pflichtangaben wurden vom Unternehmen noch nicht bereitgestellt:</p>
      <ul className="mt-2 list-disc pl-5">
        {missing.map((f) => (
          <li key={f.key}>
            {f.label} <span className="opacity-70">{f.placeholder}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function Controller() {
  return (
    <dl>
      <dt>Unternehmen</dt>
      <dd>
        <V value={company.name} ph="[FIRMENNAME]" /> (<V value={company.legalForm} ph="[RECHTSFORM]" />)
      </dd>
      <dt>Anschrift</dt>
      <dd>
        <Address />
      </dd>
      <dt>Telefon</dt>
      <dd>
        <Phone />
      </dd>
      <dt>E-Mail</dt>
      <dd>
        <Email />
      </dd>
    </dl>
  )
}

/* ---------------------------------------------------------------- Impressum */

function Impressum() {
  const reps = company.representatives?.join(', ')
  return (
    <div className="legal-prose">
      <DraftNotice />
      <p className="muted">
        Informationen gemäß § 5 E-Commerce-Gesetz (ECG), § 14 Unternehmensgesetzbuch (UGB) und § 63 Gewerbeordnung
        (GewO) sowie Offenlegung gemäß § 25 Mediengesetz (MedienG).
      </p>

      <h3>Medieninhaber und Diensteanbieter</h3>
      <dl>
        <dt>Firmenwortlaut</dt>
        <dd>
          <V value={company.name} ph="[FIRMENNAME]" />
        </dd>
        <dt>Rechtsform</dt>
        <dd>
          <V value={company.legalForm} ph="[RECHTSFORM]" />
        </dd>
        <dt>Sitz und Anschrift</dt>
        <dd>
          <Address />
        </dd>
        <dt>Telefon</dt>
        <dd>
          <Phone />
        </dd>
        <dt>E-Mail</dt>
        <dd>
          <Email />
        </dd>
      </dl>

      <h3>Firmenbuch und Steuer</h3>
      <p className="muted">Nur anzuführen, soweit das Unternehmen im Firmenbuch eingetragen ist bzw. eine UID-Nummer besitzt.</p>
      <dl>
        <dt>Firmenbuchnummer</dt>
        <dd>
          <V value={company.registerNumber} ph="[FIRMENBUCHNUMMER]" />
        </dd>
        <dt>Firmenbuchgericht</dt>
        <dd>
          <V value={company.registerCourt} ph="[FIRMENBUCHGERICHT]" />
        </dd>
        <dt>UID-Nummer</dt>
        <dd>
          <V value={company.vatId} ph="[UID-NUMMER]" />
        </dd>
        <dt>Vertretungsbefugt</dt>
        <dd>
          <V value={reps} ph="[GESCHÄFTSFÜHRUNG]" />
        </dd>
      </dl>

      <h3>Gewerberechtliche Angaben</h3>
      <dl>
        <dt>Gewerbeberechtigung</dt>
        <dd>
          <V value={company.tradeLicence} ph="[GEWERBEBERECHTIGUNG]" />
        </dd>
        <dt>Gewerbebehörde</dt>
        <dd>
          <V value={company.tradeAuthority} ph="[GEWERBEBEHÖRDE]" />
        </dd>
        <dt>Kammerzugehörigkeit</dt>
        <dd>
          <V value={company.chamber} ph="[WKO-MITGLIEDSCHAFT]" />
        </dd>
        <dt>Berufsrecht</dt>
        <dd>
          Gewerbeordnung 1994 (GewO), abrufbar im Rechtsinformationssystem des Bundes unter{' '}
          <a href="https://www.ris.bka.gv.at" target="_blank" rel="noopener noreferrer">
            www.ris.bka.gv.at
          </a>
        </dd>
      </dl>

      <h3>Offenlegung gemäß § 25 MedienG</h3>
      <dl>
        <dt>Medieninhaber</dt>
        <dd>
          <V value={company.name} ph="[FIRMENNAME]" />, <Address />
        </dd>
        <dt>Unternehmensgegenstand</dt>
        <dd>
          <V value={company.businessPurpose} ph="[UNTERNEHMENSGEGENSTAND]" />
        </dd>
        <dt>Grundlegende Richtung</dt>
        <dd>Information über das Unternehmen, seine Leistungen und Produkte.</dd>
      </dl>
    </div>
  )
}

/* ------------------------------------------------------- Datenschutzerklärung */

function Datenschutz() {
  return (
    <div className="legal-prose">
      <DraftNotice />
      <p className="muted">Stand: {STAND}</p>
      <p>
        Mit dieser Erklärung informieren wir Sie gemäß Art. 13 der Datenschutz-Grundverordnung (DSGVO) darüber, welche
        personenbezogenen Daten beim Besuch dieser Website und bei einer Kontaktaufnahme verarbeitet werden, zu welchem
        Zweck, auf welcher Rechtsgrundlage und welche Rechte Ihnen zustehen.
      </p>

      <h3>1. Verantwortlicher</h3>
      <Controller />

      <h3>2. Überblick</h3>
      <p>Diese Website ist bewusst sparsam aufgebaut:</p>
      <ul>
        <li>Sie setzt keine Cookies.</li>
        <li>Sie verwendet keine Analyse-, Tracking-, Werbe- oder Social-Media-Dienste.</li>
        <li>
          Sie bindet keine Inhalte von Drittanbietern ein (z. B. keine Karten, Videos oder externen Schriftarten). Die
          Schriftarten werden vom eigenen Server ausgeliefert.
        </li>
        <li>
          Das Anfrageformular übermittelt keine Daten an unseren Server, sondern öffnet Ihr eigenes E-Mail-Programm
          (siehe Punkt 4).
        </li>
      </ul>

      <h3>3. Bereitstellung der Website und Server-Logfiles</h3>
      <p>
        Die Website wird bei <V value={company.hostingProvider} ph="[HOSTING-ANBIETER, SITZ, SERVERSTANDORT]" /> betrieben.
        Beim Aufruf übermittelt Ihr Browser technisch bedingt Daten an den Server, die vorübergehend in Protokolldateien
        (Logfiles) gespeichert werden können:
      </p>
      <ul>
        <li>IP-Adresse des anfragenden Geräts</li>
        <li>Datum und Uhrzeit des Zugriffs</li>
        <li>aufgerufene Adresse (URL) und übertragene Datenmenge</li>
        <li>Statuscode der Antwort</li>
        <li>Adresse der zuvor besuchten Seite (Referrer), sofern übermittelt</li>
        <li>Browsertyp, -version und Betriebssystem (User-Agent)</li>
      </ul>
      <p>
        <strong>Zweck:</strong> Auslieferung der Website, Gewährleistung von Stabilität und Sicherheit, Erkennung und Abwehr
        von Angriffen und Missbrauch.
        <br />
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse am sicheren und
        funktionsfähigen Betrieb der Website).
        <br />
        <strong>Empfänger:</strong> der Hosting-Anbieter als Auftragsverarbeiter gemäß Art. 28 DSGVO.
        <br />
        <strong>Speicherdauer:</strong> <V value={null} ph="[SPEICHERDAUER DER SERVER-LOGS LAUT HOSTING-ANBIETER]" />; danach
        werden die Logfiles gelöscht, sofern sie nicht zur Aufklärung eines konkreten Sicherheitsvorfalls benötigt werden.
      </p>

      <h3>4. Kontaktaufnahme: Anfrageformular, E-Mail und Telefon</h3>
      <p>
        Wenn Sie das Anfrageformular absenden, öffnet sich Ihr eigenes E-Mail-Programm mit einer vorausgefüllten Nachricht.
        Erst wenn Sie diese E-Mail selbst versenden, erhalten wir die darin enthaltenen Angaben: Name, E-Mail-Adresse und –
        sofern angegeben – Telefonnummer, Lage des Grundstücks, Art des Vorhabens, ungefähre Fläche und Ihre Nachricht. Die
        Übertragung erfolgt dabei über Ihren eigenen E-Mail-Anbieter. Dasselbe gilt, wenn Sie uns direkt per E-Mail oder
        telefonisch kontaktieren.
      </p>
      <p>
        <strong>Zweck:</strong> Bearbeitung Ihrer Anfrage, Erstellung eines Angebots und Kommunikation mit Ihnen.
        <br />
        <strong>Rechtsgrundlage:</strong> Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf den Abschluss eines Vertrags
        gerichtet ist (vorvertragliche Maßnahmen); im Übrigen Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der
        Beantwortung von Anfragen).
        <br />
        <strong>Empfänger:</strong> unser E-Mail-Anbieter <V value={company.emailProvider} ph="[E-MAIL-ANBIETER]" /> als
        Auftragsverarbeiter. Eine Weitergabe an sonstige Dritte erfolgt nur, wenn dies für die Durchführung Ihres Vorhabens
        erforderlich ist und Sie darüber informiert wurden, oder wenn wir gesetzlich dazu verpflichtet sind.
        <br />
        <strong>Speicherdauer:</strong> Anfragen, aus denen kein Vertrag entsteht, löschen wir, sobald sie abschließend
        bearbeitet sind, spätestens nach <V value={null} ph="[FRIST – VOM UNTERNEHMEN FESTZULEGEN]" />. Kommt ein Vertrag
        zustande, bewahren wir die zugehörige Korrespondenz so lange auf, wie es gesetzliche Aufbewahrungspflichten
        verlangen (insbesondere unternehmens- und steuerrechtliche Pflichten nach § 212 UGB und § 132 BAO).
      </p>
      <p>
        Die Angabe Ihrer Daten ist freiwillig. Ohne Kontaktdaten können wir Ihre Anfrage jedoch nicht beantworten.
      </p>

      <h3>5. Speicherung im Browser</h3>
      <p>
        Diese Website speichert nur die in der <strong>Cookie-Richtlinie</strong> aufgeführten Einträge im lokalen Speicher
        (localStorage) Ihres Browsers: Ihre Datenschutz-Auswahl (notwendig) und – nur mit Ihrer Einwilligung – Ihre
        Sprachwahl. Diese Einträge bleiben auf Ihrem Gerät und werden nicht an uns übermittelt.
      </p>
      <p>
        <strong>Rechtsgrundlage:</strong> für die Speicherung Ihrer Auswahl § 165 Abs. 3 TKG 2021 (unbedingt erforderlich)
        sowie Art. 6 Abs. 1 lit. c DSGVO in Verbindung mit Art. 7 Abs. 1 DSGVO (Nachweis der Einwilligung); für die
        Sprachwahl Ihre Einwilligung gemäß § 165 Abs. 3 TKG 2021 und Art. 6 Abs. 1 lit. a DSGVO, die Sie jederzeit über
        „Cookie-Einstellungen“ im Fußbereich der Website widerrufen können.
      </p>

      <h3>6. Übermittlung in Drittländer</h3>
      <p>
        Wir selbst übermitteln keine personenbezogenen Daten in Länder außerhalb des Europäischen Wirtschaftsraums (EWR).
        Ob unsere Auftragsverarbeiter (Hosting, E-Mail) Daten außerhalb des EWR verarbeiten und auf welcher Grundlage (z. B.
        Angemessenheitsbeschluss oder Standardvertragsklauseln gemäß Art. 46 DSGVO), ist:{' '}
        <V value={null} ph="[ANGABE DES UNTERNEHMENS JE DIENSTLEISTER]" />.
      </p>

      <h3>7. Keine automatisierte Entscheidungsfindung</h3>
      <p>Es findet keine automatisierte Entscheidungsfindung einschließlich Profiling im Sinne von Art. 22 DSGVO statt.</p>

      <h3>8. Ihre Rechte</h3>
      <p>Ihnen stehen gegenüber dem Verantwortlichen folgende Rechte zu:</p>
      <ul>
        <li>Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO)</li>
        <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Widerspruch gegen Verarbeitungen auf Grundlage berechtigter Interessen (Art. 21 DSGVO)</li>
        <li>
          Widerruf einer erteilten Einwilligung mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO); die Rechtmäßigkeit der
          bis zum Widerruf erfolgten Verarbeitung bleibt unberührt
        </li>
      </ul>
      <p>Zur Ausübung Ihrer Rechte genügt eine Nachricht an die unter Punkt 1 genannten Kontaktdaten.</p>

      <h3>9. Beschwerderecht</h3>
      <p>
        Wenn Sie der Ansicht sind, dass die Verarbeitung Ihrer Daten gegen das Datenschutzrecht verstößt, können Sie sich
        bei der Aufsichtsbehörde beschweren (Art. 77 DSGVO). In Österreich ist dies die:
      </p>
      <p>
        Österreichische Datenschutzbehörde
        <br />
        Barichgasse 40–42, 1030 Wien
        <br />
        Telefon: +43 1 52 152-0
        <br />
        E-Mail: <a href="mailto:dsb@dsb.gv.at">dsb@dsb.gv.at</a>
        <br />
        Website:{' '}
        <a href="https://www.dsb.gv.at" target="_blank" rel="noopener noreferrer">
          www.dsb.gv.at
        </a>
      </p>

      <h3>10. Änderungen</h3>
      <p>
        Wir passen diese Erklärung an, wenn sich die Website oder die eingesetzten Dienste ändern. Es gilt die jeweils hier
        veröffentlichte Fassung.
      </p>
    </div>
  )
}

/* --------------------------------------------------------- Cookie-Richtlinie */

function CookiePolicy({ onOpenSettings }: { onOpenSettings: () => void }) {
  return (
    <div className="legal-prose">
      <p className="muted">Stand: {STAND}</p>

      <h3>Was diese Richtlinie regelt</h3>
      <p>
        Nach § 165 Abs. 3 Telekommunikationsgesetz 2021 (TKG 2021) dürfen Informationen auf Ihrem Endgerät nur mit Ihrer
        Einwilligung gespeichert oder ausgelesen werden, es sei denn, dies ist technisch erforderlich oder unbedingt
        notwendig, um einen von Ihnen ausdrücklich gewünschten Dienst bereitzustellen. Das gilt nicht nur für Cookies,
        sondern auch für vergleichbare Technologien wie den lokalen Speicher (localStorage) Ihres Browsers.
      </p>

      <h3>Kurz gesagt</h3>
      <ul>
        <li>Diese Website setzt keine Cookies – weder eigene noch von Drittanbietern.</li>
        <li>Es werden keine Analyse- oder Marketing-Dienste eingesetzt.</li>
        <li>Gespeichert werden ausschließlich die unten aufgeführten Einträge im lokalen Speicher Ihres Browsers.</li>
        <li>Optionale Einträge werden erst nach Ihrer Einwilligung gespeichert. Weitersurfen oder Scrollen gilt nicht als Einwilligung.</li>
      </ul>

      <h3>Kategorien und eingesetzte Speichereinträge</h3>
      {categories.map((c) => (
        <section key={c.id} aria-labelledby={`cat-${c.id}`}>
          <h4 id={`cat-${c.id}`}>
            {c.title}
            {c.id === 'necessary' ? ' (immer aktiv)' : ' (nur mit Einwilligung)'}
          </h4>
          <p className="muted">{c.description}</p>
          {c.items.length === 0 ? (
            <p>Derzeit nicht im Einsatz.</p>
          ) : (
            c.items.map((item) => (
              <dl key={item.name} className="mt-2 rounded-lg border border-border p-3">
                <dt>Name</dt>
                <dd>
                  <code>{item.name}</code>
                </dd>
                <dt>Art</dt>
                <dd>{item.type}</dd>
                <dt>Anbieter</dt>
                <dd>{item.provider}</dd>
                <dt>Zweck</dt>
                <dd>{item.purpose}</dd>
                <dt>Speicherdauer</dt>
                <dd>{item.duration}</dd>
              </dl>
            ))
          )}
        </section>
      ))}

      <h3>Drittanbieter</h3>
      <p>Es werden keine Cookies oder Speichereinträge von Drittanbietern gesetzt.</p>

      <h3>Einwilligung ändern oder widerrufen</h3>
      <p>
        Sie können Ihre Auswahl jederzeit über den Link „Cookie-Einstellungen“ im Fußbereich der Website ändern oder Ihre
        Einwilligung widerrufen.{' '}
        <button type="button" onClick={onOpenSettings} className="font-medium underline underline-offset-[3px]">
          Cookie-Einstellungen jetzt öffnen
        </button>
        . Ein Widerruf wirkt für die Zukunft; die zugehörigen Einträge entfernen wir dabei sofort. Ihre Entscheidung wird
        mit Datum und Uhrzeit gespeichert; nach {CONSENT_MAX_AGE_DAYS} Tagen fragen wir Sie erneut. Zusätzlich können Sie
        gespeicherte Daten jederzeit über die Einstellungen Ihres Browsers löschen.
      </p>

      <h3>Änderungen</h3>
      <p>
        Sollten künftig weitere Dienste eingesetzt werden, wird diese Richtlinie vorher aktualisiert und Ihre Einwilligung
        erneut eingeholt.
      </p>
    </div>
  )
}

/* ----------------------------------------------------------------------- AGB */

function Agb() {
  return (
    <div className="legal-prose">
      <div role="note" className="rounded-lg border border-[#e8c96a] bg-[#fff8e1] p-4 text-[#4d3b00]">
        <p className="font-semibold">Platzhalter – keine gültigen AGB</p>
        <p className="mt-1">
          Hier sind ausschließlich die vom Unternehmen freigegebenen Allgemeinen Geschäftsbedingungen einzufügen.
          Website-Nutzungsbedingungen ersetzen keine Bau- oder Werkverträge.
        </p>
      </div>
    </div>
  )
}

export function LegalDocumentBody({ doc, onOpenSettings }: { doc: LegalDoc; onOpenSettings: () => void }) {
  switch (doc) {
    case 'impressum':
      return <Impressum />
    case 'datenschutz':
      return <Datenschutz />
    case 'cookies':
      return <CookiePolicy onOpenSettings={onOpenSettings} />
    case 'agb':
      return <Agb />
  }
}
