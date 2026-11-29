import type { Messages } from './en'

const sv: Messages = {
  meta: {
    title: 'Okvir · Prefabricerade hus i lättstål och ALC-paneler',
    description:
      'Vi ritar, tillverkar och monterar hus med stomme i lättstål. Ett hus på 300 m² monterat på 30 dagar och färdigställt nyckelfärdigt.',
  },
  ui: {
    skip: 'Hoppa till innehållet',
    menu: 'Meny',
    home: 'Till toppen',
    mainNav: 'Huvudnavigering',
    footerNav: 'Navigering i sidfoten',
    prevModel: 'Föregående modell',
    nextModel: 'Nästa modell',
    language: 'Språk',
  },
  brand: { descriptor: 'Prefabricerade hus', region: 'Säte i Österrike, verksamma i hela Österrike' },
  nav: ['Om oss', 'Vad vi bygger', 'Modeller', 'Så arbetar vi', 'Material', 'Kontakt'],
  hero: { lines: ['Ditt hem.', 'Snabbare.', 'Bättre.'], cta: 'Läs mer', catalogLabel: 'Senaste katalogen', catalogTitle: 'Modeller 2026' },
  about: {
    text: 'Vi ritar, tillverkar och monterar hus med stomme i lättstål och ALC-paneler. Vi sköter allt, från första skissen och 3D-visualiseringen till kök, badrum och fasad, och lämnar över ett hus som är klart att flytta in i.',
    cta: 'Så arbetar vi',
    imageAlt: 'Modern villa med pool',
  },
  specs: [
    { unit: 'magnitud', label: 'Jordbävningstålighet' },
    { unit: 'm/s', label: 'Vindtålighet' },
    { unit: 'timmar', label: 'Brandmotstånd' },
    { unit: 'år', label: 'Stommens livslängd' },
    { unit: 'dagar', label: 'Montering av en byggnad på 300 m²' },
  ],
  buildings: {
    title: 'Vad vi bygger.',
    items: [
      { label: 'Lyxiga och modulära villor', text: 'Välj en färdig modell ur katalogen, eller låt oss rita en ny, helt efter dina önskemål.', alt: 'Modern villa i två plan' },
      { label: 'Flerbostadshus', text: 'Bostads- och lägenhetshus på samma stålstomme, med kortare byggtid.', alt: 'Bostadshus med balkonger' },
      { label: 'Nyckelfärdig inredning', text: 'Golv, måttbeställda kök, badrum, fönster och dörrar. Vi lämnar över huset inflyttningsklart.', alt: 'Inrett vardagsrum' },
    ],
  },
  why: {
    eyebrow: 'Varför vi?',
    text: 'Vi bygger med galvaniserat stål och ALC-paneler. Ett sådant hus klarar jordbävningar upp till magnitud 8 och vind upp till 60 m/s, står emot brand i upp till 4 timmar och håller i upp till 100 år. Monteringen är torr och snabb, och det blir nästan inget avfall på byggplatsen.',
    modelsTitle: 'Färdiga modeller.',
    modelsNote: 'Planritning och pris på förfrågan',
    model: 'Modell',
  },
  process: {
    title: 'Så arbetar vi.',
    steps: [
      { title: 'Koncept', text: 'Vi pratar om din tomt, din budget och hur du lever. Ur det växer det första förslaget till huset fram.' },
      { title: 'Projektering och 3D-visualisering', text: 'Vi ritar planlösningar och fasader och tar fram en 3D-visualisering, så att du ser huset innan bygget börjar.' },
      { title: 'Teknisk förberedelse', text: 'Ingenjörer tar fram konstruktionen och elementen tillverkas i fabrik exakt enligt ditt projekt.' },
      { title: 'Montering', text: 'De färdiga elementen levereras till platsen och monteras med torr byggteknik. En byggnad på 300 m² monterar vi på 30 dagar.' },
      { title: 'Färdigställande', text: 'Vi lägger golv och monterar kök, badrum och fasad. Du får nyckeln och flyttar in.' },
    ],
  },
  materials: {
    title: 'Material.',
    intro: 'Utöver stommen levererar och monterar vi allt ett hus behöver, från taktäckningen till kranen i badrummet.',
    groups: [
      { name: 'Tak', text: 'Kompletta lösningar för lutande och platta tak, inklusive taktäckning.', items: ['Lutande tak', 'Platta tak', 'Taktäckning', 'Takstomme i lättstål'] },
      { name: 'Fönster och dörrar', text: 'Fönster och dörrar som tätar väl och håller kvar värmen.', items: ['PVC-fönster och -dörrar', 'Aluminiumfönster och -dörrar', 'Säkerhetsdörrar', 'Isolerade ytterdörrar', 'Insektsnät'] },
      { name: 'Fasader och beklädnad', text: 'Vi väljer fasadbeklädnad efter det uttryck du vill ha och klimatet där huset står.', items: ['Fibercementskivor', 'Sandwichpaneler', 'Stålpaneler', 'Dekorativa PU-paneler', 'EPS-paneler', 'ALC-paneler för ytterväggar', 'ALC-paneler för bjälklag'] },
      { name: 'Väggar och golv', text: 'Invändig beklädnad och golv som går snabbt att montera och är lätta att sköta.', items: ['Invändiga väggpaneler', 'Takpaneler', 'Laminatgolv', 'SPC-golv', 'Vattentäta golv för badrum'] },
      { name: 'Kök', text: 'Kök anpassade efter rummet, med bänkskiva i det material du väljer.', items: ['Måttbeställda kök', 'Bänkskivor i kvarts, akryl eller marmor', 'Diskhoar och blandare', 'Köksskåp'] },
      { name: 'Badrum', text: 'Vi utrustar badrummet helt, från väggkaklet till blandaren vid handfatet.', items: ['Kakel och klinker', 'Sanitetsporslin', 'Duschkabiner och badkar', 'Kranar och blandare'] },
    ],
  },
  construction: {
    eyebrow: 'Stomme',
    text: 'Vi fyller väggarna med glasull och mineralull, så att huset blir varmare på vintern, svalare på sommaren och tystare. Galvaniserat stål rostar inte och termiter kan inte skada det. Elementen kommer färdiga från fabriken och monteras med torr byggteknik.',
    imageAlt: 'Modernt hus på natten, upplyst inifrån',
    cardTitle: 'Ladda ner modellkatalogen',
  },
  contact: {
    title: 'Skicka en förfrågan.',
    intro: 'Berätta var tomten ligger, ungefärlig yta och vad du behöver. Om du redan har en skiss eller ett projekt, nämn det i meddelandet.',
    regionLabel: 'Säte',
    form: {
      name: 'För- och efternamn',
      email: 'E-post',
      phone: 'Telefon',
      location: 'Tomtens läge',
      locationPlaceholder: 'Stad och land',
      type: 'Vad bygger du',
      typePlaceholder: 'Välj',
      area: 'Ungefärlig yta',
      areaPlaceholder: 't.ex. 180',
      message: 'Meddelande',
      messagePlaceholder: 'Antal våningar, tidplan, särskilda önskemål…',
      submit: 'Skicka förfrågan',
      note: 'Knappen öppnar ditt e-postprogram med förfrågan redan ifylld.',
      fallback: 'Om ditt e-postprogram inte öppnades, skriv till oss på',
      subject: 'Offertförfrågan',
      modelsGroup: 'Färdiga modeller',
    },
    typeOptions: ['Villa', 'Flerbostadshus', 'Lägenhetshus', 'Skräddarsytt projekt'],
    call: {
      title: 'Fler frågor?',
      text: 'Ring oss, så tar vi i ett kort samtal reda på vad som går att göra på din tomt.',
      cta: 'Ring oss',
    },
  },
  footer: {
    line: 'Prefabricerade hus i lättstål och ALC-paneler, nyckelfärdiga.',
    imageAlt: 'Modernt hus med träfasad i skymningen',
    title: 'Ditt hem väntar.',
    hint: 'Fortsätt scrolla',
  },
}

export default sv
