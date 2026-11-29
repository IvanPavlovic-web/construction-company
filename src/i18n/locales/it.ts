import type { Messages } from './en'

const it: Messages = {
  meta: {
    title: 'Okvir · Case prefabbricate in acciaio leggero e pannelli ALC',
    description:
      'Progettiamo, produciamo e montiamo case su struttura in acciaio leggero. Una casa di 300 m² montata in 30 giorni e consegnata chiavi in mano.',
  },
  ui: {
    skip: 'Vai al contenuto',
    menu: 'Menu',
    home: 'Torna su',
    mainNav: 'Navigazione principale',
    footerNav: 'Navigazione a piè di pagina',
    prevModel: 'Modello precedente',
    nextModel: 'Modello successivo',
    language: 'Lingua',
  },
  brand: { descriptor: 'Case prefabbricate', region: 'Sede in Austria, operiamo in tutta l’Austria' },
  nav: ['Chi siamo', 'Cosa costruiamo', 'Modelli', 'Come lavoriamo', 'Materiali', 'Contatti'],
  hero: { lines: ['La tua casa.', 'Più veloce.', 'Migliore.'], cta: 'Scopri di più', catalogLabel: 'Ultimo catalogo', catalogTitle: 'Modelli 2026' },
  about: {
    text: 'Progettiamo, produciamo e montiamo case su struttura in acciaio leggero e pannelli ALC. Ci occupiamo di tutto, dal primo schizzo e dai rendering 3D fino a cucina, bagni e facciata, e ti consegniamo una casa pronta da abitare.',
    cta: 'Come lavoriamo',
    imageAlt: 'Villa moderna con piscina',
  },
  specs: [
    { unit: 'di magnitudo', label: 'Resistenza ai terremoti' },
    { unit: 'm/s', label: 'Resistenza al vento' },
    { unit: 'ore', label: 'Resistenza al fuoco' },
    { unit: 'anni', label: 'Durata della struttura' },
    { unit: 'giorni', label: 'Montaggio di un edificio di 300 m²' },
  ],
  buildings: {
    title: 'Cosa costruiamo.',
    items: [
      { label: 'Ville di lusso e modulari', text: 'Scegli un modello pronto dal catalogo, oppure ne progettiamo uno nuovo, interamente su misura.', alt: 'Villa moderna su due piani' },
      { label: 'Edifici plurifamiliari', text: 'Condomini e residence sulla stessa struttura in acciaio, con tempi di costruzione più brevi.', alt: 'Edificio residenziale con balconi' },
      { label: 'Finiture chiavi in mano', text: 'Pavimenti, cucine su misura, bagni e serramenti. Consegniamo la casa pronta da abitare.', alt: 'Soggiorno arredato' },
    ],
  },
  why: {
    eyebrow: 'Perché noi?',
    text: 'Costruiamo con acciaio zincato e pannelli ALC. Una casa così resiste a terremoti fino a magnitudo 8 e a venti fino a 60 m/s, resiste al fuoco fino a 4 ore e dura fino a 100 anni. Il montaggio è a secco e rapido, e in cantiere non si producono quasi rifiuti.',
    modelsTitle: 'Modelli pronti.',
    modelsNote: 'Pianta e prezzo su richiesta',
    model: 'Modello',
  },
  process: {
    title: 'Come lavoriamo.',
    steps: [
      { title: 'Concept', text: 'Parliamo del tuo terreno, del tuo budget e di come vivi. Da qui nasce la prima proposta per la casa.' },
      { title: 'Progetto e rendering 3D', text: 'Disegniamo piante e facciate e realizziamo una visualizzazione 3D, così vedi la casa prima che inizino i lavori.' },
      { title: 'Preparazione tecnica', text: 'Gli ingegneri sviluppano la struttura e gli elementi vengono prodotti in fabbrica esattamente secondo il tuo progetto.' },
      { title: 'Montaggio', text: 'Gli elementi finiti arrivano in cantiere e vengono assemblati a secco. Montiamo un edificio di 300 m² in 30 giorni.' },
      { title: 'Finiture', text: 'Posiamo i pavimenti e realizziamo cucina, bagni e facciata. Tu ricevi le chiavi e ti trasferisci.' },
    ],
  },
  materials: {
    title: 'Materiali.',
    intro: 'Oltre alla struttura, forniamo e installiamo tutto ciò che serve a una casa, dalla copertura del tetto al rubinetto del bagno.',
    groups: [
      { name: 'Tetti', text: 'Soluzioni complete per tetti a falde e tetti piani, copertura inclusa.', items: ['Tetti a falde', 'Tetti piani', 'Manti di copertura', 'Struttura del tetto in acciaio leggero'] },
      { name: 'Serramenti', text: 'Porte e finestre che sigillano bene e trattengono il calore in casa.', items: ['Porte e finestre in PVC', 'Porte e finestre in alluminio', 'Porte blindate', "Porte d'ingresso isolate termicamente", 'Zanzariere'] },
      { name: 'Facciate e rivestimenti', text: "Scegliamo i rivestimenti esterni in base all'aspetto che desideri e al clima del luogo.", items: ['Lastre in fibrocemento', 'Pannelli sandwich', 'Pannelli in acciaio', 'Pannelli decorativi in PU', 'Pannelli in EPS', 'Pannelli ALC per pareti esterne', 'Pannelli ALC per solai'] },
      { name: 'Pareti e pavimenti', text: 'Rivestimenti interni e pavimenti che si posano rapidamente e richiedono poca manutenzione.', items: ['Pannelli per pareti interne', 'Pannelli per soffitti', 'Laminato', 'Pavimenti SPC', 'Pavimenti impermeabili per bagni'] },
      { name: 'Cucine', text: 'Cucine su misura per il tuo spazio, con il piano di lavoro nel materiale che preferisci.', items: ['Cucine su misura', 'Piani di lavoro in quarzo, acrilico o marmo', 'Lavelli e rubinetti', 'Mobili da cucina'] },
      { name: 'Bagni', text: 'Allestiamo il bagno in modo completo, dalle piastrelle alle pareti alla rubinetteria del lavabo.', items: ['Piastrelle in ceramica', 'Sanitari', 'Box doccia e vasche da bagno', 'Rubinetti e miscelatori'] },
    ],
  },
  construction: {
    eyebrow: 'Struttura',
    text: "Riempiamo le pareti con lana di vetro e lana minerale, così la casa è più calda d'inverno, più piacevole d'estate e più silenziosa. L'acciaio zincato non arrugginisce e le termiti non possono danneggiarlo. Gli elementi arrivano finiti dalla fabbrica e vengono assemblati a secco.",
    imageAlt: "Casa moderna di notte, illuminata dall'interno",
    cardTitle: 'Scarica il catalogo dei modelli',
  },
  contact: {
    title: 'Invia una richiesta.',
    intro: 'Indicaci la località, la superficie indicativa e di cosa hai bisogno. Se hai già uno schizzo o un progetto, menzionalo nel messaggio.',
    regionLabel: 'Sede',
    form: {
      name: 'Nome e cognome',
      email: 'Email',
      phone: 'Telefono',
      location: 'Posizione del terreno',
      locationPlaceholder: 'Città e paese',
      type: 'Cosa costruisci',
      typePlaceholder: 'Seleziona',
      area: 'Superficie indicativa',
      areaPlaceholder: 'es. 180',
      message: 'Messaggio',
      messagePlaceholder: 'Numero di piani, tempistiche, richieste particolari…',
      submit: 'Invia richiesta',
      note: 'Il pulsante apre il tuo programma di posta con la richiesta già compilata.',
      fallback: 'Se il programma di posta non si è aperto, scrivici a',
      subject: 'Richiesta di preventivo',
      modelsGroup: 'Modelli pronti',
    },
    typeOptions: ['Villa', 'Edificio plurifamiliare', 'Residence', 'Progetto su misura'],
    call: {
      title: 'Hai altre domande?',
      text: 'Chiamaci: in una breve conversazione vedremo cosa si può realizzare sul tuo terreno.',
      cta: 'Chiamaci',
    },
  },
  footer: {
    line: 'Case prefabbricate in acciaio leggero e pannelli ALC, chiavi in mano.',
    imageAlt: 'Casa moderna con facciata in legno al crepuscolo',
    title: 'La tua casa ti aspetta.',
    hint: 'Continua a scorrere',
  },
}

export default it
