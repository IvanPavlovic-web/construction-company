import type { Messages } from './en'

const ro: Messages = {
  meta: {
    title: 'Okvir · Case prefabricate din oțel ușor și panouri ALC',
    description:
      'Proiectăm, producem și montăm case pe structură din oțel ușor. O casă de 300 m² montată în 30 de zile și finisată la cheie.',
  },
  ui: {
    skip: 'Salt la conținut',
    menu: 'Meniu',
    home: 'Începutul paginii',
    mainNav: 'Navigare principală',
    footerNav: 'Navigare în subsol',
    prevModel: 'Modelul anterior',
    nextModel: 'Modelul următor',
    language: 'Limbă',
  },
  brand: { descriptor: 'Case prefabricate', region: 'Cu sediul în Austria, activăm în toată Austria' },
  nav: ['Despre noi', 'Ce construim', 'Modele', 'Cum lucrăm', 'Materiale', 'Contact'],
  hero: { lines: ['Casa ta.', 'Mai repede.', 'Mai bine.'], cta: 'Află mai multe', catalogLabel: 'Cel mai nou catalog', catalogTitle: 'Modele 2026' },
  about: {
    text: 'Proiectăm, producem și montăm case pe structură din oțel ușor și panouri ALC. Ne ocupăm de tot, de la prima schiță și randările 3D până la bucătărie, băi și fațadă, și îți predăm o casă gata de locuit.',
    cta: 'Cum lucrăm',
    imageAlt: 'Vilă modernă cu piscină',
  },
  specs: [
    { unit: 'grade', label: 'Rezistență la cutremure' },
    { unit: 'm/s', label: 'Rezistență la vânt' },
    { unit: 'ore', label: 'Rezistență la foc' },
    { unit: 'ani', label: 'Durata de viață a structurii' },
    { unit: 'zile', label: 'Montajul unei clădiri de 300 m²' },
  ],
  buildings: {
    title: 'Ce construim.',
    items: [
      { label: 'Vile de lux și modulare', text: 'Alegi un model gata făcut din catalog sau proiectăm unul nou, complet pe măsura ta.', alt: 'Vilă modernă cu etaj' },
      { label: 'Clădiri rezidențiale colective', text: 'Clădiri de locuințe și de apartamente pe aceeași structură din oțel, cu termen de execuție mai scurt.', alt: 'Clădire de locuințe cu balcoane' },
      { label: 'Amenajare la cheie', text: 'Pardoseli, bucătării la comandă, băi, uși și ferestre. Predăm casa gata de locuit.', alt: 'Living mobilat' },
    ],
  },
  why: {
    eyebrow: 'De ce noi?',
    text: 'Construim din oțel zincat și panouri ALC. O astfel de casă rezistă la cutremure de până la 8 grade și la vânt de până la 60 m/s, rezistă la foc până la 4 ore și durează până la 100 de ani. Montajul este uscat și rapid, iar pe șantier aproape că nu rămân deșeuri.',
    modelsTitle: 'Modele gata făcute.',
    modelsNote: 'Plan și preț la cerere',
    model: 'Model',
  },
  process: {
    title: 'Cum lucrăm.',
    steps: [
      { title: 'Concept', text: 'Discutăm despre teren, buget și felul în care trăiești. Din asta se naște prima propunere de casă.' },
      { title: 'Proiect și randare 3D', text: 'Desenăm planurile și fațadele și realizăm o vizualizare 3D, astfel încât să vezi casa înainte să înceapă construcția.' },
      { title: 'Pregătire tehnică', text: 'Inginerii dezvoltă structura, iar elementele sunt produse în fabrică exact după proiectul tău.' },
      { title: 'Montaj', text: 'Elementele finite ajung pe amplasament și se asamblează prin metoda uscată. Montăm o clădire de 300 m² în 30 de zile.' },
      { title: 'Finisaje', text: 'Montăm pardoselile, bucătăria, băile și fațada. Tu primești cheia și te muți.' },
    ],
  },
  materials: {
    title: 'Materiale.',
    intro: 'Pe lângă structură, livrăm și montăm tot ce îi trebuie unei case, de la învelitoarea acoperișului până la robinetul din baie.',
    groups: [
      { name: 'Acoperișuri', text: 'Soluții complete pentru acoperișuri înclinate și acoperișuri terasă, inclusiv învelitoarea.', items: ['Acoperișuri înclinate', 'Acoperișuri terasă', 'Învelitori', 'Structură de acoperiș din oțel ușor'] },
      { name: 'Tâmplărie', text: 'Ferestre și uși care etanșează bine și păstrează căldura în casă.', items: ['Ferestre și uși din PVC', 'Ferestre și uși din aluminiu', 'Uși de intrare de siguranță', 'Uși de intrare termoizolante', 'Plase împotriva insectelor'] },
      { name: 'Fațade și placări', text: 'Alegem placarea exterioară în funcție de aspectul dorit și de clima în care se află casa.', items: ['Plăci din fibrociment', 'Panouri sandwich', 'Panouri din oțel', 'Panouri decorative PU', 'Panouri EPS', 'Panouri ALC pentru pereți exteriori', 'Panouri ALC pentru planșee'] },
      { name: 'Pereți și pardoseli', text: 'Placări interioare și pardoseli care se montează rapid și se întrețin ușor.', items: ['Panouri de perete interioare', 'Panouri de tavan', 'Parchet laminat', 'Pardoseli SPC', 'Pardoseli impermeabile pentru băi'] },
      { name: 'Bucătării', text: 'Bucătării pe măsura spațiului, cu blat din materialul pe care îl alegi.', items: ['Bucătării la comandă', 'Blaturi din cuarț, acril sau marmură', 'Chiuvete și baterii', 'Corpuri de bucătărie'] },
      { name: 'Băi', text: 'Echipăm baia complet, de la faianța de pe perete până la bateria de la lavoar.', items: ['Plăci ceramice', 'Obiecte sanitare', 'Cabine de duș și căzi', 'Robinete și baterii'] },
    ],
  },
  construction: {
    eyebrow: 'Structură',
    text: 'Umplem pereții cu vată de sticlă și vată minerală, așa că locuința este mai caldă iarna, mai plăcută vara și mai liniștită. Oțelul zincat nu ruginește, iar termitele nu îl pot afecta. Elementele sosesc finite din fabrică și se asamblează prin metoda uscată.',
    imageAlt: 'Casă modernă noaptea, luminată din interior',
    cardTitle: 'Descarcă catalogul de modele',
  },
  contact: {
    title: 'Trimite o cerere.',
    intro: 'Scrie-ne locația, suprafața aproximativă și ce îți trebuie. Dacă ai deja o schiță sau un proiect, menționează asta în mesaj.',
    regionLabel: 'Sediu',
    form: {
      name: 'Nume și prenume',
      email: 'E-mail',
      phone: 'Telefon',
      location: 'Locația terenului',
      locationPlaceholder: 'Oraș și țară',
      type: 'Ce construiești',
      typePlaceholder: 'Alege',
      area: 'Suprafață aproximativă',
      areaPlaceholder: 'ex. 180',
      message: 'Mesaj',
      messagePlaceholder: 'Număr de etaje, termen, cerințe speciale…',
      submit: 'Trimite cererea',
      note: 'Butonul deschide programul tău de e-mail cu cererea deja completată.',
      fallback: 'Dacă programul de e-mail nu s-a deschis, scrie-ne la',
      subject: 'Cerere de ofertă',
      modelsGroup: 'Modele gata făcute',
    },
    typeOptions: ['Vilă', 'Clădire rezidențială colectivă', 'Bloc de apartamente', 'Proiect personalizat'],
    call: {
      title: 'Mai ai întrebări?',
      text: 'Sună-ne și, într-o scurtă discuție, vedem ce se poate face pe terenul tău.',
      cta: 'Sună-ne',
    },
  },
  footer: {
    line: 'Case prefabricate din oțel ușor și panouri ALC, la cheie.',
    imageAlt: 'Casă modernă cu fațadă din lemn la apus',
    title: 'Casa ta te așteaptă.',
    hint: 'Derulează în continuare',
  },
}

export default ro
