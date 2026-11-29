import type { Messages } from './en'

const nb: Messages = {
  meta: {
    title: 'Okvir · Ferdighus i lettstål og ALC-paneler',
    description:
      'Vi tegner, produserer og monterer hus med bærekonstruksjon i lettstål. Et hus på 300 m² montert på 30 dager og levert nøkkelferdig.',
  },
  ui: {
    skip: 'Gå til innholdet',
    menu: 'Meny',
    home: 'Til toppen',
    mainNav: 'Hovednavigasjon',
    footerNav: 'Navigasjon i bunnteksten',
    prevModel: 'Forrige modell',
    nextModel: 'Neste modell',
    language: 'Språk',
  },
  brand: { descriptor: 'Ferdighus', region: 'Basert i Østerrike, aktive i hele Østerrike' },
  nav: ['Om oss', 'Hva vi bygger', 'Modeller', 'Slik jobber vi', 'Materialer', 'Kontakt'],
  hero: { lines: ['Ditt hjem.', 'Raskere.', 'Bedre.'], cta: 'Les mer', catalogLabel: 'Nyeste katalog', catalogTitle: 'Modeller 2026' },
  about: {
    text: 'Vi tegner, produserer og monterer hus med bærekonstruksjon i lettstål og ALC-paneler. Vi tar oss av alt, fra den første skissen og 3D-visualiseringen til kjøkken, bad og fasade, og overleverer et hus som er klart til innflytting.',
    cta: 'Slik jobber vi',
    imageAlt: 'Moderne villa med basseng',
  },
  specs: [
    { unit: 'Richter', label: 'Jordskjelvsikkerhet' },
    { unit: 'm/s', label: 'Vindmotstand' },
    { unit: 'timer', label: 'Brannmotstand' },
    { unit: 'år', label: 'Konstruksjonens levetid' },
    { unit: 'dager', label: 'Montering av et bygg på 300 m²' },
  ],
  buildings: {
    title: 'Hva vi bygger.',
    items: [
      { label: 'Luksus- og modulvillaer', text: 'Velg en ferdig modell fra katalogen, eller la oss tegne en ny, helt etter dine ønsker.', alt: 'Moderne villa i to etasjer' },
      { label: 'Flerboligbygg', text: 'Bolig- og leilighetsbygg på samme stålkonstruksjon, med kortere byggetid.', alt: 'Boligbygg med balkonger' },
      { label: 'Nøkkelferdig innredning', text: 'Gulv, skreddersydde kjøkken, bad, vinduer og dører. Vi overleverer huset klart til innflytting.', alt: 'Innredet stue' },
    ],
  },
  why: {
    eyebrow: 'Hvorfor oss?',
    text: 'Vi bygger med galvanisert stål og ALC-paneler. Et slikt hus tåler jordskjelv opptil 8 på Richters skala og vind opptil 60 m/s, motstår brann i opptil 4 timer og varer i opptil 100 år. Monteringen er tørr og rask, og det blir nesten ikke avfall på byggeplassen.',
    modelsTitle: 'Ferdige modeller.',
    modelsNote: 'Plantegning og pris på forespørsel',
    model: 'Modell',
  },
  process: {
    title: 'Slik jobber vi.',
    steps: [
      { title: 'Konsept', text: 'Vi snakker om tomten, budsjettet og hvordan du bor. Ut fra dette lager vi det første forslaget til huset.' },
      { title: 'Prosjekt og 3D-visualisering', text: 'Vi tegner plantegninger og fasader og lager en 3D-visualisering, slik at du ser huset før byggingen starter.' },
      { title: 'Teknisk forberedelse', text: 'Ingeniører prosjekterer konstruksjonen, og elementene produseres på fabrikken nøyaktig etter ditt prosjekt.' },
      { title: 'Montering', text: 'De ferdige elementene leveres på tomten og settes sammen med tørrmontasje. Et bygg på 300 m² monterer vi på 30 dager.' },
      { title: 'Ferdigstillelse', text: 'Vi legger gulv og monterer kjøkken, bad og fasade. Du får nøkkelen og flytter inn.' },
    ],
  },
  materials: {
    title: 'Materialer.',
    intro: 'I tillegg til konstruksjonen leverer og monterer vi alt et hus trenger, fra taktekkingen til kranen på badet.',
    groups: [
      { name: 'Tak', text: 'Komplette løsninger for skrå og flate tak, inkludert taktekking.', items: ['Skrå tak', 'Flate tak', 'Taktekking', 'Takkonstruksjon i lettstål'] },
      { name: 'Vinduer og dører', text: 'Vinduer og dører som tetter godt og holder på varmen.', items: ['PVC-vinduer og -dører', 'Aluminiumsvinduer og -dører', 'Sikkerhetsdører', 'Isolerte ytterdører', 'Insektnetting'] },
      { name: 'Fasader og kledning', text: 'Vi velger utvendig kledning etter uttrykket du ønsker og klimaet huset står i.', items: ['Fibersementplater', 'Sandwichpaneler', 'Stålpaneler', 'Dekorative PU-paneler', 'EPS-paneler', 'ALC-paneler for yttervegger', 'ALC-paneler for etasjeskiller'] },
      { name: 'Vegger og gulv', text: 'Innvendig kledning og gulv som er raske å montere og enkle å vedlikeholde.', items: ['Innvendige veggpaneler', 'Himlingspaneler', 'Laminatgulv', 'SPC-gulv', 'Vanntette gulv til bad'] },
      { name: 'Kjøkken', text: 'Kjøkken tilpasset rommet, med benkeplate i materialet du velger.', items: ['Skreddersydde kjøkken', 'Benkeplater i kvarts, akryl eller marmor', 'Kjøkkenvasker og kraner', 'Kjøkkenskap'] },
      { name: 'Bad', text: 'Vi utstyrer badet fullstendig, fra veggflisene til armaturen ved vasken.', items: ['Keramiske fliser', 'Sanitærutstyr', 'Dusjkabinetter og badekar', 'Kraner og armaturer'] },
    ],
  },
  construction: {
    eyebrow: 'Konstruksjon',
    text: 'Vi fyller veggene med glassull og mineralull, slik at huset blir varmere om vinteren, behageligere om sommeren og stillere. Galvanisert stål ruster ikke, og termitter kan ikke skade det. Elementene kommer ferdige fra fabrikken og settes sammen med tørrmontasje.',
    imageAlt: 'Moderne hus om natten, opplyst innenfra',
    cardTitle: 'Last ned modellkatalogen',
  },
  contact: {
    title: 'Send en forespørsel.',
    intro: 'Skriv hvor tomten ligger, omtrentlig areal og hva du trenger. Har du allerede en skisse eller et prosjekt, nevn det i meldingen.',
    regionLabel: 'Lokasjon',
    form: {
      name: 'Fullt navn',
      email: 'E-post',
      phone: 'Telefon',
      location: 'Tomtens beliggenhet',
      locationPlaceholder: 'By og land',
      type: 'Hva bygger du',
      typePlaceholder: 'Velg',
      area: 'Omtrentlig areal',
      areaPlaceholder: 'f.eks. 180',
      message: 'Melding',
      messagePlaceholder: 'Antall etasjer, tidsplan, spesielle ønsker…',
      submit: 'Send forespørsel',
      note: 'Knappen åpner e-postprogrammet ditt med forespørselen ferdig utfylt.',
      fallback: 'Hvis e-postprogrammet ikke åpnet seg, skriv til oss på',
      subject: 'Forespørsel om pristilbud',
      modelsGroup: 'Ferdige modeller',
    },
    typeOptions: ['Villa', 'Flerboligbygg', 'Leilighetsbygg', 'Skreddersydd prosjekt'],
    call: {
      title: 'Flere spørsmål?',
      text: 'Ring oss, så finner vi ut i en kort samtale hva som kan gjøres på tomten din.',
      cta: 'Ring oss',
    },
  },
  footer: {
    line: 'Ferdighus i lettstål og ALC-paneler, nøkkelferdige.',
    imageAlt: 'Moderne hus med trefasade i skumringen',
    title: 'Ditt hjem venter.',
    hint: 'Bla videre',
  },
}

export default nb
