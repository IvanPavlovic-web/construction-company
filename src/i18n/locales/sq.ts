import type { Messages } from './en'

const sq: Messages = {
  meta: {
    title: 'Okvir · Shtëpi të parafabrikuara me çelik të lehtë dhe panele ALC',
    description:
      'Projektojmë, prodhojmë dhe montojmë shtëpi me strukturë çeliku të lehtë. Një shtëpi 300 m² e montuar për 30 ditë dhe e përfunduar me çelës në dorë.',
  },
  ui: {
    skip: 'Kalo te përmbajtja',
    menu: 'Menyja',
    home: 'Në krye të faqes',
    mainNav: 'Navigimi kryesor',
    footerNav: 'Navigimi në fund të faqes',
    prevModel: 'Modeli i mëparshëm',
    nextModel: 'Modeli tjetër',
    language: 'Gjuha',
  },
  brand: { descriptor: 'Shtëpi të parafabrikuara', region: 'Me seli në Austri, veprojmë në të gjithë Austrinë' },
  nav: ['Rreth nesh', 'Çfarë ndërtojmë', 'Modelet', 'Si punojmë', 'Materialet', 'Kontakt'],
  hero: { lines: ['Shtëpia juaj.', 'Më shpejt.', 'Më mirë.'], cta: 'Mësoni më shumë', catalogLabel: 'Katalogu më i ri', catalogTitle: 'Modelet 2026' },
  about: {
    text: 'Projektojmë, prodhojmë dhe montojmë shtëpi me strukturë çeliku të lehtë dhe panele ALC. Merremi me gjithçka, nga skica e parë dhe pamjet 3D deri te kuzhina, banjat dhe fasada, dhe ju dorëzojmë një shtëpi gati për t’u banuar.',
    cta: 'Si punojmë',
    imageAlt: 'Vilë moderne me pishinë',
  },
  specs: [
    { unit: 'ballë', label: 'Rezistenca ndaj tërmeteve' },
    { unit: 'm/s', label: 'Rezistenca ndaj erës' },
    { unit: 'orë', label: 'Rezistenca ndaj zjarrit' },
    { unit: 'vjet', label: 'Jetëgjatësia e strukturës' },
    { unit: 'ditë', label: 'Montimi i një objekti 300 m²' },
  ],
  buildings: {
    title: 'Çfarë ndërtojmë.',
    items: [
      { label: 'Vila luksoze dhe modulare', text: 'Zgjidhni një model të gatshëm nga katalogu ose projektojmë një të ri, plotësisht sipas nevojave tuaja.', alt: 'Vilë moderne dykatëshe' },
      { label: 'Ndërtesa banimi shumëfamiljare', text: 'Ndërtesa banimi dhe apartamentesh mbi të njëjtën strukturë çeliku, me afat më të shkurtër ndërtimi.', alt: 'Ndërtesë banimi me ballkone' },
      { label: 'Rregullim me çelës në dorë', text: 'Dysheme, kuzhina me porosi, banja, dyer dhe dritare. Shtëpinë e dorëzojmë gati për t’u banuar.', alt: 'Dhomë ndenjjeje e mobiluar' },
    ],
  },
  why: {
    eyebrow: 'Pse ne?',
    text: 'Ndërtojmë me çelik të galvanizuar dhe panele ALC. Një shtëpi e tillë përballon tërmete deri në 8 ballë dhe erëra deri në 60 m/s, i reziston zjarrit deri në 4 orë dhe zgjat deri në 100 vjet. Montimi është i thatë dhe i shpejtë, dhe në kantier pothuajse nuk ka mbetje.',
    modelsTitle: 'Modele të gatshme.',
    modelsNote: 'Planimetria dhe çmimi sipas kërkesës',
    model: 'Modeli',
  },
  process: {
    title: 'Si punojmë.',
    steps: [
      { title: 'Koncepti', text: 'Flasim për truallin, buxhetin dhe mënyrën si jetoni. Prej këtej lind propozimi i parë për shtëpinë.' },
      { title: 'Projekti dhe pamjet 3D', text: 'Vizatojmë planimetritë dhe fasadat dhe krijojmë një vizualizim 3D, që ta shihni shtëpinë para se të nisë ndërtimi.' },
      { title: 'Përgatitja teknike', text: 'Inxhinierët përpunojnë strukturën, ndërsa elementet prodhohen në fabrikë saktësisht sipas projektit tuaj.' },
      { title: 'Montimi', text: 'Elementet e gatshme mbërrijnë në vend dhe montohen me metodë të thatë. Një objekt 300 m² e montojmë për 30 ditë.' },
      { title: 'Rregullimi', text: 'Shtrojmë dyshemetë, vendosim kuzhinën, banjat dhe fasadën. Ju merrni çelësin dhe hyni në shtëpi.' },
    ],
  },
  materials: {
    title: 'Materialet.',
    intro: 'Përveç strukturës, furnizojmë dhe instalojmë gjithçka që i nevojitet një shtëpie, nga mbulesa e çatisë deri te rubineti në banjë.',
    groups: [
      { name: 'Çatitë', text: 'Zgjidhje të plota për çati të pjerrëta dhe të sheshta, së bashku me mbulesën.', items: ['Çati të pjerrëta', 'Çati të sheshta', 'Mbulesa çatie', 'Strukturë çatie me çelik të lehtë'] },
      { name: 'Dyer dhe dritare', text: 'Dyer dhe dritare që izolojnë mirë dhe e mbajnë ngrohtësinë brenda shtëpisë.', items: ['Dyer dhe dritare PVC', 'Dyer dhe dritare alumini', 'Dyer hyrëse të blinduara', 'Dyer hyrëse me izolim termik', 'Rrjeta kundër insekteve'] },
      { name: 'Fasada dhe veshje', text: 'Veshjet e jashtme i zgjedhim sipas pamjes që dëshironi dhe klimës ku ndodhet shtëpia.', items: ['Pllaka fibroçimentoje', 'Panele sanduiç', 'Panele çeliku', 'Panele dekorative PU', 'Panele EPS', 'Panele ALC për muret e jashtme', 'Panele ALC për soletat'] },
      { name: 'Muret dhe dyshemetë', text: 'Veshje të brendshme dhe dysheme që vendosen shpejt dhe mirëmbahen lehtë.', items: ['Panele muri të brendshme', 'Panele tavani', 'Laminat', 'Dysheme SPC', 'Dysheme të papërshkueshme nga uji për banjat'] },
      { name: 'Kuzhinat', text: 'Kuzhina sipas përmasave të hapësirës, me banak nga materiali që zgjidhni.', items: ['Kuzhina me porosi', 'Banakë kuarci, akrili ose mermeri', 'Lavamanë dhe rubinetë', 'Dollapë kuzhine'] },
      { name: 'Banjat', text: 'E pajisim banjën plotësisht, nga pllakat në mur deri te rubineti i lavamanit.', items: ['Pllaka qeramike', 'Pajisje sanitare', 'Kabina dushi dhe vaska', 'Rubinetë dhe aksesorë'] },
    ],
  },
  construction: {
    eyebrow: 'Struktura',
    text: 'Muret i mbushim me lesh xhami dhe lesh mineral, ndaj shtëpia është më e ngrohtë në dimër, më e këndshme në verë dhe më e qetë. Çeliku i galvanizuar nuk ndryshket dhe termitet nuk mund ta dëmtojnë. Elementet vijnë të gatshme nga fabrika dhe montohen me metodë të thatë.',
    imageAlt: 'Shtëpi moderne natën, e ndriçuar nga brenda',
    cardTitle: 'Shkarkoni katalogun e modeleve',
  },
  contact: {
    title: 'Dërgoni një kërkesë.',
    intro: 'Shkruani vendndodhjen, sipërfaqen e përafërt dhe çfarë ju nevojitet. Nëse keni tashmë një skicë ose projekt, përmendeni në mesazh.',
    regionLabel: 'Selia',
    form: {
      name: 'Emri dhe mbiemri',
      email: 'Email',
      phone: 'Telefoni',
      location: 'Vendndodhja e truallit',
      locationPlaceholder: 'Qyteti dhe shteti',
      type: 'Çfarë ndërtoni',
      typePlaceholder: 'Zgjidhni',
      area: 'Sipërfaqja e përafërt',
      areaPlaceholder: 'p.sh. 180',
      message: 'Mesazhi',
      messagePlaceholder: 'Numri i kateve, afati, dëshira të veçanta…',
      submit: 'Dërgoni kërkesën',
      note: 'Butoni hap programin tuaj të emailit me kërkesën të plotësuar.',
      fallback: 'Nëse programi i emailit nuk u hap, na shkruani në',
      subject: 'Kërkesë për ofertë',
      modelsGroup: 'Modele të gatshme',
    },
    typeOptions: ['Vilë', 'Ndërtesë shumëfamiljare', 'Ndërtesë apartamentesh', 'Projekt me porosi'],
    call: {
      title: 'Keni pyetje të tjera?',
      text: 'Na telefononi dhe në një bisedë të shkurtër do të shohim çfarë mund të bëhet në truallin tuaj.',
      cta: 'Na telefononi',
    },
  },
  footer: {
    line: 'Shtëpi të parafabrikuara me çelik të lehtë dhe panele ALC, me çelës në dorë.',
    imageAlt: 'Shtëpi moderne me fasadë druri në muzg',
    title: 'Shtëpia juaj ju pret.',
    hint: 'Vazhdoni poshtë',
  },
}

export default sq
