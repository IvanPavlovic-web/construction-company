import type { Messages } from './en'

const ga: Messages = {
  meta: {
    title: 'Okvir · Tithe réamhdhéanta as cruach éadrom agus painéil ALC',
    description:
      'Dearaimid, déanaimid agus cóimeálaimid tithe ar fhráma cruach éadrom. Teach 300 m² cóimeáilte i 30 lá agus críochnaithe go hiomlán.',
  },
  ui: {
    skip: 'Téigh chuig an ábhar',
    menu: 'Roghchlár',
    home: 'Barr an leathanaigh',
    mainNav: 'Príomh-nascleanúint',
    footerNav: 'Nascleanúint sa bhuntásc',
    prevModel: 'An tsamhail roimhe seo',
    nextModel: 'An chéad tsamhail eile',
    language: 'Teanga',
  },
  brand: { descriptor: 'Tithe réamhdhéanta', region: 'Lonnaithe san Ostair, ag obair ar fud na hOstaire' },
  nav: ['Fúinn', 'A dtógaimid', 'Samhlacha', 'Conas a oibrímid', 'Ábhair', 'Teagmháil'],
  hero: { lines: ['Do bhaile.', 'Níos tapúla.', 'Níos fearr.'], cta: 'Tuilleadh eolais', catalogLabel: 'An catalóg is déanaí', catalogTitle: 'Samhlacha 2026' },
  about: {
    text: 'Dearaimid, déanaimid agus cóimeálaimid tithe ar fhráma cruach éadrom le painéil ALC. Déanaimid gach rud, ón gcéad sceitse agus na híomhánna 3D go dtí an chistin, na seomraí folctha agus aghaidh an tí, agus tugaimid teach duit atá réidh le bogadh isteach ann.',
    cta: 'Conas a oibrímid',
    imageAlt: 'Villa nua-aimseartha le linn snámha',
  },
  specs: [
    { unit: 'Richter', label: 'Friotaíocht ar chrith talún' },
    { unit: 'm/s', label: 'Friotaíocht ar ghaoth' },
    { unit: 'uair an chloig', label: 'Friotaíocht ar dhóiteán' },
    { unit: 'bliain', label: 'Saolré an fhráma' },
    { unit: 'lá', label: 'Cóimeáil foirgnimh 300 m²' },
  ],
  buildings: {
    title: 'A dtógaimid.',
    items: [
      { label: 'Villaí só agus modúlacha', text: 'Roghnaigh samhail réamhdhéanta ón gcatalóg, nó dearfaimid ceann nua duit, go hiomlán de réir do riachtanas.', alt: 'Villa nua-aimseartha dhá stór' },
      { label: 'Foirgnimh chónaithe ilaonaid', text: 'Foirgnimh chónaithe agus árasán ar an bhfráma cruach céanna, le tréimhse tógála níos giorra.', alt: 'Foirgneamh cónaithe le balcóiní' },
      { label: 'Críochnú istigh go hiomlán', text: 'Urláir, cistineacha saincheaptha, seomraí folctha, fuinneoga agus doirse. Tugaimid an teach duit réidh le bogadh isteach ann.', alt: 'Seomra suí feistithe' },
    ],
  },
  why: {
    eyebrow: 'Cén fáth sinne?',
    text: 'Tógaimid le cruach ghalbhánaithe agus painéil ALC. Seasann teach mar sin crith talún suas le 8 ar scála Richter agus gaoth suas le 60 m/s, seasann sé in aghaidh tine ar feadh suas le 4 uair an chloig agus maireann sé suas le 100 bliain. Tá an chóimeáil tirim agus tapa, agus is beag dramhaíl a bhíonn ar an láithreán.',
    modelsTitle: 'Samhlacha réamhdhéanta.',
    modelsNote: 'Plean urláir agus praghas ar iarratas',
    model: 'Samhail',
  },
  process: {
    title: 'Conas a oibrímid.',
    steps: [
      { title: 'Coincheap', text: 'Labhraímid faoi do shuíomh, do bhuiséad agus faoin gcaoi a mhaireann tú. As sin a thagann an chéad mholadh don teach.' },
      { title: 'Dearadh agus íomhá 3D', text: 'Tarraingímid na pleananna urláir agus na haghaidheanna agus cruthaímid léirshamhlú 3D, ionas go bhfeicfidh tú an teach sula dtosaíonn an tógáil.' },
      { title: 'Ullmhúchán teicniúil', text: 'Oibríonn innealtóirí an struchtúr amach, agus déantar na heilimintí sa mhonarcha go díreach de réir do dhearaidh.' },
      { title: 'Cóimeáil', text: 'Tagann na heilimintí críochnaithe chuig an suíomh agus cuirtear le chéile iad le modh tirim. Cóimeálaimid foirgneamh 300 m² i 30 lá.' },
      { title: 'Críochnú', text: 'Leagaimid na hurláir agus cuirimid isteach an chistin, na seomraí folctha agus aghaidh an tí. Faigheann tusa an eochair agus bogann tú isteach.' },
    ],
  },
  materials: {
    title: 'Ábhair.',
    intro: 'Chomh maith leis an bhfráma, soláthraímid agus suiteálaimid gach rud a theastaíonn ó theach, ó chlúdach an dín go dtí an sconna sa seomra folctha.',
    groups: [
      { name: 'Díonta', text: 'Réitigh iomlána do dhíonta claonta agus do dhíonta cothroma, an clúdach san áireamh.', items: ['Díonta claonta', 'Díonta cothroma', 'Clúdaigh dín', 'Struchtúr dín as cruach éadrom'] },
      { name: 'Fuinneoga agus doirse', text: 'Fuinneoga agus doirse a shéalaíonn go maith agus a choinníonn an teas istigh.', items: ['Fuinneoga agus doirse PVC', 'Fuinneoga agus doirse alúmanaim', 'Doirse tosaigh slándála', 'Doirse tosaigh inslithe', 'Scáileáin feithidí'] },
      { name: 'Aghaidheanna agus cumhdaigh', text: 'Roghnaímid an cumhdach seachtrach de réir an chuma atá uait agus aeráid an cheantair.', items: ['Cláir snáithínstroighne', 'Painéil cheapaire', 'Painéil chruach', 'Painéil mhaisiúla PU', 'Painéil EPS', 'Painéil ALC do bhallaí seachtracha', 'Painéil ALC d’urláir idirstóir'] },
      { name: 'Ballaí agus urláir', text: 'Cumhdaigh istigh agus urláir atá tapa le suiteáil agus éasca le cothabháil.', items: ['Painéil bhalla istigh', 'Painéil síleála', 'Urlár lannaithe', 'Urláir SPC', 'Urláir uiscedhíonacha do sheomraí folctha'] },
      { name: 'Cistineacha', text: 'Cistineacha a oireann don spás, le barr oibre as an ábhar is rogha leat.', items: ['Cistineacha saincheaptha', 'Barra oibre as grianchloch, aicrileach nó marmar', 'Doirtil agus sconnaí', 'Cófraí cistine'] },
      { name: 'Seomraí folctha', text: 'Feistímid an seomra folctha go hiomlán, ó na tíleanna ar an mballa go dtí an sconna ag an mbáisín.', items: ['Tíleanna ceirmeacha', 'Earraí sláintíochta', 'Cábáin chithfholctha agus folcadáin', 'Sconnaí agus feistis'] },
    ],
  },
  construction: {
    eyebrow: 'Struchtúr',
    text: 'Líonaimid na ballaí le holann ghloine agus olann mhianrach, ionas go mbíonn an teach níos teo sa gheimhreadh, níos compordaí sa samhradh agus níos ciúine. Ní mheirgíonn cruach ghalbhánaithe agus ní féidir le teirmítí dochar a dhéanamh di. Tagann na heilimintí críochnaithe ón monarcha agus cuirtear le chéile iad le modh tirim.',
    imageAlt: 'Teach nua-aimseartha istoíche, soilsithe ón taobh istigh',
    cardTitle: 'Íoslódáil catalóg na samhlacha',
  },
  contact: {
    title: 'Seol fiosrúchán.',
    intro: 'Inis dúinn an suíomh, an t-achar garbh agus a bhfuil uait. Má tá sceitse nó dearadh agat cheana, luaigh é sa teachtaireacht.',
    regionLabel: 'Suíomh',
    form: {
      name: 'Ainm iomlán',
      email: 'Ríomhphost',
      phone: 'Fón',
      location: 'Suíomh an phlota',
      locationPlaceholder: 'Baile agus tír',
      type: 'Cad atá á thógáil agat',
      typePlaceholder: 'Roghnaigh',
      area: 'Achar garbh',
      areaPlaceholder: 'm.sh. 180',
      message: 'Teachtaireacht',
      messagePlaceholder: 'Líon na n-urlár, amlíne, iarratais speisialta…',
      submit: 'Seol fiosrúchán',
      note: 'Osclaíonn an cnaipe do ríomhchlár ríomhphoist leis an bhfiosrúchán líonta isteach cheana.',
      fallback: 'Mura n-osclaíonn do ríomhchlár ríomhphoist, scríobh chugainn ag',
      subject: 'Iarratas ar luachan',
      modelsGroup: 'Samhlacha réamhdhéanta',
    },
    typeOptions: ['Villa', 'Foirgneamh ilaonaid', 'Bloc árasán', 'Tionscadal saincheaptha'],
    call: {
      title: 'Tuilleadh ceisteanna?',
      text: 'Glaoigh orainn agus i gcomhrá gearr feicfimid cad is féidir a dhéanamh ar do shuíomh.',
      cta: 'Glaoigh orainn',
    },
  },
  footer: {
    line: 'Tithe réamhdhéanta as cruach éadrom agus painéil ALC, críochnaithe go hiomlán.',
    imageAlt: 'Teach nua-aimseartha le haghaidh adhmaid le clapsholas',
    title: 'Tá do bhaile ag fanacht.',
    hint: 'Lean ort ag scrollú',
  },
}

export default ga
