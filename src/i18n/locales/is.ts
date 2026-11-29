import type { Messages } from './en'

const is: Messages = {
  meta: {
    title: 'Okvir · Forsmíðuð hús úr léttstáli og ALC-einingum',
    description:
      'Við hönnum, framleiðum og reisum hús með burðarvirki úr léttstáli. 300 m² hús reist á 30 dögum og afhent fullbúið.',
  },
  ui: {
    skip: 'Fara í efni',
    menu: 'Valmynd',
    home: 'Efst á síðu',
    mainNav: 'Aðalvalmynd',
    footerNav: 'Valmynd í síðufæti',
    prevModel: 'Fyrri gerð',
    nextModel: 'Næsta gerð',
    language: 'Tungumál',
  },
  brand: { descriptor: 'Forsmíðuð hús', region: 'Með aðsetur í Austurríki, störfum um allt Austurríki' },
  nav: ['Um okkur', 'Hvað við byggjum', 'Gerðir', 'Hvernig við vinnum', 'Efni', 'Hafa samband'],
  hero: { lines: ['Heimilið þitt.', 'Hraðar.', 'Betur.'], cta: 'Lesa meira', catalogLabel: 'Nýjasti bæklingurinn', catalogTitle: 'Gerðir 2026' },
  about: {
    text: 'Við hönnum, framleiðum og reisum hús með burðarvirki úr léttstáli og ALC-einingum. Við sjáum um allt, frá fyrstu skissu og þrívíddarmyndum til eldhúss, baðherbergja og klæðningar, og afhendum þér hús sem er tilbúið til að flytja inn í.',
    cta: 'Hvernig við vinnum',
    imageAlt: 'Nútímalegt einbýlishús með sundlaug',
  },
  specs: [
    { unit: 'að stærð', label: 'Jarðskjálftaþol' },
    { unit: 'm/s', label: 'Vindþol' },
    { unit: 'klst.', label: 'Brunaþol' },
    { unit: 'ár', label: 'Endingartími burðarvirkis' },
    { unit: 'dagar', label: 'Uppsetning 300 m² byggingar' },
  ],
  buildings: {
    title: 'Hvað við byggjum.',
    items: [
      { label: 'Lúxus- og einingahús', text: 'Veldu tilbúna gerð úr bæklingnum eða við teiknum nýja, alveg eftir þínum þörfum.', alt: 'Nútímalegt tveggja hæða hús' },
      { label: 'Fjölbýlishús', text: 'Íbúðarhús og fjölbýli á sama stálburðarvirki, með styttri byggingartíma.', alt: 'Íbúðarhús með svölum' },
      { label: 'Fullbúnar innréttingar', text: 'Gólf, sérsmíðuð eldhús, baðherbergi, gluggar og hurðir. Við afhendum húsið tilbúið til að flytja inn.', alt: 'Innréttuð stofa' },
    ],
  },
  why: {
    eyebrow: 'Af hverju við?',
    text: 'Við byggjum úr galvaníseruðu stáli og ALC-einingum. Slíkt hús þolir jarðskjálfta allt að 8 að stærð og vind allt að 60 m/s, stenst eld í allt að 4 klukkustundir og endist í allt að 100 ár. Uppsetningin er þurr og hröð og nánast enginn úrgangur myndast á byggingarstað.',
    modelsTitle: 'Tilbúnar gerðir.',
    modelsNote: 'Grunnmynd og verð eftir beiðni',
    model: 'Gerð',
  },
  process: {
    title: 'Hvernig við vinnum.',
    steps: [
      { title: 'Hugmynd', text: 'Við ræðum um lóðina, fjárhagsáætlunina og hvernig þú býrð. Út frá því verður fyrsta tillagan að húsinu til.' },
      { title: 'Hönnun og þrívíddarmynd', text: 'Við teiknum grunnmyndir og útlitsteikningar og gerum þrívíddarmynd, svo þú sérð húsið áður en framkvæmdir hefjast.' },
      { title: 'Tæknilegur undirbúningur', text: 'Verkfræðingar útfæra burðarvirkið og einingarnar eru framleiddar í verksmiðju nákvæmlega eftir þinni hönnun.' },
      { title: 'Uppsetning', text: 'Tilbúnar einingar koma á staðinn og eru settar saman með þurrri aðferð. 300 m² byggingu reisum við á 30 dögum.' },
      { title: 'Frágangur', text: 'Við leggjum gólf og setjum upp eldhús, baðherbergi og klæðningu. Þú færð lykilinn og flytur inn.' },
    ],
  },
  materials: {
    title: 'Efni.',
    intro: 'Auk burðarvirkisins útvegum við og setjum upp allt sem hús þarfnast, frá þakklæðningu til blöndunartækisins á baðinu.',
    groups: [
      { name: 'Þök', text: 'Heildarlausnir fyrir hallandi og flöt þök, ásamt þakklæðningu.', items: ['Hallandi þök', 'Flöt þök', 'Þakklæðningar', 'Þakburðarvirki úr léttstáli'] },
      { name: 'Gluggar og hurðir', text: 'Gluggar og hurðir sem þétta vel og halda hitanum inni.', items: ['PVC-gluggar og -hurðir', 'Álgluggar og -hurðir', 'Öryggisútihurðir', 'Einangraðar útihurðir', 'Skordýranet'] },
      { name: 'Útveggir og klæðningar', text: 'Við veljum ytri klæðningu eftir því útliti sem þú vilt og loftslaginu þar sem húsið stendur.', items: ['Trefjasementsplötur', 'Samlokueiningar', 'Stáleiningar', 'Skrautplötur úr PU', 'EPS-plötur', 'ALC-einingar í útveggi', 'ALC-einingar í milligólf'] },
      { name: 'Veggir og gólf', text: 'Innri klæðningar og gólfefni sem fljótlegt er að setja upp og auðvelt að viðhalda.', items: ['Innveggjaplötur', 'Loftaplötur', 'Harðparket', 'SPC-gólfefni', 'Vatnsheld gólfefni fyrir baðherbergi'] },
      { name: 'Eldhús', text: 'Eldhús sniðin að rýminu, með borðplötu úr því efni sem þú velur.', items: ['Sérsmíðuð eldhús', 'Borðplötur úr kvarsi, akrýl eða marmara', 'Vaskar og blöndunartæki', 'Eldhússkápar'] },
      { name: 'Baðherbergi', text: 'Við innréttum baðherbergið að fullu, frá veggflísum til blöndunartækis við vaskinn.', items: ['Keramikflísar', 'Hreinlætistæki', 'Sturtuklefar og baðker', 'Kranar og blöndunartæki'] },
    ],
  },
  construction: {
    eyebrow: 'Burðarvirki',
    text: 'Við fyllum veggina með glerull og steinull, svo húsið er hlýrra á veturna, þægilegra á sumrin og hljóðlátara. Galvaníserað stál ryðgar ekki og termítar geta ekki skemmt það. Einingarnar koma fullbúnar úr verksmiðjunni og eru settar saman með þurrri aðferð.',
    imageAlt: 'Nútímalegt hús að nóttu, upplýst innan frá',
    cardTitle: 'Sækja bækling með gerðum',
  },
  contact: {
    title: 'Sendu fyrirspurn.',
    intro: 'Segðu okkur staðsetningu, áætlaða stærð og hvað þig vantar. Ef þú ert þegar með skissu eða teikningar skaltu nefna það í skilaboðunum.',
    regionLabel: 'Staðsetning',
    form: {
      name: 'Fullt nafn',
      email: 'Netfang',
      phone: 'Sími',
      location: 'Staðsetning lóðar',
      locationPlaceholder: 'Bær og land',
      type: 'Hvað ertu að byggja',
      typePlaceholder: 'Veldu',
      area: 'Áætluð stærð',
      areaPlaceholder: 't.d. 180',
      message: 'Skilaboð',
      messagePlaceholder: 'Fjöldi hæða, tímarammi, sérstakar óskir…',
      submit: 'Senda fyrirspurn',
      note: 'Hnappurinn opnar póstforritið þitt með fyrirspurninni útfylltri.',
      fallback: 'Ef póstforritið opnaðist ekki skaltu skrifa okkur á',
      subject: 'Beiðni um tilboð',
      modelsGroup: 'Tilbúnar gerðir',
    },
    typeOptions: ['Einbýlishús', 'Fjölbýlishús', 'Íbúðabygging', 'Sérhannað verkefni'],
    call: {
      title: 'Fleiri spurningar?',
      text: 'Hringdu í okkur og í stuttu samtali skoðum við hvað hægt er að gera á lóðinni þinni.',
      cta: 'Hringdu í okkur',
    },
  },
  footer: {
    line: 'Forsmíðuð hús úr léttstáli og ALC-einingum, afhent fullbúin.',
    imageAlt: 'Nútímalegt hús með timburklæðningu í ljósaskiptunum',
    title: 'Heimilið þitt bíður.',
    hint: 'Skrunaðu áfram',
  },
}

export default is
