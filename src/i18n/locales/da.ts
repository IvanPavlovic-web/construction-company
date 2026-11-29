import type { Messages } from './en'

const da: Messages = {
  meta: {
    title: 'Okvir · Elementhuse i let stål og ALC-paneler',
    description:
      'Vi tegner, producerer og monterer huse med bærende konstruktion i let stål. Et hus på 300 m² monteret på 30 dage og leveret nøglefærdigt.',
  },
  ui: {
    skip: 'Gå til indhold',
    menu: 'Menu',
    home: 'Til toppen',
    mainNav: 'Hovednavigation',
    footerNav: 'Navigation i sidefoden',
    prevModel: 'Forrige model',
    nextModel: 'Næste model',
    language: 'Sprog',
  },
  brand: { descriptor: 'Elementhuse', region: 'Hjemmehørende i Østrig, aktive i hele Østrig' },
  nav: ['Om os', 'Hvad vi bygger', 'Modeller', 'Sådan arbejder vi', 'Materialer', 'Kontakt'],
  hero: { lines: ['Dit hjem.', 'Hurtigere.', 'Bedre.'], cta: 'Læs mere', catalogLabel: 'Nyeste katalog', catalogTitle: 'Modeller 2026' },
  about: {
    text: 'Vi tegner, producerer og monterer huse i let stålkonstruktion med ALC-paneler. Vi klarer det hele, fra den første skitse og 3D-visualisering til køkken, badeværelser og facade, og afleverer et hus, der er klar til indflytning.',
    cta: 'Sådan arbejder vi',
    imageAlt: 'Moderne villa med pool',
  },
  specs: [
    { unit: 'Richter', label: 'Jordskælvsbestandighed' },
    { unit: 'm/s', label: 'Vindbestandighed' },
    { unit: 'timer', label: 'Brandmodstand' },
    { unit: 'år', label: 'Konstruktionens levetid' },
    { unit: 'dage', label: 'Montage af en bygning på 300 m²' },
  ],
  buildings: {
    title: 'Hvad vi bygger.',
    items: [
      { label: 'Luksus- og modulvillaer', text: 'Vælg en færdig model fra kataloget, eller lad os tegne en ny, helt efter dine ønsker.', alt: 'Moderne villa i to plan' },
      { label: 'Etageboliger', text: 'Bolig- og lejlighedsbyggeri på den samme stålkonstruktion, med kortere byggetid.', alt: 'Boligbyggeri med altaner' },
      { label: 'Nøglefærdig indretning', text: 'Gulve, skræddersyede køkkener, badeværelser, vinduer og døre. Vi afleverer huset klar til indflytning.', alt: 'Indrettet stue' },
    ],
  },
  why: {
    eyebrow: 'Hvorfor os?',
    text: 'Vi bygger med galvaniseret stål og ALC-paneler. Sådan et hus kan modstå jordskælv på op til 8 på Richterskalaen og vind op til 60 m/s, modstår brand i op til 4 timer og holder i op til 100 år. Montagen er tør og hurtig, og der er næsten intet affald på byggepladsen.',
    modelsTitle: 'Færdige modeller.',
    modelsNote: 'Plantegning og pris på forespørgsel',
    model: 'Model',
  },
  process: {
    title: 'Sådan arbejder vi.',
    steps: [
      { title: 'Koncept', text: 'Vi taler om din grund, dit budget og hvordan du lever. Ud fra det opstår det første forslag til huset.' },
      { title: 'Projekt og 3D-visualisering', text: 'Vi tegner plantegninger og facader og laver en 3D-visualisering, så du kan se huset, før byggeriet går i gang.' },
      { title: 'Teknisk forberedelse', text: 'Ingeniører udarbejder konstruktionen, og elementerne fremstilles på fabrikken præcis efter dit projekt.' },
      { title: 'Montage', text: 'De færdige elementer leveres på byggepladsen og samles ved tør montage. En bygning på 300 m² monterer vi på 30 dage.' },
      { title: 'Færdiggørelse', text: 'Vi lægger gulve og monterer køkken, badeværelser og facade. Du får nøglen og flytter ind.' },
    ],
  },
  materials: {
    title: 'Materialer.',
    intro: 'Ud over konstruktionen leverer og monterer vi alt, hvad et hus har brug for, fra tagdækningen til vandhanen på badeværelset.',
    groups: [
      { name: 'Tage', text: 'Komplette løsninger til skrå og flade tage, inklusive tagdækning.', items: ['Skrå tage', 'Flade tage', 'Tagdækning', 'Tagkonstruktion i let stål'] },
      { name: 'Vinduer og døre', text: 'Vinduer og døre, der lukker tæt og holder på varmen.', items: ['PVC-vinduer og -døre', 'Aluminiumsvinduer og -døre', 'Sikkerhedsdøre', 'Isolerede hoveddøre', 'Insektnet'] },
      { name: 'Facader og beklædning', text: 'Vi vælger facadebeklædningen ud fra det udtryk, du ønsker, og det klima, huset står i.', items: ['Fibercementplader', 'Sandwichpaneler', 'Stålpaneler', 'Dekorative PU-paneler', 'EPS-paneler', 'ALC-paneler til ydervægge', 'ALC-paneler til etagedæk'] },
      { name: 'Vægge og gulve', text: 'Indvendig beklædning og gulve, der er hurtige at montere og nemme at vedligeholde.', items: ['Indvendige vægpaneler', 'Loftpaneler', 'Laminatgulve', 'SPC-gulve', 'Vandtætte gulve til badeværelser'] },
      { name: 'Køkkener', text: 'Køkkener tilpasset rummet, med bordplade i det materiale, du vælger.', items: ['Skræddersyede køkkener', 'Bordplader i kvarts, akryl eller marmor', 'Køkkenvaske og vandhaner', 'Køkkenskabe'] },
      { name: 'Badeværelser', text: 'Vi indretter badeværelset helt, fra vægfliserne til armaturet ved håndvasken.', items: ['Keramiske fliser', 'Sanitet', 'Brusekabiner og badekar', 'Vandhaner og armaturer'] },
    ],
  },
  construction: {
    eyebrow: 'Konstruktion',
    text: 'Vi fylder væggene med glasuld og mineraluld, så huset er varmere om vinteren, mere behageligt om sommeren og mere stille. Galvaniseret stål ruster ikke, og termitter kan ikke skade det. Elementerne kommer færdige fra fabrikken og samles ved tør montage.',
    imageAlt: 'Moderne hus om natten, oplyst indefra',
    cardTitle: 'Download modelkataloget',
  },
  contact: {
    title: 'Send en forespørgsel.',
    intro: 'Skriv placeringen, det omtrentlige areal og hvad du har brug for. Har du allerede en skitse eller et projekt, så nævn det i beskeden.',
    regionLabel: 'Placering',
    form: {
      name: 'For- og efternavn',
      email: 'E-mail',
      phone: 'Telefon',
      location: 'Grundens placering',
      locationPlaceholder: 'By og land',
      type: 'Hvad bygger du',
      typePlaceholder: 'Vælg',
      area: 'Omtrentligt areal',
      areaPlaceholder: 'f.eks. 180',
      message: 'Besked',
      messagePlaceholder: 'Antal etager, tidsplan, særlige ønsker…',
      submit: 'Send forespørgsel',
      note: 'Knappen åbner dit mailprogram med forespørgslen allerede udfyldt.',
      fallback: 'Hvis dit mailprogram ikke åbnede, så skriv til os på',
      subject: 'Tilbudsforespørgsel',
      modelsGroup: 'Færdige modeller',
    },
    typeOptions: ['Villa', 'Etagebolig', 'Lejlighedsbyggeri', 'Skræddersyet projekt'],
    call: {
      title: 'Flere spørgsmål?',
      text: 'Ring til os, så finder vi i en kort samtale ud af, hvad der kan lade sig gøre på din grund.',
      cta: 'Ring til os',
    },
  },
  footer: {
    line: 'Elementhuse i let stål og ALC-paneler, nøglefærdige.',
    imageAlt: 'Moderne hus med træfacade i skumringen',
    title: 'Dit hjem venter.',
    hint: 'Scroll videre',
  },
}

export default da
