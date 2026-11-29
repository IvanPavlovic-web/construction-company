import type { Messages } from './en'

const fr: Messages = {
  meta: {
    title: 'Okvir · Maisons préfabriquées en acier léger et panneaux ALC',
    description:
      'Nous concevons, fabriquons et assemblons des maisons à ossature en acier léger. Une maison de 300 m² montée en 30 jours et livrée clés en main.',
  },
  ui: {
    skip: 'Aller au contenu',
    menu: 'Menu',
    home: 'Haut de page',
    mainNav: 'Navigation principale',
    footerNav: 'Navigation du pied de page',
    prevModel: 'Modèle précédent',
    nextModel: 'Modèle suivant',
    language: 'Langue',
  },
  brand: { descriptor: 'Maisons préfabriquées', region: 'Basés en Autriche, actifs dans toute l’Autriche' },
  nav: ['À propos', 'Nos constructions', 'Modèles', 'Notre méthode', 'Matériaux', 'Contact'],
  hero: { lines: ['Votre maison.', 'Plus vite.', 'Mieux.'], cta: 'En savoir plus', catalogLabel: 'Dernier catalogue', catalogTitle: 'Modèles 2026' },
  about: {
    text: "Nous concevons, fabriquons et assemblons des maisons à ossature en acier léger et panneaux ALC. Nous nous occupons de tout, de la première esquisse et des rendus 3D jusqu'à la cuisine, aux salles de bains et à la façade, et nous vous remettons une maison prête à habiter.",
    cta: 'Notre méthode',
    imageAlt: 'Villa moderne avec piscine',
  },
  specs: [
    { unit: 'de magnitude', label: 'Résistance aux séismes' },
    { unit: 'm/s', label: 'Résistance au vent' },
    { unit: 'heures', label: 'Résistance au feu' },
    { unit: 'ans', label: 'Durée de vie de la structure' },
    { unit: 'jours', label: "Montage d'un bâtiment de 300 m²" },
  ],
  buildings: {
    title: 'Nos constructions.',
    items: [
      { label: 'Villas de luxe et modulaires', text: 'Choisissez un modèle du catalogue, ou nous en dessinons un nouveau, entièrement sur mesure.', alt: 'Villa moderne à étage' },
      { label: 'Immeubles collectifs', text: "Immeubles d'habitation et résidences sur la même ossature en acier, avec des délais de construction plus courts.", alt: "Immeuble d'habitation avec balcons" },
      { label: 'Aménagement clés en main', text: 'Sols, cuisines sur mesure, salles de bains, portes et fenêtres. Nous livrons la maison prête à habiter.', alt: 'Salon aménagé' },
    ],
  },
  why: {
    eyebrow: 'Pourquoi nous ?',
    text: "Nous construisons en acier galvanisé et en panneaux ALC. Une telle maison résiste aux séismes jusqu'à une magnitude de 8 et aux vents jusqu'à 60 m/s, tient au feu jusqu'à 4 heures et dure jusqu'à 100 ans. Le montage se fait à sec, rapidement, et le chantier ne produit presque aucun déchet.",
    modelsTitle: 'Modèles prêts à construire.',
    modelsNote: 'Plan et prix sur demande',
    model: 'Modèle',
  },
  process: {
    title: 'Notre méthode.',
    steps: [
      { title: 'Concept', text: "Nous parlons de votre terrain, de votre budget et de votre façon de vivre. C'est de là que naît la première proposition de maison." },
      { title: 'Plans et rendu 3D', text: 'Nous dessinons les plans et les façades et réalisons une visualisation 3D : vous voyez la maison avant le début des travaux.' },
      { title: 'Préparation technique', text: 'Nos ingénieurs étudient la structure, et les éléments sont fabriqués en usine exactement selon votre projet.' },
      { title: 'Montage', text: 'Les éléments finis arrivent sur le terrain et sont assemblés à sec. Nous montons un bâtiment de 300 m² en 30 jours.' },
      { title: 'Aménagement', text: 'Nous posons les sols, la cuisine, les salles de bains et la façade. Vous recevez les clés et vous emménagez.' },
    ],
  },
  materials: {
    title: 'Matériaux.',
    intro: "En plus de la structure, nous fournissons et installons tout ce dont une maison a besoin, de la couverture du toit jusqu'au robinet de la salle de bains.",
    groups: [
      { name: 'Toitures', text: 'Des solutions complètes pour toits en pente et toits plats, couverture comprise.', items: ['Toits en pente', 'Toits plats', 'Couvertures de toit', 'Charpente en acier léger'] },
      { name: 'Menuiseries', text: 'Des portes et fenêtres bien étanches, qui gardent la chaleur dans la maison.', items: ['Portes et fenêtres en PVC', 'Portes et fenêtres en aluminium', "Portes d'entrée blindées", "Portes d'entrée isolantes", 'Moustiquaires'] },
      { name: 'Façades et bardages', text: "Nous choisissons le bardage extérieur selon l'aspect souhaité et le climat du lieu.", items: ['Panneaux en fibrociment', 'Panneaux sandwich', 'Panneaux en acier', 'Panneaux décoratifs PU', 'Panneaux EPS', 'Panneaux ALC pour murs extérieurs', 'Panneaux ALC pour planchers'] },
      { name: 'Murs et sols', text: "Des revêtements intérieurs et des sols rapides à poser et faciles d'entretien.", items: ['Panneaux muraux intérieurs', 'Panneaux de plafond', 'Stratifié', 'Sols SPC', 'Sols étanches pour salles de bains'] },
      { name: 'Cuisines', text: 'Des cuisines sur mesure, avec un plan de travail dans le matériau de votre choix.', items: ['Cuisines sur mesure', 'Plans de travail en quartz, acrylique ou marbre', 'Éviers et robinets', 'Meubles de cuisine'] },
      { name: 'Salles de bains', text: 'Nous équipons entièrement la salle de bains, du carrelage mural à la robinetterie du lavabo.', items: ['Carrelage céramique', 'Sanitaires', 'Cabines de douche et baignoires', 'Robinets et robinetterie'] },
    ],
  },
  construction: {
    eyebrow: 'Structure',
    text: "Nous garnissons les murs de laine de verre et de laine minérale : la maison est plus chaude en hiver, plus agréable en été et plus silencieuse. L'acier galvanisé ne rouille pas et les termites ne peuvent rien contre lui. Les éléments arrivent finis de l'usine et sont assemblés à sec.",
    imageAlt: "Maison moderne la nuit, éclairée de l'intérieur",
    cardTitle: 'Télécharger le catalogue des modèles',
  },
  contact: {
    title: 'Envoyez une demande.',
    intro: 'Indiquez le lieu, la surface approximative et vos besoins. Si vous avez déjà une esquisse ou un projet, mentionnez-le dans votre message.',
    regionLabel: 'Implantation',
    form: {
      name: 'Nom et prénom',
      email: 'E-mail',
      phone: 'Téléphone',
      location: 'Emplacement du terrain',
      locationPlaceholder: 'Ville et pays',
      type: 'Que construisez-vous',
      typePlaceholder: 'Sélectionnez',
      area: 'Surface approximative',
      areaPlaceholder: 'ex. 180',
      message: 'Message',
      messagePlaceholder: 'Nombre de niveaux, délai, demandes particulières…',
      submit: 'Envoyer la demande',
      note: 'Le bouton ouvre votre messagerie avec la demande déjà remplie.',
      fallback: "Si votre messagerie ne s'est pas ouverte, écrivez-nous à",
      subject: 'Demande de devis',
      modelsGroup: 'Modèles prêts à construire',
    },
    typeOptions: ['Villa', 'Immeuble collectif', "Résidence d'appartements", 'Projet sur mesure'],
    call: {
      title: "D'autres questions ?",
      text: 'Appelez-nous : en une courte conversation, nous verrons ce qui est possible sur votre terrain.',
      cta: 'Appelez-nous',
    },
  },
  footer: {
    line: 'Maisons préfabriquées en acier léger et panneaux ALC, livrées clés en main.',
    imageAlt: 'Maison moderne avec façade en bois au crépuscule',
    title: 'Votre maison vous attend.',
    hint: 'Continuez à défiler',
  },
}

export default fr
