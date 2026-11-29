import type { Messages } from './en'

const de: Messages = {
  meta: {
    title: 'Okvir · Fertighäuser aus Leichtstahl und ALC-Paneelen',
    description:
      'Wir planen, fertigen und montieren Häuser in Leichtstahlbauweise. Ein Haus mit 300 m² in 30 Tagen montiert und schlüsselfertig ausgebaut.',
  },
  ui: {
    skip: 'Zum Inhalt springen',
    menu: 'Menü',
    home: 'Zum Seitenanfang',
    mainNav: 'Hauptnavigation',
    footerNav: 'Navigation in der Fußzeile',
    prevModel: 'Vorheriges Modell',
    nextModel: 'Nächstes Modell',
    language: 'Sprache',
  },
  brand: { descriptor: 'Fertighäuser', region: 'Sitz in Österreich, tätig in ganz Österreich' },
  nav: ['Über uns', 'Was wir bauen', 'Modelle', 'So arbeiten wir', 'Materialien', 'Kontakt'],
  hero: { lines: ['Ihr Zuhause.', 'Schneller.', 'Besser.'], cta: 'Mehr erfahren', catalogLabel: 'Neuester Katalog', catalogTitle: 'Modelle 2026' },
  about: {
    text: 'Wir planen, fertigen und montieren Häuser in Leichtstahlbauweise mit ALC-Paneelen. Wir übernehmen alles, von der ersten Skizze und 3D-Visualisierung bis zu Küche, Bädern und Fassade, und übergeben Ihnen ein bezugsfertiges Haus.',
    cta: 'So arbeiten wir',
    imageAlt: 'Moderne Villa mit Pool',
  },
  specs: [
    { unit: 'Magnitude', label: 'Erdbebensicherheit' },
    { unit: 'm/s', label: 'Windbeständigkeit' },
    { unit: 'Stunden', label: 'Feuerwiderstand' },
    { unit: 'Jahre', label: 'Lebensdauer der Konstruktion' },
    { unit: 'Tage', label: 'Montage eines Gebäudes mit 300 m²' },
  ],
  buildings: {
    title: 'Was wir bauen.',
    items: [
      { label: 'Luxus- und Modulvillen', text: 'Sie wählen ein fertiges Modell aus dem Katalog, oder wir entwerfen ein neues, ganz nach Ihren Wünschen.', alt: 'Zweigeschossige moderne Villa' },
      { label: 'Mehrfamilienhäuser', text: 'Wohn- und Apartmentgebäude auf derselben Stahlkonstruktion, mit kürzerer Bauzeit.', alt: 'Wohngebäude mit Balkonen' },
      { label: 'Schlüsselfertiger Innenausbau', text: 'Böden, Küchen nach Maß, Bäder, Fenster und Türen. Wir übergeben das Haus bezugsfertig.', alt: 'Eingerichtetes Wohnzimmer' },
    ],
  },
  why: {
    eyebrow: 'Warum wir?',
    text: 'Wir bauen mit verzinktem Stahl und ALC-Paneelen. Ein solches Haus hält Erdbeben bis Magnitude 8 und Wind bis 60 m/s stand, widersteht Feuer bis zu 4 Stunden und hält bis zu 100 Jahre. Die Montage erfolgt trocken und schnell, auf der Baustelle fällt kaum Abfall an.',
    modelsTitle: 'Fertige Modelle.',
    modelsNote: 'Grundriss und Preis auf Anfrage',
    model: 'Modell',
  },
  process: {
    title: 'So arbeiten wir.',
    steps: [
      { title: 'Konzept', text: 'Wir sprechen über Ihr Grundstück, Ihr Budget und darüber, wie Sie leben. Daraus entsteht der erste Entwurf für Ihr Haus.' },
      { title: 'Planung und 3D-Visualisierung', text: 'Wir zeichnen Grundrisse und Fassaden und erstellen eine 3D-Visualisierung, sodass Sie das Haus sehen, bevor der Bau beginnt.' },
      { title: 'Technische Vorbereitung', text: 'Ingenieure arbeiten die Konstruktion aus, und die Elemente werden im Werk exakt nach Ihrem Entwurf gefertigt.' },
      { title: 'Montage', text: 'Die fertigen Elemente kommen auf die Baustelle und werden in Trockenbauweise zusammengesetzt. Ein Gebäude mit 300 m² montieren wir in 30 Tagen.' },
      { title: 'Innenausbau', text: 'Wir verlegen die Böden und bauen Küche, Bäder und Fassade. Sie bekommen den Schlüssel und ziehen ein.' },
    ],
  },
  materials: {
    title: 'Materialien.',
    intro: 'Neben der Konstruktion liefern und montieren wir alles, was ein Haus braucht, von der Dacheindeckung bis zum Wasserhahn im Bad.',
    groups: [
      { name: 'Dächer', text: 'Komplettlösungen für Steil- und Flachdächer, einschließlich Dacheindeckung.', items: ['Steildächer', 'Flachdächer', 'Dacheindeckungen', 'Dachkonstruktion aus Leichtstahl'] },
      { name: 'Fenster und Türen', text: 'Fenster und Türen, die gut abdichten und die Wärme im Haus halten.', items: ['Fenster und Türen aus PVC', 'Fenster und Türen aus Aluminium', 'Sicherheits-Haustüren', 'Wärmegedämmte Haustüren', 'Insektenschutzgitter'] },
      { name: 'Fassaden und Verkleidungen', text: 'Die Außenverkleidung wählen wir passend zum gewünschten Erscheinungsbild und zum Klima am Standort.', items: ['Faserzementplatten', 'Sandwichpaneele', 'Stahlpaneele', 'PU-Dekorpaneele', 'EPS-Paneele', 'ALC-Paneele für Außenwände', 'ALC-Paneele für Geschossdecken'] },
      { name: 'Wände und Böden', text: 'Innenverkleidungen und Böden, die schnell eingebaut sind und sich leicht pflegen lassen.', items: ['Wandpaneele für innen', 'Deckenpaneele', 'Laminat', 'SPC-Böden', 'Wasserfeste Böden für Bäder'] },
      { name: 'Küchen', text: 'Küchen nach Maß für Ihren Raum, mit einer Arbeitsplatte aus dem Material Ihrer Wahl.', items: ['Küchen nach Maß', 'Arbeitsplatten aus Quarz, Acryl oder Marmor', 'Spülen und Armaturen', 'Küchenschränke'] },
      { name: 'Bäder', text: 'Wir statten das Bad komplett aus, von den Wandfliesen bis zur Armatur am Waschbecken.', items: ['Keramikfliesen', 'Sanitärkeramik', 'Duschkabinen und Badewannen', 'Wasserhähne und Armaturen'] },
    ],
  },
  construction: {
    eyebrow: 'Konstruktion',
    text: 'Wir dämmen die Wände mit Glas- und Mineralwolle, dadurch ist das Haus im Winter wärmer, im Sommer angenehmer und leiser. Verzinkter Stahl rostet nicht, und Termiten können ihm nichts anhaben. Die Elemente kommen fertig aus dem Werk und werden in Trockenbauweise montiert.',
    imageAlt: 'Modernes Haus bei Nacht, von innen beleuchtet',
    cardTitle: 'Modellkatalog herunterladen',
  },
  contact: {
    title: 'Anfrage senden.',
    intro: 'Nennen Sie uns den Standort, die ungefähre Fläche und was Sie brauchen. Wenn Sie bereits eine Skizze oder einen Entwurf haben, erwähnen Sie das in Ihrer Nachricht.',
    regionLabel: 'Standort',
    form: {
      name: 'Vor- und Nachname',
      email: 'E-Mail',
      phone: 'Telefon',
      location: 'Standort des Grundstücks',
      locationPlaceholder: 'Stadt und Land',
      type: 'Was bauen Sie',
      typePlaceholder: 'Bitte wählen',
      area: 'Ungefähre Fläche',
      areaPlaceholder: 'z. B. 180',
      message: 'Nachricht',
      messagePlaceholder: 'Anzahl der Geschosse, Zeitrahmen, besondere Wünsche…',
      submit: 'Anfrage senden',
      note: 'Die Schaltfläche öffnet Ihr E-Mail-Programm mit der bereits ausgefüllten Anfrage.',
      fallback: 'Falls sich Ihr E-Mail-Programm nicht geöffnet hat, schreiben Sie uns an',
      subject: 'Angebotsanfrage',
      modelsGroup: 'Fertige Modelle',
    },
    typeOptions: ['Villa', 'Mehrfamilienhaus', 'Apartmentgebäude', 'Individuelles Projekt'],
    call: {
      title: 'Noch Fragen?',
      text: 'Rufen Sie uns an. In einem kurzen Gespräch klären wir, was auf Ihrem Grundstück möglich ist.',
      cta: 'Jetzt anrufen',
    },
  },
  footer: {
    line: 'Fertighäuser aus Leichtstahl und ALC-Paneelen, schlüsselfertig gebaut.',
    imageAlt: 'Modernes Haus mit Holzfassade in der Dämmerung',
    title: 'Ihr Zuhause wartet.',
    hint: 'Weiter scrollen',
  },
}

export default de
