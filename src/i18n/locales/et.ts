import type { Messages } from './en'

const et: Messages = {
  meta: {
    title: 'Okvir · Kergterasest ja ALC-paneelidest elementmajad',
    description:
      'Projekteerime, toodame ja paigaldame kergterasest kandekarkassiga maju. 300 m² maja paigaldatakse 30 päevaga ja antakse üle võtmed kätte.',
  },
  ui: {
    skip: 'Mine sisu juurde',
    menu: 'Menüü',
    home: 'Lehe algusesse',
    mainNav: 'Põhinavigatsioon',
    footerNav: 'Jaluse navigatsioon',
    prevModel: 'Eelmine mudel',
    nextModel: 'Järgmine mudel',
    language: 'Keel',
  },
  brand: { descriptor: 'Elementmajad', region: 'Asukoht Austrias, tegutseme kogu Austrias' },
  nav: ['Meist', 'Mida ehitame', 'Mudelid', 'Kuidas töötame', 'Materjalid', 'Kontakt'],
  hero: { lines: ['Sinu kodu.', 'Kiiremini.', 'Paremini.'], cta: 'Loe lähemalt', catalogLabel: 'Uusim kataloog', catalogTitle: 'Mudelid 2026' },
  about: {
    text: 'Projekteerime, toodame ja paigaldame kergterasest karkassi ja ALC-paneelidega maju. Teeme kõik alates esimesest visandist ja 3D-visualiseeringust kuni köögi, vannitubade ja fassaadini ning anname sulle üle sissekolimiseks valmis maja.',
    cta: 'Kuidas töötame',
    imageAlt: 'Moodne villa basseiniga',
  },
  specs: [
    { unit: 'palli', label: 'Maavärinakindlus' },
    { unit: 'm/s', label: 'Tuulekindlus' },
    { unit: 'tundi', label: 'Tulepüsivus' },
    { unit: 'aastat', label: 'Karkassi eluiga' },
    { unit: 'päeva', label: '300 m² hoone paigaldus' },
  ],
  buildings: {
    title: 'Mida ehitame.',
    items: [
      { label: 'Luksuslikud ja moodulvillad', text: 'Vali kataloogist valmis mudel või kavandame uue, täielikult sinu vajaduste järgi.', alt: 'Kahekorruseline moodne villa' },
      { label: 'Korterelamud', text: 'Elu- ja korterelamud samal teraskarkassil, lühema ehitusajaga.', alt: 'Rõdudega elamu' },
      { label: 'Siseviimistlus võtmed kätte', text: 'Põrandad, eritellimusel köögid, vannitoad, aknad ja uksed. Anname maja üle sissekolimiseks valmis.', alt: 'Sisustatud elutuba' },
    ],
  },
  why: {
    eyebrow: 'Miks meie?',
    text: 'Ehitame tsingitud terasest ja ALC-paneelidest. Selline maja peab vastu kuni 8-pallisele maavärinale ja kuni 60 m/s tuulele, talub tuld kuni 4 tundi ja kestab kuni 100 aastat. Paigaldus on kuiv ja kiire ning ehitusplatsil ei teki peaaegu üldse jäätmeid.',
    modelsTitle: 'Valmis mudelid.',
    modelsNote: 'Põhiplaan ja hind päringu peale',
    model: 'Mudel',
  },
  process: {
    title: 'Kuidas töötame.',
    steps: [
      { title: 'Kontseptsioon', text: 'Räägime sinu krundist, eelarvest ja sellest, kuidas sa elad. Sellest sünnib esimene ettepanek maja kohta.' },
      { title: 'Projekt ja 3D-visualiseering', text: 'Joonestame põhiplaanid ja fassaadid ning teeme 3D-visualiseeringu, nii et näed maja enne ehituse algust.' },
      { title: 'Tehniline ettevalmistus', text: 'Insenerid töötavad välja kandekonstruktsiooni ning elemendid toodetakse tehases täpselt sinu projekti järgi.' },
      { title: 'Paigaldus', text: 'Valmis elemendid saabuvad objektile ja pannakse kokku kuivmeetodil. 300 m² hoone paigaldame 30 päevaga.' },
      { title: 'Viimistlus', text: 'Paigaldame põrandad, köögi, vannitoad ja fassaadi. Sina saad võtmed ja kolid sisse.' },
    ],
  },
  materials: {
    title: 'Materjalid.',
    intro: 'Lisaks karkassile tarnime ja paigaldame kõik, mida maja vajab, alates katusekattest kuni vannitoa segistini.',
    groups: [
      { name: 'Katused', text: 'Terviklahendused viil- ja lamekatustele koos katusekattega.', items: ['Viilkatused', 'Lamekatused', 'Katusekatted', 'Kergterasest katusekonstruktsioon'] },
      { name: 'Aknad ja uksed', text: 'Aknad ja uksed, mis tihendavad hästi ja hoiavad sooja majas.', items: ['PVC-aknad ja -uksed', 'Alumiiniumaknad ja -uksed', 'Turvavälisuksed', 'Soojustatud välisuksed', 'Putukavõrgud'] },
      { name: 'Fassaadid ja voodrid', text: 'Välisvoodri valime vastavalt soovitud välimusele ja kliimale, kus maja asub.', items: ['Kiudtsementplaadid', 'Sandwich-paneelid', 'Teraspaneelid', 'Dekoratiivsed PU-paneelid', 'EPS-paneelid', 'ALC-paneelid välisseintele', 'ALC-paneelid vahelagedele'] },
      { name: 'Seinad ja põrandad', text: 'Sisevoodrid ja põrandad, mis paigalduvad kiiresti ja on lihtsalt hooldatavad.', items: ['Siseseinapaneelid', 'Laepaneelid', 'Laminaatpõrand', 'SPC-põrandad', 'Veekindlad põrandad vannitubadesse'] },
      { name: 'Köögid', text: 'Ruumi järgi valmistatud köögid, tööpind sinu valitud materjalist.', items: ['Eritellimusel köögid', 'Kvarts-, akrüül- või marmortööpinnad', 'Valamud ja segistid', 'Köögikapid'] },
      { name: 'Vannitoad', text: 'Sisustame vannitoa täielikult, seinaplaatidest kuni valamusegistini.', items: ['Keraamilised plaadid', 'Sanitaartehnika', 'Dušikabiinid ja vannid', 'Kraanid ja segistid'] },
    ],
  },
  construction: {
    eyebrow: 'Karkass',
    text: 'Täidame seinad klaas- ja mineraalvillaga, nii et maja on talvel soojem, suvel meeldivam ja vaiksem. Tsingitud teras ei roosteta ja termiidid ei saa sellele kahju teha. Elemendid saabuvad tehasest valmis kujul ja pannakse kokku kuivmeetodil.',
    imageAlt: 'Moodne maja öösel, seestpoolt valgustatud',
    cardTitle: 'Laadi alla mudelite kataloog',
  },
  contact: {
    title: 'Saada päring.',
    intro: 'Kirjuta asukoht, ligikaudne pindala ja mida vajad. Kui sul on juba visand või projekt, maini seda sõnumis.',
    regionLabel: 'Asukoht',
    form: {
      name: 'Ees- ja perekonnanimi',
      email: 'E-post',
      phone: 'Telefon',
      location: 'Krundi asukoht',
      locationPlaceholder: 'Linn ja riik',
      type: 'Mida ehitad',
      typePlaceholder: 'Vali',
      area: 'Ligikaudne pindala',
      areaPlaceholder: 'nt 180',
      message: 'Sõnum',
      messagePlaceholder: 'Korruste arv, tähtaeg, erisoovid…',
      submit: 'Saada päring',
      note: 'Nupp avab sinu e-postiprogrammi juba täidetud päringuga.',
      fallback: 'Kui e-postiprogramm ei avanenud, kirjuta meile aadressil',
      subject: 'Hinnapäring',
      modelsGroup: 'Valmis mudelid',
    },
    typeOptions: ['Villa', 'Korterelamu', 'Apartemendihoone', 'Eritellimusprojekt'],
    call: {
      title: 'Kas sul on veel küsimusi?',
      text: 'Helista meile ja lühikese vestlusega selgitame välja, mida sinu krundil teha saab.',
      cta: 'Helista meile',
    },
  },
  footer: {
    line: 'Kergterasest ja ALC-paneelidest elementmajad, võtmed kätte.',
    imageAlt: 'Puitfassaadiga moodne maja hämaruses',
    title: 'Sinu kodu ootab.',
    hint: 'Keri edasi',
  },
}

export default et
