import type { Messages } from './en'

const hr: Messages = {
  meta: {
    title: 'Okvir · Montažne kuće od laganog čelika i ALC panela',
    description:
      'Projektiramo, proizvodimo i montiramo kuće na laganoj čeličnoj konstrukciji. Kuća od 300 m² montirana za 30 dana, uređena po sustavu ključ u ruke.',
  },
  ui: {
    skip: 'Preskoči na sadržaj',
    menu: 'Izbornik',
    home: 'Na vrh stranice',
    mainNav: 'Glavna navigacija',
    footerNav: 'Navigacija u podnožju',
    prevModel: 'Prethodni model',
    nextModel: 'Sljedeći model',
    language: 'Jezik',
  },
  brand: { descriptor: 'Montažne kuće', region: 'Sjedište u Austriji, radimo diljem Austrije' },
  nav: ['O nama', 'Što gradimo', 'Modeli', 'Kako radimo', 'Materijali', 'Kontakt'],
  hero: { lines: ['Vaš dom.', 'Brže.', 'Bolje.'], cta: 'Saznajte više', catalogLabel: 'Najnoviji katalog', catalogTitle: 'Modeli 2026' },
  about: {
    text: 'Projektiramo, proizvodimo i montiramo kuće na laganoj čeličnoj konstrukciji i ALC panelima. Radimo sve, od prve skice i 3D prikaza do kuhinje, kupaonica i fasade, i predajemo vam kuću spremnu za useljenje.',
    cta: 'Kako radimo',
    imageAlt: 'Moderna vila s bazenom',
  },
  specs: [
    { unit: 'stupnjeva', label: 'Otpornost na potres' },
    { unit: 'm/s', label: 'Otpornost na vjetar' },
    { unit: 'sata', label: 'Otpornost na požar' },
    { unit: 'godina', label: 'Vijek trajanja konstrukcije' },
    { unit: 'dana', label: 'Montaža objekta od 300 m²' },
  ],
  buildings: {
    title: 'Što gradimo.',
    items: [
      { label: 'Luksuzne i modularne vile', text: 'Birate gotov model iz kataloga ili crtamo novi, potpuno po vašoj mjeri.', alt: 'Dvokatna moderna vila' },
      { label: 'Višestambene zgrade', text: 'Stambene i apartmanske zgrade na istoj čeličnoj konstrukciji, uz kraći rok gradnje.', alt: 'Stambena zgrada s balkonima' },
      { label: 'Uređenje po sustavu ključ u ruke', text: 'Podovi, kuhinje po mjeri, kupaonice i stolarija. Kuću predajemo spremnu za useljenje.', alt: 'Uređen dnevni boravak' },
    ],
  },
  why: {
    eyebrow: 'Zašto mi?',
    text: 'Gradimo od pocinčanog čelika i ALC panela. Takva kuća podnosi potres do 8 stupnjeva i vjetar do 60 m/s, odolijeva vatri do 4 sata i traje do 100 godina. Montaža je suha i brza, a otpada na gradilištu gotovo da nema.',
    modelsTitle: 'Gotovi modeli.',
    modelsNote: 'Tlocrt i cijena na upit',
    model: 'Model',
  },
  process: {
    title: 'Kako radimo.',
    steps: [
      { title: 'Koncept', text: 'Razgovaramo o parceli, proračunu i načinu na koji živite. Iz toga nastaje prvi prijedlog kuće.' },
      { title: 'Projekt i 3D prikaz', text: 'Crtamo tlocrte i pročelja i izrađujemo 3D vizualizaciju, pa kuću vidite prije nego što gradnja počne.' },
      { title: 'Tehnička priprema', text: 'Inženjeri razrađuju konstrukciju, a elementi se izrađuju u tvornici točno prema vašem projektu.' },
      { title: 'Montaža', text: 'Gotovi elementi stižu na lokaciju i sklapaju se suhim postupkom. Objekt od 300 m² montiramo za 30 dana.' },
      { title: 'Uređenje', text: 'Postavljamo podove, kuhinju, kupaonice i fasadu. Vi dobivate ključ i useljavate se.' },
    ],
  },
  materials: {
    title: 'Materijali.',
    intro: 'Uz konstrukciju isporučujemo i ugrađujemo sve što kući treba, od krovnog pokrova do slavine u kupaonici.',
    groups: [
      { name: 'Krovovi', text: 'Cjelovita rješenja za kose i ravne krovove, zajedno s krovnim pokrovom.', items: ['Kosi krovovi', 'Ravni krovovi', 'Krovni pokrovi', 'Krovna konstrukcija od laganog čelika'] },
      { name: 'Stolarija', text: 'Prozori i vrata koji dobro brtve i zadržavaju toplinu u kući.', items: ['PVC prozori i vrata', 'Aluminijski prozori i vrata', 'Sigurnosna ulazna vrata', 'Toplinski izolirana ulazna vrata', 'Komarnici i zaštita od insekata'] },
      { name: 'Fasade i obloge', text: 'Vanjske obloge biramo prema izgledu koji želite i klimi u kojoj kuća stoji.', items: ['Vlaknasto-cementne ploče', 'Sendvič paneli', 'Čelični paneli', 'PU dekorativni paneli', 'EPS paneli', 'ALC paneli za vanjske zidove', 'ALC paneli za međukatne konstrukcije'] },
      { name: 'Zidovi i podovi', text: 'Unutarnje obloge i podovi koji se brzo ugrađuju i lako održavaju.', items: ['Unutarnji zidni paneli', 'Stropni paneli', 'Laminat', 'SPC podovi', 'Vodootporni podovi za kupaonice'] },
      { name: 'Kuhinje', text: 'Kuhinje po mjeri prostora, s radnom pločom od materijala koji odaberete.', items: ['Kuhinje po mjeri', 'Radne ploče od kvarca, akrila ili mramora', 'Sudoperi i slavine', 'Kuhinjski ormarići'] },
      { name: 'Kupaonice', text: 'Kupaonicu opremamo do kraja, od pločica na zidu do armature na umivaoniku.', items: ['Keramičke pločice', 'Sanitarije', 'Tuš-kabine i kade', 'Slavine i armature'] },
    ],
  },
  construction: {
    eyebrow: 'Konstrukcija',
    text: 'Zidove punimo staklenom i mineralnom vunom, pa je kuća toplija zimi, ugodnija ljeti i tiša. Pocinčani čelik ne hrđa, a termiti mu ne mogu ništa. Elementi stižu gotovi iz tvornice i sklapaju se suhim postupkom.',
    imageAlt: 'Moderna kuća noću, osvijetljena iznutra',
    cardTitle: 'Preuzmite katalog modela',
  },
  contact: {
    title: 'Pošaljite upit.',
    intro: 'Napišite lokaciju, okvirnu površinu i što vam treba. Ako već imate skicu ili projekt, spomenite to u poruci.',
    regionLabel: 'Sjedište',
    form: {
      name: 'Ime i prezime',
      email: 'E-pošta',
      phone: 'Telefon',
      location: 'Lokacija parcele',
      locationPlaceholder: 'Grad i država',
      type: 'Što gradite',
      typePlaceholder: 'Odaberite',
      area: 'Okvirna površina',
      areaPlaceholder: 'npr. 180',
      message: 'Poruka',
      messagePlaceholder: 'Broj katova, rok, posebne želje…',
      submit: 'Pošaljite upit',
      note: 'Gumb otvara vaš program za e-poštu s već ispunjenim upitom.',
      fallback: 'Ako se program za e-poštu nije otvorio, pišite nam na',
      subject: 'Upit za ponudu',
      modelsGroup: 'Gotovi modeli',
    },
    typeOptions: ['Vila', 'Višestambena zgrada', 'Apartmanska zgrada', 'Projekt po mjeri'],
    call: {
      title: 'Imate još pitanja?',
      text: 'Nazovite nas pa ćemo u kratkom razgovoru vidjeti što se može napraviti na vašoj parceli.',
      cta: 'Nazovite nas',
    },
  },
  footer: {
    line: 'Montažne kuće od laganog čelika i ALC panela, po sustavu ključ u ruke.',
    imageAlt: 'Moderna kuća s drvenim pročeljem u sumrak',
    title: 'Vaš dom čeka.',
    hint: 'Listajte dalje',
  },
}

export default hr
