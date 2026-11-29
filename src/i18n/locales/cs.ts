import type { Messages } from './en'

const cs: Messages = {
  meta: {
    title: 'Okvir · Montované domy z lehké oceli a ALC panelů',
    description:
      'Navrhujeme, vyrábíme a montujeme domy na lehké ocelové konstrukci. Dům o ploše 300 m² smontovaný za 30 dní a dokončený na klíč.',
  },
  ui: {
    skip: 'Přejít na obsah',
    menu: 'Menu',
    home: 'Na začátek stránky',
    mainNav: 'Hlavní navigace',
    footerNav: 'Navigace v zápatí',
    prevModel: 'Předchozí model',
    nextModel: 'Další model',
    language: 'Jazyk',
  },
  brand: { descriptor: 'Montované domy', region: 'Sídlo v Rakousku, působíme po celém Rakousku' },
  nav: ['O nás', 'Co stavíme', 'Modely', 'Jak pracujeme', 'Materiály', 'Kontakt'],
  hero: { lines: ['Váš domov.', 'Rychleji.', 'Lépe.'], cta: 'Zjistit více', catalogLabel: 'Nejnovější katalog', catalogTitle: 'Modely 2026' },
  about: {
    text: 'Navrhujeme, vyrábíme a montujeme domy na lehké ocelové konstrukci s ALC panely. Zajistíme vše, od první skici a 3D vizualizace po kuchyň, koupelny a fasádu, a předáme vám dům připravený k nastěhování.',
    cta: 'Jak pracujeme',
    imageAlt: 'Moderní vila s bazénem',
  },
  specs: [
    { unit: 'stupňů', label: 'Odolnost proti zemětřesení' },
    { unit: 'm/s', label: 'Odolnost proti větru' },
    { unit: 'hodiny', label: 'Požární odolnost' },
    { unit: 'let', label: 'Životnost konstrukce' },
    { unit: 'dní', label: 'Montáž objektu o ploše 300 m²' },
  ],
  buildings: {
    title: 'Co stavíme.',
    items: [
      { label: 'Luxusní a modulární vily', text: 'Vyberete si hotový model z katalogu, nebo navrhneme nový, zcela podle vašich představ.', alt: 'Dvoupodlažní moderní vila' },
      { label: 'Bytové domy', text: 'Obytné a apartmánové budovy na stejné ocelové konstrukci, s kratší dobou výstavby.', alt: 'Bytový dům s balkony' },
      { label: 'Interiéry na klíč', text: 'Podlahy, kuchyně na míru, koupelny, okna a dveře. Dům předáváme připravený k nastěhování.', alt: 'Zařízený obývací pokoj' },
    ],
  },
  why: {
    eyebrow: 'Proč my?',
    text: 'Stavíme z pozinkované oceli a ALC panelů. Takový dům vydrží zemětřesení o síle až 8 stupňů a vítr až 60 m/s, odolá ohni až 4 hodiny a vydrží až 100 let. Montáž je suchá a rychlá a na stavbě nevzniká téměř žádný odpad.',
    modelsTitle: 'Hotové modely.',
    modelsNote: 'Půdorys a cena na vyžádání',
    model: 'Model',
  },
  process: {
    title: 'Jak pracujeme.',
    steps: [
      { title: 'Koncept', text: 'Mluvíme o vašem pozemku, rozpočtu a o tom, jak žijete. Z toho vzniká první návrh domu.' },
      { title: 'Projekt a 3D vizualizace', text: 'Kreslíme půdorysy a fasády a připravíme 3D vizualizaci, takže dům uvidíte dřív, než začne stavba.' },
      { title: 'Technická příprava', text: 'Inženýři rozpracují konstrukci a prvky se vyrábějí v továrně přesně podle vašeho projektu.' },
      { title: 'Montáž', text: 'Hotové prvky dorazí na místo a smontují se suchou technologií. Objekt o ploše 300 m² smontujeme za 30 dní.' },
      { title: 'Dokončení', text: 'Položíme podlahy, osadíme kuchyň, koupelny a fasádu. Vy dostanete klíče a stěhujete se.' },
    ],
  },
  materials: {
    title: 'Materiály.',
    intro: 'Kromě konstrukce dodáváme a instalujeme vše, co dům potřebuje, od střešní krytiny po baterii v koupelně.',
    groups: [
      { name: 'Střechy', text: 'Kompletní řešení pro šikmé i ploché střechy včetně střešní krytiny.', items: ['Šikmé střechy', 'Ploché střechy', 'Střešní krytiny', 'Střešní konstrukce z lehké oceli'] },
      { name: 'Okna a dveře', text: 'Okna a dveře, které dobře těsní a udrží teplo v domě.', items: ['Plastová okna a dveře', 'Hliníková okna a dveře', 'Bezpečnostní vchodové dveře', 'Zateplené vchodové dveře', 'Sítě proti hmyzu'] },
      { name: 'Fasády a obklady', text: 'Venkovní obklady volíme podle vzhledu, který chcete, a podle klimatu, ve kterém dům stojí.', items: ['Vláknocementové desky', 'Sendvičové panely', 'Ocelové panely', 'Dekorativní PU panely', 'EPS panely', 'ALC panely pro obvodové stěny', 'ALC panely pro stropní konstrukce'] },
      { name: 'Stěny a podlahy', text: 'Vnitřní obklady a podlahy, které se rychle instalují a snadno udržují.', items: ['Vnitřní stěnové panely', 'Stropní panely', 'Laminátové podlahy', 'SPC podlahy', 'Voděodolné podlahy do koupelen'] },
      { name: 'Kuchyně', text: 'Kuchyně na míru prostoru, s pracovní deskou z materiálu podle vašeho výběru.', items: ['Kuchyně na míru', 'Pracovní desky z křemene, akrylátu nebo mramoru', 'Dřezy a baterie', 'Kuchyňské skříňky'] },
      { name: 'Koupelny', text: 'Koupelnu vybavíme kompletně, od obkladů na stěně po baterii u umyvadla.', items: ['Keramické obklady a dlažby', 'Sanitární keramika', 'Sprchové kouty a vany', 'Baterie a armatury'] },
    ],
  },
  construction: {
    eyebrow: 'Konstrukce',
    text: 'Stěny vyplňujeme skelnou a minerální vatou, takže dům je v zimě teplejší, v létě příjemnější a tišší. Pozinkovaná ocel nerezaví a termiti jí nemohou ublížit. Prvky přijíždějí hotové z továrny a montují se suchou technologií.',
    imageAlt: 'Moderní dům v noci, osvětlený zevnitř',
    cardTitle: 'Stáhněte si katalog modelů',
  },
  contact: {
    title: 'Pošlete poptávku.',
    intro: 'Napište lokalitu, přibližnou plochu a co potřebujete. Pokud už máte skicu nebo projekt, zmiňte to ve zprávě.',
    regionLabel: 'Sídlo',
    form: {
      name: 'Jméno a příjmení',
      email: 'E-mail',
      phone: 'Telefon',
      location: 'Lokalita pozemku',
      locationPlaceholder: 'Město a země',
      type: 'Co stavíte',
      typePlaceholder: 'Vyberte',
      area: 'Přibližná plocha',
      areaPlaceholder: 'např. 180',
      message: 'Zpráva',
      messagePlaceholder: 'Počet podlaží, termín, zvláštní přání…',
      submit: 'Odeslat poptávku',
      note: 'Tlačítko otevře váš e-mailový program s již vyplněnou poptávkou.',
      fallback: 'Pokud se e-mailový program neotevřel, napište nám na',
      subject: 'Poptávka',
      modelsGroup: 'Hotové modely',
    },
    typeOptions: ['Vila', 'Bytový dům', 'Apartmánový dům', 'Projekt na míru'],
    call: {
      title: 'Máte další otázky?',
      text: 'Zavolejte nám a v krátkém rozhovoru zjistíme, co se dá na vašem pozemku udělat.',
      cta: 'Zavolejte nám',
    },
  },
  footer: {
    line: 'Montované domy z lehké oceli a ALC panelů, na klíč.',
    imageAlt: 'Moderní dům s dřevěnou fasádou za soumraku',
    title: 'Váš domov čeká.',
    hint: 'Pokračujte dolů',
  },
}

export default cs
