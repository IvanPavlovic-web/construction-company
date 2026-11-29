import type { Messages } from './en'

const cnr: Messages = {
  meta: {
    title: 'Okvir · Montažne kuće od lakog čelika i ALC panela',
    description:
      'Projektujemo, proizvodimo i montiramo kuće na lakoj čeličnoj konstrukciji. Kuća od 300 m² montirana za 30 dana, uređena po sistemu ključ u ruke.',
  },
  ui: {
    skip: 'Preskoči na sadržaj',
    menu: 'Meni',
    home: 'Početak stranice',
    mainNav: 'Glavna navigacija',
    footerNav: 'Navigacija u podnožju',
    prevModel: 'Prethodni model',
    nextModel: 'Sljedeći model',
    language: 'Jezik',
  },
  brand: { descriptor: 'Montažne kuće', region: 'Sjedište u Austriji, radimo širom Austrije' },
  nav: ['O nama', 'Šta gradimo', 'Modeli', 'Kako radimo', 'Materijali', 'Kontakt'],
  hero: { lines: ['Vaš dom.', 'Brže.', 'Bolje.'], cta: 'Saznajte više', catalogLabel: 'Najnoviji katalog', catalogTitle: 'Modeli 2026' },
  about: {
    text: 'Projektujemo, proizvodimo i montiramo kuće na lakoj čeličnoj konstrukciji i ALC panelima. Radimo sve, od prve skice i 3D prikaza do kuhinje, kupatila i fasade, i predajemo vam kuću spremnu za useljenje.',
    cta: 'Kako radimo',
    imageAlt: 'Moderna vila sa bazenom',
  },
  specs: [
    { unit: 'stepeni', label: 'Otpornost na zemljotrese' },
    { unit: 'm/s', label: 'Otpornost na vjetar' },
    { unit: 'sata', label: 'Otpornost na požar' },
    { unit: 'godina', label: 'Vijek trajanja konstrukcije' },
    { unit: 'dana', label: 'Montaža objekta od 300 m²' },
  ],
  buildings: {
    title: 'Šta gradimo.',
    items: [
      { label: 'Luksuzne i modularne vile', text: 'Birate gotov model iz kataloga ili crtamo novi, potpuno po vašoj mjeri.', alt: 'Dvospratna moderna vila' },
      { label: 'Višestambeni objekti', text: 'Stambene i apartmanske zgrade na istoj čeličnoj konstrukciji, uz kraći rok gradnje.', alt: 'Stambena zgrada sa terasama' },
      { label: 'Uređenje ključ u ruke', text: 'Podovi, kuhinje po mjeri, kupatila i stolarija. Kuću predajemo spremnu za useljenje.', alt: 'Uređena dnevna soba' },
    ],
  },
  why: {
    eyebrow: 'Zašto mi?',
    text: 'Gradimo od pocinkovanog čelika i ALC panela. Takva kuća podnosi zemljotres do 8 stepeni i vjetar do 60 m/s, odolijeva vatri do 4 sata i traje do 100 godina. Montaža je suva i brza, a otpada na gradilištu skoro da nema.',
    modelsTitle: 'Gotovi modeli.',
    modelsNote: 'Osnova i cijena na upit',
    model: 'Model',
  },
  process: {
    title: 'Kako radimo.',
    steps: [
      { title: 'Koncept', text: 'Razgovaramo o placu, budžetu i tome kako živite. Iz toga nastaje prvi prijedlog kuće.' },
      { title: 'Projekat i 3D prikaz', text: 'Crtamo osnove i fasade i pravimo 3D vizuelizaciju, pa kuću vidite prije nego što počne gradnja.' },
      { title: 'Tehnička priprema', text: 'Inženjeri razrađuju konstrukciju, a elementi se izrađuju u fabrici tačno po vašem projektu.' },
      { title: 'Montaža', text: 'Gotovi elementi stižu na lokaciju i sklapaju se suvim postupkom. Objekat od 300 m² montiramo za 30 dana.' },
      { title: 'Uređenje', text: 'Postavljamo podove, kuhinju, kupatila i fasadu. Vi dobijate ključ i useljavate se.' },
    ],
  },
  materials: {
    title: 'Materijali.',
    intro: 'Uz konstrukciju isporučujemo i ugrađujemo sve što kući treba, od krovnog pokrivača do slavine u kupatilu.',
    groups: [
      { name: 'Krovovi', text: 'Kompletna rješenja za kose i ravne krovove, zajedno sa krovnim pokrivačem.', items: ['Kosi krovovi', 'Ravni krovovi', 'Krovni pokrivači', 'Krovna konstrukcija od lakog čelika'] },
      { name: 'Stolarija', text: 'Prozori i vrata koji dobro zaptivaju i čuvaju toplotu u kući.', items: ['PVC prozori i vrata', 'Aluminijumski prozori i vrata', 'Sigurnosna ulazna vrata', 'Termoizolaciona ulazna vrata', 'Komarnici i zaštita od insekata'] },
      { name: 'Fasade i obloge', text: 'Spoljne obloge biramo prema izgledu koji želite i klimi u kojoj kuća stoji.', items: ['Vlaknasto-cementne ploče', 'Sendvič paneli', 'Čelični paneli', 'PU dekorativni paneli', 'EPS paneli', 'ALC paneli za spoljne zidove', 'ALC paneli za međuspratne konstrukcije'] },
      { name: 'Zidovi i podovi', text: 'Unutrašnje obloge i podovi koji se brzo ugrađuju i lako održavaju.', items: ['Unutrašnji zidni paneli', 'Plafonski paneli', 'Laminat', 'SPC podovi', 'Vodootporni podovi za kupatila'] },
      { name: 'Kuhinje', text: 'Kuhinje po mjeri prostora, sa radnom pločom od materijala koji izaberete.', items: ['Kuhinje po mjeri', 'Radne ploče od kvarca, akrila ili mermera', 'Sudopere i slavine', 'Kuhinjski elementi'] },
      { name: 'Kupatila', text: 'Kupatilo opremamo do kraja, od pločica na zidu do baterije na lavabou.', items: ['Keramičke pločice', 'Sanitarije', 'Tuš-kabine i kade', 'Slavine i baterije'] },
    ],
  },
  construction: {
    eyebrow: 'Konstrukcija',
    text: 'Zidove punimo staklenom i mineralnom vunom, pa je kuća toplija zimi, prijatnija ljeti i tiša. Pocinkovani čelik ne rđa i termiti mu ne mogu ništa. Elementi stižu gotovi iz fabrike i sklapaju se suvim postupkom.',
    imageAlt: 'Moderna kuća noću, osvijetljena iznutra',
    cardTitle: 'Preuzmite katalog modela',
  },
  contact: {
    title: 'Pošaljite upit.',
    intro: 'Napišite lokaciju, okvirnu površinu i šta vam treba. Ako već imate skicu ili projekat, pomenite to u poruci.',
    regionLabel: 'Sjedište',
    form: {
      name: 'Ime i prezime',
      email: 'Email',
      phone: 'Telefon',
      location: 'Lokacija placa',
      locationPlaceholder: 'Grad i država',
      type: 'Šta gradite',
      typePlaceholder: 'Izaberite',
      area: 'Okvirna površina',
      areaPlaceholder: 'npr. 180',
      message: 'Poruka',
      messagePlaceholder: 'Broj spratova, rok, posebne želje…',
      submit: 'Pošaljite upit',
      note: 'Dugme otvara vaš email program sa već popunjenim upitom.',
      fallback: 'Ako se email program nije otvorio, pišite nam na',
      subject: 'Upit za ponudu',
      modelsGroup: 'Gotovi modeli',
    },
    typeOptions: ['Vila', 'Višestambeni objekat', 'Apartmanska zgrada', 'Projekat po mjeri'],
    call: {
      title: 'Imate još pitanja?',
      text: 'Pozovite nas pa ćemo u kratkom razgovoru vidjeti šta može da se uradi na vašem placu.',
      cta: 'Pozovite nas',
    },
  },
  footer: {
    line: 'Montažne kuće od lakog čelika i ALC panela, po sistemu ključ u ruke.',
    imageAlt: 'Moderna kuća sa drvenom fasadom u suton',
    title: 'Vaš dom čeka.',
    hint: 'Skrolujte dalje',
  },
}

export default cnr
