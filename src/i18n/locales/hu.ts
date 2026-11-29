import type { Messages } from './en'

const hu: Messages = {
  meta: {
    title: 'Okvir · Előregyártott házak könnyűacélból és ALC panelekből',
    description:
      'Könnyűacél vázszerkezetű házakat tervezünk, gyártunk és szerelünk. Egy 300 m²-es ház 30 nap alatt felszerelve, kulcsrakészen.',
  },
  ui: {
    skip: 'Ugrás a tartalomra',
    menu: 'Menü',
    home: 'Az oldal tetejére',
    mainNav: 'Fő navigáció',
    footerNav: 'Navigáció a láblécben',
    prevModel: 'Előző modell',
    nextModel: 'Következő modell',
    language: 'Nyelv',
  },
  brand: { descriptor: 'Előregyártott házak', region: 'Székhely Ausztriában, egész Ausztriában dolgozunk' },
  nav: ['Rólunk', 'Mit építünk', 'Modellek', 'Hogyan dolgozunk', 'Anyagok', 'Kapcsolat'],
  hero: { lines: ['Az Ön otthona.', 'Gyorsabban.', 'Jobban.'], cta: 'Tudjon meg többet', catalogLabel: 'Legújabb katalógus', catalogTitle: 'Modellek 2026' },
  about: {
    text: 'Könnyűacél vázszerkezetű, ALC panelekből készülő házakat tervezünk, gyártunk és szerelünk. Mindent elvégzünk, az első vázlattól és a 3D látványtervtől a konyháig, a fürdőszobákig és a homlokzatig, és beköltözésre kész házat adunk át Önnek.',
    cta: 'Hogyan dolgozunk',
    imageAlt: 'Modern villa medencével',
  },
  specs: [
    { unit: 'magnitúdó', label: 'Földrengésállóság' },
    { unit: 'm/s', label: 'Szélállóság' },
    { unit: 'óra', label: 'Tűzállóság' },
    { unit: 'év', label: 'A szerkezet élettartama' },
    { unit: 'nap', label: 'Egy 300 m²-es épület szerelése' },
  ],
  buildings: {
    title: 'Mit építünk.',
    items: [
      { label: 'Luxus- és moduláris villák', text: 'Válasszon egy kész modellt a katalógusból, vagy megtervezünk egy újat, teljesen az Ön igényei szerint.', alt: 'Kétszintes modern villa' },
      { label: 'Társasházak', text: 'Lakó- és apartmanépületek ugyanarra az acélszerkezetre, rövidebb építési idővel.', alt: 'Lakóépület erkélyekkel' },
      { label: 'Kulcsrakész belsőépítészet', text: 'Padlók, egyedi konyhák, fürdőszobák és nyílászárók. A házat beköltözésre készen adjuk át.', alt: 'Berendezett nappali' },
    ],
  },
  why: {
    eyebrow: 'Miért mi?',
    text: 'Horganyzott acélból és ALC panelekből építünk. Egy ilyen ház kibírja a 8-as erősségű földrengést és a 60 m/s-os szelet, akár 4 órán át ellenáll a tűznek, és akár 100 évig is kitart. A szerelés száraz és gyors, az építkezésen szinte nem keletkezik hulladék.',
    modelsTitle: 'Kész modellek.',
    modelsNote: 'Alaprajz és ár kérésre',
    model: 'Modell',
  },
  process: {
    title: 'Hogyan dolgozunk.',
    steps: [
      { title: 'Koncepció', text: 'Beszélünk a telekről, a költségvetésről és arról, hogyan él. Ebből születik meg a ház első terve.' },
      { title: 'Tervezés és 3D látványterv', text: 'Megrajzoljuk az alaprajzokat és a homlokzatokat, és 3D látványtervet készítünk, így a házat még az építkezés előtt láthatja.' },
      { title: 'Műszaki előkészítés', text: 'A mérnökök kidolgozzák a szerkezetet, az elemek pedig pontosan az Ön terve szerint készülnek el a gyárban.' },
      { title: 'Szerelés', text: 'A kész elemek a helyszínre érkeznek, és száraz technológiával szereljük össze őket. Egy 300 m²-es épületet 30 nap alatt szerelünk fel.' },
      { title: 'Befejező munkák', text: 'Lerakjuk a padlót, beépítjük a konyhát, a fürdőszobákat és elkészítjük a homlokzatot. Ön megkapja a kulcsot, és beköltözik.' },
    ],
  },
  materials: {
    title: 'Anyagok.',
    intro: 'A szerkezet mellett mindent szállítunk és beépítünk, amire egy háznak szüksége van, a tetőfedéstől a fürdőszobai csaptelepig.',
    groups: [
      { name: 'Tetők', text: 'Teljes körű megoldások magastetőkhöz és lapostetőkhöz, a tetőfedéssel együtt.', items: ['Magastetők', 'Lapostetők', 'Tetőfedések', 'Könnyűacél tetőszerkezet'] },
      { name: 'Nyílászárók', text: 'Jól záródó ablakok és ajtók, amelyek bent tartják a meleget.', items: ['PVC ablakok és ajtók', 'Alumínium ablakok és ajtók', 'Biztonsági bejárati ajtók', 'Hőszigetelt bejárati ajtók', 'Szúnyoghálók'] },
      { name: 'Homlokzatok és burkolatok', text: 'A külső burkolatot a kívánt megjelenéshez és a helyi éghajlathoz igazítjuk.', items: ['Szálcement lapok', 'Szendvicspanelek', 'Acélpanelek', 'PU díszpanelek', 'EPS panelek', 'ALC panelek külső falakhoz', 'ALC panelek födémekhez'] },
      { name: 'Falak és padlók', text: 'Belső burkolatok és padlók, amelyek gyorsan beépíthetők és könnyen karbantarthatók.', items: ['Belső falpanelek', 'Mennyezeti panelek', 'Laminált padló', 'SPC padló', 'Vízálló padló fürdőszobákba'] },
      { name: 'Konyhák', text: 'A térhez méretezett konyhák, az Ön által választott anyagú munkalappal.', items: ['Egyedi konyhák', 'Kvarc, akril vagy márvány munkalapok', 'Mosogatók és csaptelepek', 'Konyhaszekrények'] },
      { name: 'Fürdőszobák', text: 'A fürdőszobát teljesen felszereljük, a falburkolattól a mosdó csaptelepéig.', items: ['Kerámia burkolólapok', 'Szaniterek', 'Zuhanykabinok és kádak', 'Csaptelepek és szerelvények'] },
    ],
  },
  construction: {
    eyebrow: 'Szerkezet',
    text: 'A falakat üveggyapottal és ásványgyapottal töltjük ki, így a ház télen melegebb, nyáron kellemesebb és csendesebb. A horganyzott acél nem rozsdásodik, és a termeszek sem tudnak kárt tenni benne. Az elemek készen érkeznek a gyárból, és száraz technológiával szereljük össze őket.',
    imageAlt: 'Modern ház éjszaka, belülről megvilágítva',
    cardTitle: 'Töltse le a modellkatalógust',
  },
  contact: {
    title: 'Kérjen ajánlatot.',
    intro: 'Írja meg a helyszínt, a hozzávetőleges alapterületet és azt, hogy mire van szüksége. Ha már van vázlata vagy terve, említse meg az üzenetben.',
    regionLabel: 'Székhely',
    form: {
      name: 'Teljes név',
      email: 'E-mail',
      phone: 'Telefon',
      location: 'A telek helye',
      locationPlaceholder: 'Város és ország',
      type: 'Mit épít',
      typePlaceholder: 'Válasszon',
      area: 'Hozzávetőleges alapterület',
      areaPlaceholder: 'pl. 180',
      message: 'Üzenet',
      messagePlaceholder: 'Szintek száma, határidő, különleges kérések…',
      submit: 'Ajánlatkérés küldése',
      note: 'A gomb megnyitja az e-mail-programját a már kitöltött ajánlatkéréssel.',
      fallback: 'Ha az e-mail-program nem nyílt meg, írjon nekünk ide:',
      subject: 'Árajánlatkérés',
      modelsGroup: 'Kész modellek',
    },
    typeOptions: ['Villa', 'Társasház', 'Apartmanház', 'Egyedi projekt'],
    call: {
      title: 'További kérdése van?',
      text: 'Hívjon minket, és egy rövid beszélgetésben megnézzük, mi valósítható meg az Ön telkén.',
      cta: 'Hívjon minket',
    },
  },
  footer: {
    line: 'Előregyártott házak könnyűacélból és ALC panelekből, kulcsrakészen.',
    imageAlt: 'Modern ház fa homlokzattal alkonyatkor',
    title: 'Az otthona várja.',
    hint: 'Görgessen tovább',
  },
}

export default hu
