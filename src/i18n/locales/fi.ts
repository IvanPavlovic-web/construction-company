import type { Messages } from './en'

const fi: Messages = {
  meta: {
    title: 'Okvir · Elementtitalot kevytteräksestä ja ALC-paneeleista',
    description:
      'Suunnittelemme, valmistamme ja asennamme taloja, joiden runko on kevytterästä. 300 m²:n talo asennetaan 30 päivässä ja luovutetaan avaimet käteen.',
  },
  ui: {
    skip: 'Siirry sisältöön',
    menu: 'Valikko',
    home: 'Sivun alkuun',
    mainNav: 'Päänavigaatio',
    footerNav: 'Alatunnisteen navigaatio',
    prevModel: 'Edellinen malli',
    nextModel: 'Seuraava malli',
    language: 'Kieli',
  },
  brand: { descriptor: 'Elementtitalot', region: 'Kotipaikka Itävallassa, toimimme koko Itävallassa' },
  nav: ['Meistä', 'Mitä rakennamme', 'Mallit', 'Näin toimimme', 'Materiaalit', 'Yhteystiedot'],
  hero: { lines: ['Kotisi.', 'Nopeammin.', 'Paremmin.'], cta: 'Lue lisää', catalogLabel: 'Uusin mallisto', catalogTitle: 'Mallit 2026' },
  about: {
    text: 'Suunnittelemme, valmistamme ja asennamme taloja, joissa on kevytteräsrunko ja ALC-paneelit. Hoidamme kaiken ensimmäisestä luonnoksesta ja 3D-havainnekuvista keittiöön, kylpyhuoneisiin ja julkisivuun, ja luovutamme sinulle muuttovalmiin talon.',
    cta: 'Näin toimimme',
    imageAlt: 'Moderni huvila uima-altaalla',
  },
  specs: [
    { unit: 'magnitudi', label: 'Maanjäristyksen kestävyys' },
    { unit: 'm/s', label: 'Tuulenkestävyys' },
    { unit: 'tuntia', label: 'Palonkestävyys' },
    { unit: 'vuotta', label: 'Rungon käyttöikä' },
    { unit: 'päivää', label: '300 m²:n rakennuksen asennus' },
  ],
  buildings: {
    title: 'Mitä rakennamme.',
    items: [
      { label: 'Luksus- ja moduulihuvilat', text: 'Valitse valmis malli mallistosta, tai suunnittelemme uuden täysin tarpeidesi mukaan.', alt: 'Kaksikerroksinen moderni huvila' },
      { label: 'Kerrostalot', text: 'Asuin- ja huoneistotaloja samalla teräsrungolla ja lyhyemmällä rakennusajalla.', alt: 'Asuinrakennus parvekkeineen' },
      { label: 'Sisätilat avaimet käteen', text: 'Lattiat, mittatilauskeittiöt, kylpyhuoneet, ikkunat ja ovet. Luovutamme talon muuttovalmiina.', alt: 'Sisustettu olohuone' },
    ],
  },
  why: {
    eyebrow: 'Miksi me?',
    text: 'Rakennamme sinkitystä teräksestä ja ALC-paneeleista. Tällainen talo kestää jopa magnitudin 8 maanjäristyksen ja 60 m/s tuulen, kestää tulta jopa 4 tuntia ja säilyy jopa 100 vuotta. Asennus on kuiva ja nopea, eikä työmaalle synny juuri lainkaan jätettä.',
    modelsTitle: 'Valmiit mallit.',
    modelsNote: 'Pohjapiirros ja hinta pyynnöstä',
    model: 'Malli',
  },
  process: {
    title: 'Näin toimimme.',
    steps: [
      { title: 'Konsepti', text: 'Keskustelemme tontistasi, budjetistasi ja siitä, miten elät. Niistä syntyy ensimmäinen ehdotus talosta.' },
      { title: 'Suunnittelu ja 3D-havainnekuva', text: 'Piirrämme pohjapiirrokset ja julkisivut ja teemme 3D-havainnekuvan, joten näet talon jo ennen rakentamisen alkua.' },
      { title: 'Tekninen valmistelu', text: 'Insinöörit suunnittelevat rungon, ja elementit valmistetaan tehtaalla tarkalleen suunnitelmasi mukaan.' },
      { title: 'Asennus', text: 'Valmiit elementit toimitetaan tontille ja kootaan kuivamenetelmällä. 300 m²:n rakennuksen asennamme 30 päivässä.' },
      { title: 'Viimeistely', text: 'Asennamme lattiat, keittiön, kylpyhuoneet ja julkisivun. Sinä saat avaimet ja muutat sisään.' },
    ],
  },
  materials: {
    title: 'Materiaalit.',
    intro: 'Rungon lisäksi toimitamme ja asennamme kaiken, mitä talo tarvitsee, kattopinnoitteesta kylpyhuoneen hanaan.',
    groups: [
      { name: 'Katot', text: 'Kokonaisratkaisut harja- ja tasakattoihin, kattopinnoite mukaan lukien.', items: ['Harjakatot', 'Tasakatot', 'Kattopinnoitteet', 'Kevytteräksinen kattorakenne'] },
      { name: 'Ikkunat ja ovet', text: 'Ikkunat ja ovet, jotka tiivistävät hyvin ja pitävät lämmön sisällä.', items: ['PVC-ikkunat ja -ovet', 'Alumiini-ikkunat ja -ovet', 'Turvaulko-ovet', 'Lämpöeristetyt ulko-ovet', 'Hyönteisverkot'] },
      { name: 'Julkisivut ja verhoukset', text: 'Valitsemme ulkoverhouksen haluamasi ilmeen ja talon sijainnin ilmaston mukaan.', items: ['Kuitusementtilevyt', 'Sandwich-paneelit', 'Teräspaneelit', 'Koristeelliset PU-paneelit', 'EPS-paneelit', 'ALC-paneelit ulkoseiniin', 'ALC-paneelit välipohjiin'] },
      { name: 'Seinät ja lattiat', text: 'Sisäverhoukset ja lattiat, jotka asentuvat nopeasti ja ovat helppohoitoisia.', items: ['Sisäseinäpaneelit', 'Kattopaneelit', 'Laminaatti', 'SPC-lattiat', 'Vedenkestävät lattiat kylpyhuoneisiin'] },
      { name: 'Keittiöt', text: 'Tilaan mitoitetut keittiöt, joiden työtaso on valitsemaasi materiaalia.', items: ['Mittatilauskeittiöt', 'Kvartsi-, akryyli- tai marmorityötasot', 'Altaat ja hanat', 'Keittiökaapit'] },
      { name: 'Kylpyhuoneet', text: 'Varustamme kylpyhuoneen kokonaan, seinälaatoista pesualtaan hanaan.', items: ['Keraamiset laatat', 'Saniteettikalusteet', 'Suihkukaapit ja kylpyammeet', 'Hanat ja varusteet'] },
    ],
  },
  construction: {
    eyebrow: 'Runko',
    text: 'Täytämme seinät lasi- ja mineraalivillalla, joten talo on talvella lämpimämpi, kesällä miellyttävämpi ja hiljaisempi. Sinkitty teräs ei ruostu, eivätkä termiitit voi vahingoittaa sitä. Elementit saapuvat valmiina tehtaalta ja kootaan kuivamenetelmällä.',
    imageAlt: 'Moderni talo yöllä, sisältä valaistuna',
    cardTitle: 'Lataa mallisto',
  },
  contact: {
    title: 'Lähetä tarjouspyyntö.',
    intro: 'Kerro sijainti, likimääräinen pinta-ala ja mitä tarvitset. Jos sinulla on jo luonnos tai suunnitelma, mainitse se viestissä.',
    regionLabel: 'Sijainti',
    form: {
      name: 'Nimi',
      email: 'Sähköposti',
      phone: 'Puhelin',
      location: 'Tontin sijainti',
      locationPlaceholder: 'Kaupunki ja maa',
      type: 'Mitä rakennat',
      typePlaceholder: 'Valitse',
      area: 'Likimääräinen pinta-ala',
      areaPlaceholder: 'esim. 180',
      message: 'Viesti',
      messagePlaceholder: 'Kerrosluku, aikataulu, erityistoiveet…',
      submit: 'Lähetä tarjouspyyntö',
      note: 'Painike avaa sähköpostiohjelmasi valmiiksi täytetyllä tarjouspyynnöllä.',
      fallback: 'Jos sähköpostiohjelma ei auennut, kirjoita meille osoitteeseen',
      subject: 'Tarjouspyyntö',
      modelsGroup: 'Valmiit mallit',
    },
    typeOptions: ['Huvila', 'Kerrostalo', 'Huoneistotalo', 'Yksilöllinen projekti'],
    call: {
      title: 'Onko sinulla kysyttävää?',
      text: 'Soita meille, niin selvitämme lyhyessä keskustelussa, mitä tontillesi voi rakentaa.',
      cta: 'Soita meille',
    },
  },
  footer: {
    line: 'Elementtitalot kevytteräksestä ja ALC-paneeleista, avaimet käteen.',
    imageAlt: 'Moderni talo puujulkisivulla hämärässä',
    title: 'Kotisi odottaa.',
    hint: 'Jatka vierittämistä',
  },
}

export default fi
