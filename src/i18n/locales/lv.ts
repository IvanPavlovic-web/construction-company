import type { Messages } from './en'

const lv: Messages = {
  meta: {
    title: 'Okvir · Saliekamās mājas no vieglā tērauda un ALC paneļiem',
    description:
      'Projektējam, ražojam un montējam mājas ar vieglā tērauda nesošo karkasu. 300 m² māja samontēta 30 dienās un nodota pilnā gatavībā.',
  },
  ui: {
    skip: 'Pāriet uz saturu',
    menu: 'Izvēlne',
    home: 'Uz lapas sākumu',
    mainNav: 'Galvenā navigācija',
    footerNav: 'Kājenes navigācija',
    prevModel: 'Iepriekšējais modelis',
    nextModel: 'Nākamais modelis',
    language: 'Valoda',
  },
  brand: { descriptor: 'Saliekamās mājas', region: 'Atrodamies Austrijā, strādājam visā Austrijā' },
  nav: ['Par mums', 'Ko būvējam', 'Modeļi', 'Kā strādājam', 'Materiāli', 'Kontakti'],
  hero: { lines: ['Jūsu māja.', 'Ātrāk.', 'Labāk.'], cta: 'Uzzināt vairāk', catalogLabel: 'Jaunākais katalogs', catalogTitle: 'Modeļi 2026' },
  about: {
    text: 'Projektējam, ražojam un montējam mājas ar vieglā tērauda karkasu un ALC paneļiem. Mēs parūpējamies par visu, sākot no pirmās skices un 3D vizualizācijas līdz virtuvei, vannas istabām un fasādei, un nododam jums māju, kurā var uzreiz ievākties.',
    cta: 'Kā strādājam',
    imageAlt: 'Moderna villa ar baseinu',
  },
  specs: [
    { unit: 'balles', label: 'Seismiskā noturība' },
    { unit: 'm/s', label: 'Vēja noturība' },
    { unit: 'stundas', label: 'Ugunsizturība' },
    { unit: 'gadi', label: 'Karkasa kalpošanas laiks' },
    { unit: 'dienas', label: '300 m² ēkas montāža' },
  ],
  buildings: {
    title: 'Ko būvējam.',
    items: [
      { label: 'Luksusa un moduļu villas', text: 'Izvēlieties gatavu modeli no kataloga, vai arī mēs izstrādāsim jaunu, pilnībā pēc jūsu vēlmēm.', alt: 'Divstāvu moderna villa' },
      { label: 'Daudzdzīvokļu ēkas', text: 'Dzīvojamās un apartamentu ēkas uz tā paša tērauda karkasa ar īsāku būvniecības laiku.', alt: 'Dzīvojamā ēka ar balkoniem' },
      { label: 'Iekšdarbi pilnā gatavībā', text: 'Grīdas, virtuves pēc pasūtījuma, vannas istabas, logi un durvis. Māju nododam gatavu ievākšanai.', alt: 'Iekārtota dzīvojamā istaba' },
    ],
  },
  why: {
    eyebrow: 'Kāpēc mēs?',
    text: 'Mēs būvējam no cinkota tērauda un ALC paneļiem. Šāda māja iztur līdz 8 ballēm stipru zemestrīci un vēju līdz 60 m/s, pretojas ugunij līdz 4 stundām un kalpo līdz 100 gadiem. Montāža ir sausa un ātra, un būvlaukumā gandrīz nerodas atkritumi.',
    modelsTitle: 'Gatavi modeļi.',
    modelsNote: 'Plānojums un cena pēc pieprasījuma',
    model: 'Modelis',
  },
  process: {
    title: 'Kā strādājam.',
    steps: [
      { title: 'Koncepcija', text: 'Mēs runājam par jūsu zemesgabalu, budžetu un to, kā jūs dzīvojat. No tā top pirmais mājas priekšlikums.' },
      { title: 'Projekts un 3D vizualizācija', text: 'Zīmējam plānus un fasādes un veidojam 3D vizualizāciju, lai jūs redzētu māju vēl pirms būvniecības sākuma.' },
      { title: 'Tehniskā sagatavošana', text: 'Inženieri izstrādā konstrukciju, un elementi tiek izgatavoti rūpnīcā precīzi pēc jūsu projekta.' },
      { title: 'Montāža', text: 'Gatavie elementi tiek piegādāti uz vietas un salikti ar sauso metodi. 300 m² ēku samontējam 30 dienās.' },
      { title: 'Apdare', text: 'Ieklājam grīdas, uzstādām virtuvi, vannas istabas un fasādi. Jūs saņemat atslēgu un ievācaties.' },
    ],
  },
  materials: {
    title: 'Materiāli.',
    intro: 'Papildus karkasam mēs piegādājam un uzstādām visu, kas mājai nepieciešams, sākot no jumta seguma līdz jaucējkrānam vannas istabā.',
    groups: [
      { name: 'Jumti', text: 'Pilnīgi risinājumi slīpajiem un plakanajiem jumtiem, ieskaitot jumta segumu.', items: ['Slīpie jumti', 'Plakanie jumti', 'Jumta segumi', 'Vieglā tērauda jumta konstrukcija'] },
      { name: 'Logi un durvis', text: 'Logi un durvis, kas labi noblīvē un saglabā siltumu mājā.', items: ['PVC logi un durvis', 'Alumīnija logi un durvis', 'Drošības ārdurvis', 'Siltinātas ārdurvis', 'Kukaiņu sietiņi'] },
      { name: 'Fasādes un apdare', text: 'Ārējo apdari izvēlamies atbilstoši vēlamajam izskatam un klimatam, kurā atrodas māja.', items: ['Šķiedrcementa plāksnes', 'Sendviča paneļi', 'Tērauda paneļi', 'Dekoratīvie PU paneļi', 'EPS paneļi', 'ALC paneļi ārsienām', 'ALC paneļi starpstāvu pārsegumiem'] },
      { name: 'Sienas un grīdas', text: 'Iekšējā apdare un grīdas, kas ātri uzstādāmas un viegli kopjamas.', items: ['Iekšsienu paneļi', 'Griestu paneļi', 'Lamināts', 'SPC grīdas', 'Ūdensizturīgas grīdas vannas istabām'] },
      { name: 'Virtuves', text: 'Virtuves pēc telpas izmēriem, ar darba virsmu no jūsu izvēlēta materiāla.', items: ['Virtuves pēc pasūtījuma', 'Kvarca, akrila vai marmora darba virsmas', 'Izlietnes un jaucējkrāni', 'Virtuves skapīši'] },
      { name: 'Vannas istabas', text: 'Vannas istabu aprīkojam pilnībā, no sienu flīzēm līdz izlietnes jaucējkrānam.', items: ['Keramikas flīzes', 'Santehnika', 'Dušas kabīnes un vannas', 'Krāni un jaucējkrāni'] },
    ],
  },
  construction: {
    eyebrow: 'Konstrukcija',
    text: 'Sienas pildām ar stikla un minerālvati, tāpēc māja ziemā ir siltāka, vasarā patīkamāka un klusāka. Cinkots tērauds nerūsē, un termīti tam nevar kaitēt. Elementi pienāk gatavi no rūpnīcas un tiek salikti ar sauso metodi.',
    imageAlt: 'Moderna māja naktī, izgaismota no iekšpuses',
    cardTitle: 'Lejupielādējiet modeļu katalogu',
  },
  contact: {
    title: 'Nosūtiet pieprasījumu.',
    intro: 'Norādiet atrašanās vietu, aptuveno platību un to, kas jums nepieciešams. Ja jums jau ir skice vai projekts, pieminiet to ziņā.',
    regionLabel: 'Atrašanās vieta',
    form: {
      name: 'Vārds un uzvārds',
      email: 'E-pasts',
      phone: 'Tālrunis',
      location: 'Zemesgabala atrašanās vieta',
      locationPlaceholder: 'Pilsēta un valsts',
      type: 'Ko būvējat',
      typePlaceholder: 'Izvēlieties',
      area: 'Aptuvenā platība',
      areaPlaceholder: 'piem., 180',
      message: 'Ziņa',
      messagePlaceholder: 'Stāvu skaits, termiņš, īpašas vēlmes…',
      submit: 'Nosūtīt pieprasījumu',
      note: 'Poga atver jūsu e-pasta programmu ar jau aizpildītu pieprasījumu.',
      fallback: 'Ja e-pasta programma neatvērās, rakstiet mums uz',
      subject: 'Cenu piedāvājuma pieprasījums',
      modelsGroup: 'Gatavi modeļi',
    },
    typeOptions: ['Villa', 'Daudzdzīvokļu ēka', 'Apartamentu ēka', 'Individuāls projekts'],
    call: {
      title: 'Vai jums ir vēl jautājumi?',
      text: 'Zvaniet mums, un īsā sarunā noskaidrosim, ko var izdarīt jūsu zemesgabalā.',
      cta: 'Zvaniet mums',
    },
  },
  footer: {
    line: 'Saliekamās mājas no vieglā tērauda un ALC paneļiem, pilnā gatavībā.',
    imageAlt: 'Moderna māja ar koka fasādi krēslā',
    title: 'Jūsu māja jūs gaida.',
    hint: 'Ritiniet tālāk',
  },
}

export default lv
