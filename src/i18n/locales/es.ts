import type { Messages } from './en'

const es: Messages = {
  meta: {
    title: 'Okvir · Casas prefabricadas de acero ligero y paneles ALC',
    description:
      'Diseñamos, fabricamos y montamos casas con estructura de acero ligero. Una casa de 300 m² montada en 30 días y entregada llave en mano.',
  },
  ui: {
    skip: 'Saltar al contenido',
    menu: 'Menú',
    home: 'Volver arriba',
    mainNav: 'Navegación principal',
    footerNav: 'Navegación del pie de página',
    prevModel: 'Modelo anterior',
    nextModel: 'Modelo siguiente',
    language: 'Idioma',
  },
  brand: { descriptor: 'Casas prefabricadas', region: 'Con sede en Austria, trabajamos en toda Austria' },
  nav: ['Nosotros', 'Qué construimos', 'Modelos', 'Cómo trabajamos', 'Materiales', 'Contacto'],
  hero: { lines: ['Tu hogar.', 'Más rápido.', 'Mejor.'], cta: 'Descubre más', catalogLabel: 'Último catálogo', catalogTitle: 'Modelos 2026' },
  about: {
    text: 'Diseñamos, fabricamos y montamos casas con estructura de acero ligero y paneles ALC. Nos encargamos de todo, desde el primer boceto y los renders 3D hasta la cocina, los baños y la fachada, y te entregamos una casa lista para entrar a vivir.',
    cta: 'Cómo trabajamos',
    imageAlt: 'Villa moderna con piscina',
  },
  specs: [
    { unit: 'grados', label: 'Resistencia sísmica' },
    { unit: 'm/s', label: 'Resistencia al viento' },
    { unit: 'horas', label: 'Resistencia al fuego' },
    { unit: 'años', label: 'Vida útil de la estructura' },
    { unit: 'días', label: 'Montaje de un edificio de 300 m²' },
  ],
  buildings: {
    title: 'Qué construimos.',
    items: [
      { label: 'Villas de lujo y modulares', text: 'Elige un modelo del catálogo o diseñamos uno nuevo, totalmente a tu medida.', alt: 'Villa moderna de dos plantas' },
      { label: 'Edificios plurifamiliares', text: 'Edificios residenciales y de apartamentos sobre la misma estructura de acero, con plazos de obra más cortos.', alt: 'Edificio residencial con balcones' },
      { label: 'Interiores llave en mano', text: 'Suelos, cocinas a medida, baños y carpintería. Entregamos la casa lista para entrar a vivir.', alt: 'Salón amueblado' },
    ],
  },
  why: {
    eyebrow: '¿Por qué nosotros?',
    text: 'Construimos con acero galvanizado y paneles ALC. Una casa así soporta terremotos de hasta 8 grados y vientos de hasta 60 m/s, resiste el fuego hasta 4 horas y dura hasta 100 años. El montaje es en seco y rápido, y en la obra casi no se generan residuos.',
    modelsTitle: 'Modelos listos.',
    modelsNote: 'Plano y precio bajo consulta',
    model: 'Modelo',
  },
  process: {
    title: 'Cómo trabajamos.',
    steps: [
      { title: 'Concepto', text: 'Hablamos de tu parcela, tu presupuesto y tu forma de vivir. De ahí surge la primera propuesta de casa.' },
      { title: 'Proyecto y render 3D', text: 'Dibujamos plantas y fachadas y creamos una visualización 3D, para que veas la casa antes de que empiece la obra.' },
      { title: 'Preparación técnica', text: 'Los ingenieros desarrollan la estructura y los elementos se producen en fábrica exactamente según tu proyecto.' },
      { title: 'Montaje', text: 'Los elementos terminados llegan a la obra y se ensamblan en seco. Montamos un edificio de 300 m² en 30 días.' },
      { title: 'Acabados', text: 'Colocamos los suelos, la cocina, los baños y la fachada. Tú recibes las llaves y te mudas.' },
    ],
  },
  materials: {
    title: 'Materiales.',
    intro: 'Además de la estructura, suministramos e instalamos todo lo que necesita una casa, desde la cubierta del tejado hasta el grifo del baño.',
    groups: [
      { name: 'Cubiertas', text: 'Soluciones completas para tejados inclinados y cubiertas planas, incluido el material de cubierta.', items: ['Tejados inclinados', 'Cubiertas planas', 'Materiales de cubierta', 'Estructura de cubierta de acero ligero'] },
      { name: 'Carpintería', text: 'Ventanas y puertas que sellan bien y mantienen el calor dentro de casa.', items: ['Ventanas y puertas de PVC', 'Ventanas y puertas de aluminio', 'Puertas de entrada de seguridad', 'Puertas de entrada con aislamiento térmico', 'Mosquiteras'] },
      { name: 'Fachadas y revestimientos', text: 'Elegimos el revestimiento exterior según el aspecto que quieras y el clima donde está la casa.', items: ['Placas de fibrocemento', 'Paneles sándwich', 'Paneles de acero', 'Paneles decorativos de PU', 'Paneles de EPS', 'Paneles ALC para muros exteriores', 'Paneles ALC para forjados'] },
      { name: 'Paredes y suelos', text: 'Revestimientos interiores y suelos que se instalan rápido y son fáciles de mantener.', items: ['Paneles de pared interior', 'Paneles de techo', 'Suelo laminado', 'Suelos SPC', 'Suelos impermeables para baños'] },
      { name: 'Cocinas', text: 'Cocinas a medida del espacio, con encimera del material que elijas.', items: ['Cocinas a medida', 'Encimeras de cuarzo, acrílico o mármol', 'Fregaderos y grifos', 'Muebles de cocina'] },
      { name: 'Baños', text: 'Equipamos el baño por completo, desde los azulejos de la pared hasta la grifería del lavabo.', items: ['Azulejos cerámicos', 'Sanitarios', 'Mamparas y bañeras', 'Grifos y grifería'] },
    ],
  },
  construction: {
    eyebrow: 'Estructura',
    text: 'Rellenamos las paredes con lana de vidrio y lana mineral, así la casa es más cálida en invierno, más agradable en verano y más silenciosa. El acero galvanizado no se oxida y las termitas no pueden dañarlo. Los elementos llegan terminados de fábrica y se ensamblan en seco.',
    imageAlt: 'Casa moderna de noche, iluminada desde dentro',
    cardTitle: 'Descarga el catálogo de modelos',
  },
  contact: {
    title: 'Envía una consulta.',
    intro: 'Indícanos la ubicación, la superficie aproximada y lo que necesitas. Si ya tienes un boceto o un proyecto, menciónalo en tu mensaje.',
    regionLabel: 'Ubicación',
    form: {
      name: 'Nombre y apellidos',
      email: 'Correo electrónico',
      phone: 'Teléfono',
      location: 'Ubicación de la parcela',
      locationPlaceholder: 'Ciudad y país',
      type: 'Qué vas a construir',
      typePlaceholder: 'Selecciona',
      area: 'Superficie aproximada',
      areaPlaceholder: 'p. ej. 180',
      message: 'Mensaje',
      messagePlaceholder: 'Número de plantas, plazo, peticiones especiales…',
      submit: 'Enviar consulta',
      note: 'El botón abre tu programa de correo con la consulta ya rellenada.',
      fallback: 'Si tu programa de correo no se ha abierto, escríbenos a',
      subject: 'Solicitud de presupuesto',
      modelsGroup: 'Modelos listos',
    },
    typeOptions: ['Villa', 'Edificio plurifamiliar', 'Edificio de apartamentos', 'Proyecto a medida'],
    call: {
      title: '¿Tienes más preguntas?',
      text: 'Llámanos y en una breve conversación veremos qué se puede hacer en tu parcela.',
      cta: 'Llámanos',
    },
  },
  footer: {
    line: 'Casas prefabricadas de acero ligero y paneles ALC, llave en mano.',
    imageAlt: 'Casa moderna con fachada de madera al atardecer',
    title: 'Tu hogar te espera.',
    hint: 'Sigue desplazándote',
  },
}

export default es
