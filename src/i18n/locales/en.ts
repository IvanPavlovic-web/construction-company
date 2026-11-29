/*
  Izvorni (engleski) tekst sajta. Svi ostali jezici moraju imati istu strukturu,
  TypeScript javlja grešku ako neki ključ fali.
*/
const en = {
  meta: {
    title: 'Okvir · Prefab homes in light-gauge steel and ALC panels',
    description:
      'We design, manufacture and assemble houses on light-gauge steel frames. A 300 m² house assembled in 30 days and finished turnkey.',
  },
  ui: {
    skip: 'Skip to content',
    menu: 'Menu',
    home: 'Back to top',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    prevModel: 'Previous model',
    nextModel: 'Next model',
    language: 'Language',
  },
  brand: {
    descriptor: 'Prefab homes',
    region: 'Based in Austria, building throughout Austria',
  },
  nav: ['About us', 'What we build', 'Models', 'How we work', 'Materials', 'Contact'],
  hero: {
    lines: ['Your home.', 'Faster.', 'Better.'],
    cta: 'Learn more',
    catalogLabel: 'Latest catalogue',
    catalogTitle: 'Models 2026',
  },
  about: {
    text: 'We design, manufacture and assemble houses on light-gauge steel frames and ALC panels. We handle everything, from the first sketch and 3D renders to the kitchen, bathrooms and façade, and hand you a house that is ready to move into.',
    cta: 'How we work',
    imageAlt: 'Modern villa with a swimming pool',
  },
  specs: [
    { unit: 'magnitude', label: 'Earthquake resistance' },
    { unit: 'm/s', label: 'Wind resistance' },
    { unit: 'hours', label: 'Fire resistance' },
    { unit: 'years', label: 'Structural lifespan' },
    { unit: 'days', label: 'Assembly of a 300 m² building' },
  ],
  buildings: {
    title: 'What we build.',
    items: [
      {
        label: 'Luxury and modular villas',
        text: 'Choose a ready-made model from the catalogue, or we design a new one entirely to your needs.',
        alt: 'Two-storey modern villa',
      },
      {
        label: 'Multi-residential buildings',
        text: 'Residential and apartment buildings on the same steel frame, with a shorter construction time.',
        alt: 'Residential building with balconies',
      },
      {
        label: 'Turnkey interiors',
        text: 'Flooring, custom kitchens, bathrooms, windows and doors. We hand over the house ready to move into.',
        alt: 'Furnished living room',
      },
    ],
  },
  why: {
    eyebrow: 'Why us?',
    text: 'We build with galvanised steel and ALC panels. A house like this withstands earthquakes up to magnitude 8 and winds up to 60 m/s, resists fire for up to 4 hours and lasts up to 100 years. Assembly is dry and fast, and there is almost no waste on site.',
    modelsTitle: 'Ready-made models.',
    modelsNote: 'Floor plan and price on request',
    model: 'Model',
  },
  process: {
    title: 'How we work.',
    steps: [
      {
        title: 'Concept',
        text: 'We talk about your plot, your budget and how you live. That becomes the first proposal for your house.',
      },
      {
        title: 'Design and 3D render',
        text: 'We draw the floor plans and façades and create a 3D visualisation, so you see the house before construction begins.',
      },
      {
        title: 'Technical preparation',
        text: 'Engineers work out the structure, and the elements are made in the factory exactly to your design.',
      },
      {
        title: 'Assembly',
        text: 'The finished elements arrive on site and are put together using a dry method. We assemble a 300 m² building in 30 days.',
      },
      {
        title: 'Interior finishing',
        text: 'We lay the floors and fit the kitchen, bathrooms and façade. You get the keys and move in.',
      },
    ],
  },
  materials: {
    title: 'Materials.',
    intro: 'Along with the structure, we supply and install everything a house needs, from the roof covering to the bathroom tap.',
    groups: [
      {
        name: 'Roofs',
        text: 'Complete solutions for pitched and flat roofs, including the roof covering.',
        items: ['Pitched roofs', 'Flat roofs', 'Roof coverings', 'Light-gauge steel roof structure'],
      },
      {
        name: 'Windows and doors',
        text: 'Windows and doors that seal well and keep the heat inside.',
        items: [
          'PVC windows and doors',
          'Aluminium windows and doors',
          'Security entrance doors',
          'Thermally insulated entrance doors',
          'Insect screens',
        ],
      },
      {
        name: 'Façades and cladding',
        text: 'We choose the exterior cladding to match the look you want and the climate the house stands in.',
        items: [
          'Fibre cement boards',
          'Sandwich panels',
          'Steel panels',
          'PU decorative panels',
          'EPS panels',
          'ALC panels for exterior walls',
          'ALC panels for floor slabs',
        ],
      },
      {
        name: 'Walls and floors',
        text: 'Interior linings and floors that install quickly and are easy to maintain.',
        items: ['Interior wall panels', 'Ceiling panels', 'Laminate', 'SPC flooring', 'Waterproof bathroom flooring'],
      },
      {
        name: 'Kitchens',
        text: 'Kitchens made to fit the space, with a worktop in the material of your choice.',
        items: ['Custom kitchens', 'Quartz, acrylic or marble worktops', 'Sinks and taps', 'Kitchen cabinets'],
      },
      {
        name: 'Bathrooms',
        text: 'We fit out the bathroom completely, from the wall tiles to the fittings on the washbasin.',
        items: ['Ceramic tiles', 'Sanitaryware', 'Shower enclosures and bathtubs', 'Taps and fittings'],
      },
    ],
  },
  construction: {
    eyebrow: 'Structure',
    text: 'We fill the walls with glass and mineral wool, so the house is warmer in winter, cooler in summer and quieter. Galvanised steel does not rust and termites cannot harm it. The elements arrive finished from the factory and are assembled using a dry method.',
    imageAlt: 'Modern house at night, lit from inside',
    cardTitle: 'Download the model catalogue',
  },
  contact: {
    title: 'Send an enquiry.',
    intro: 'Tell us the location, the approximate floor area and what you need. If you already have a sketch or a design, mention it in your message.',
    regionLabel: 'Location',
    form: {
      name: 'Full name',
      email: 'Email',
      phone: 'Phone',
      location: 'Plot location',
      locationPlaceholder: 'City and country',
      type: 'What are you building',
      typePlaceholder: 'Select',
      area: 'Approximate floor area',
      areaPlaceholder: 'e.g. 180',
      message: 'Message',
      messagePlaceholder: 'Number of floors, deadline, special requests…',
      submit: 'Send enquiry',
      note: 'The button opens your email app with the enquiry already filled in.',
      fallback: 'If your email app did not open, write to us at',
      subject: 'Quote request',
      modelsGroup: 'Ready-made models',
    },
    typeOptions: ['Villa', 'Multi-residential building', 'Apartment building', 'Custom project'],
    call: {
      title: 'Any more questions?',
      text: 'Give us a call and in a short conversation we will see what can be done on your plot.',
      cta: 'Call us',
    },
  },
  footer: {
    line: 'Prefab homes in light-gauge steel and ALC panels, built turnkey.',
    imageAlt: 'Modern house with a timber façade at dusk',
    title: 'Your home is waiting.',
    hint: 'Keep scrolling',
  },
}

export type Messages = typeof en
export default en
