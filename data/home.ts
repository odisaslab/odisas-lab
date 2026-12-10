/**
 * Contenido de la home.
 *
 * Reglas de este archivo:
 *  - Ningún dato inventado: sin clientes, premios, testimonios ni métricas que no existan.
 *  - Ningún porcentaje de ahorro inventado. Los ejemplos van etiquetados como ilustrativos.
 *  - Las métricas reales viven en data/results.ts.
 *  - `need` debe coincidir con una opción de needOptions (lib/contact.ts).
 *
 * Jerarquía estratégica (diciembre 2026):
 *  01 Inteligencia artificial e integración en empresas  ← protagonista
 *  02 Desarrollo de aplicaciones a medida
 *  03 Diseño y desarrollo web
 *  04 Marketing digital y publicidad                      ← peso reducido
 */

export const nav = [
  { label: "El problema", id: "problema" },
  { label: "Demostración", id: "demostracion" },
  { label: "Soluciones", id: "servicios" },
  { label: "Cómo trabajamos", id: "proceso" },
  { label: "FAQ", id: "faq" },
] as const;

/** Acceso destacado al diagnóstico gratuito (junto al CTA de la cabecera) */
export const auditNav = { label: "Analiza tu web", short: "Analizar web", id: "analiza-tu-web" } as const;

export const hero = {
  eyebrow: "Inteligencia artificial · Automatización · Desarrollo",
  title: "Hacemos que tu empresa trabaje de forma más *inteligente.*",
  subtitle:
    "Automatizamos el trabajo repetitivo e integramos inteligencia artificial en tus procesos: menos horas en tareas que no requieren criterio, menos errores y la misma calidad en menos tiempo.",
  primary: "Quiero automatizar un proceso",
  secondary: "Ver la demostración",
  auditLink: { lead: "¿Tu web también necesita una revisión?", cta: "Analízala gratis" },
  assurances: [
    "Hablas con quien hace el trabajo",
    "Empezamos por un proceso, no por un contrato largo",
    "Presupuesto cerrado antes de empezar",
  ],
};

/**
 * Comparación del hero: el mismo trabajo antes y después.
 * Es una ilustración del concepto. Los números los pone el visitante
 * en la demostración interactiva (#demostracion), no los ponemos nosotros.
 */
export const heroCompare = {
  label: "Un trabajo cualquiera, antes y después",
  note: "Ilustración · los datos los pones tú en la demostración",
  task: "Entra una petición de presupuesto por email",
  before: {
    title: "A mano",
    steps: ["Leer el email", "Buscar precios", "Rellenar la plantilla", "Calcular importes", "Enviar y anotar"],
  },
  after: {
    title: "Con Odisas Lab",
    steps: [
      { text: "Leer el email", gone: true },
      { text: "Buscar precios", gone: true },
      { text: "Rellenar la plantilla", gone: true },
      { text: "Calcular importes", gone: true },
      { text: "Revisar y aprobar", gone: false },
    ],
  },
  outcome: "Queda la decisión. Desaparece el trámite.",
};

export const marquee = [
  "Automatización de procesos",
  "IA integrada en tus herramientas",
  "Lectura de documentos",
  "Aplicaciones a medida",
  "Integraciones",
  "Desarrollo web",
  "Marketing digital",
];

export const problem = {
  eyebrow: "El problema",
  title: "El problema no es que falte trabajo. Es *dónde* se va el tiempo.",
  intro:
    "En casi todas las empresas con las que hablamos pasa lo mismo: hay personas cualificadas dedicando horas a tareas que no requieren criterio. Esto es lo que vemos una y otra vez:",
  items: [
    {
      title: "Lo mismo, todos los días.",
      text: "Copiar datos de un sitio a otro, rellenar la misma plantilla, mandar el mismo correo con otro nombre.",
      signal: "tarea repetida ▸ todas las semanas",
    },
    {
      title: "Tus programas no se hablan entre ellos.",
      text: "El mismo pedido se escribe tres veces: en el email, en la hoja de cálculo y en el programa de facturación.",
      signal: "mismo dato ▸ introducido 3 veces",
    },
    {
      title: "Los errores aparecen tarde.",
      text: "Un número mal copiado se descubre cuando ya está en la factura que ha recibido el cliente.",
      signal: "error ▸ detectado: demasiado tarde",
    },
    {
      title: "Nadie sabe en qué punto está cada cosa.",
      text: "La información vive en la cabeza de alguien, en un chat o en una carpeta que solo esa persona encuentra.",
      signal: "estado del trabajo ▸ visible: no",
    },
    {
      title: "Las consultas de siempre interrumpen el trabajo de verdad.",
      text: "Precios, plazos, horarios, documentación. Las mismas preguntas contestadas una y otra vez a mano.",
      signal: "consultas frecuentes ▸ resueltas solas: no",
    },
    {
      title: "Has probado la IA, pero por fuera.",
      text: "Un chat abierto en otra pestaña no es un proceso. Mientras haya que copiar y pegar, el trabajo sigue siendo tuyo.",
      signal: "IA ▸ dentro de tu proceso: no",
    },
  ],
  pivot: "Vamos a *medirlo.*",
};

export const whatWeDo = {
  eyebrow: "Nuestras soluciones",
  title: "Cuatro formas de hacer que tu empresa *rinda más.*",
  text: "Empezamos por donde antes se nota: quitar trabajo repetitivo. Después construimos lo que falte —una aplicación, una web o la captación de clientes— siempre con el mismo criterio: que sirva para algo que se pueda medir.",
  note: "No hace falta contratarlo todo. Se empieza por un proceso y se amplía cuando el primero ya está funcionando.",
};

export interface HomeService {
  id: string;
  /** Posición en la jerarquía: 01 es el pilar principal */
  pillar: string;
  name: string;
  claim: string;
  description: string;
  does: string[];
  benefit: string;
  cta: string;
  /** Necesidad que se preselecciona en el formulario */
  need: string;
  /** Página de detalle (existente en /servicios/[slug]) */
  slug: string;
  /** Texto del enlace de detalle si no vale "Ver {name} en detalle" */
  linkLabel?: string;
  /** Sección a la que lleva el CTA si no es el formulario de contacto */
  to?: string;
}

export const homeServices: HomeService[] = [
  {
    id: "ia",
    pillar: "01",
    name: "Inteligencia artificial",
    claim: "Que la IA haga el trabajo que no requiere criterio.",
    description:
      "Integramos inteligencia artificial dentro de las herramientas que ya usas, para que lea tus documentos, conteste con tu información y escriba en tus programas sin que nadie copie nada a mano.",
    does: [
      "Automatización de procesos repetitivos de principio a fin",
      "Lectura de facturas, albaranes, contratos y correos",
      "Asistentes que contestan con la información real de tu empresa",
      "Conexión entre las herramientas que hoy no se hablan",
    ],
    benefit: "Horas que vuelven a tu equipo cada semana, sin bajar la calidad.",
    cta: "Quiero automatizar un proceso",
    need: "Automatizar un proceso",
    slug: "ia-y-automatizacion",
  },
  {
    id: "apps",
    pillar: "02",
    name: "Aplicaciones a medida",
    claim: "Cuando ningún programa del mercado encaja con cómo trabajas.",
    description:
      "Desarrollamos la herramienta que te falta: la que ordena tu operativa, sustituye a cinco hojas de cálculo y hace exactamente lo que tu negocio necesita.",
    does: [
      "Paneles de gestión y herramientas internas",
      "Aplicaciones web y móviles",
      "Integración con tu facturación, tu CRM y tus proveedores",
      "Automatizaciones dentro de la propia aplicación",
    ],
    benefit: "Una sola herramienta en la que todo está y todo cuadra.",
    cta: "Quiero una herramienta a medida",
    need: "Una aplicación a medida",
    slug: "aplicaciones-software",
  },
  {
    id: "web",
    pillar: "03",
    name: "Diseño y desarrollo web",
    claim: "Una web rápida, clara y hecha para que te contacten.",
    description:
      "Webs que cargan rápido, se entienden en diez segundos y llevan al visitante a hacer algo concreto. Nuevas o renovando la que ya tienes sin perder posicionamiento.",
    does: [
      "Diseño y desarrollo a medida, sin plantillas genéricas",
      "Renovación de webs antiguas y migración sin perder SEO",
      "Velocidad, accesibilidad y buen funcionamiento en móvil",
      "Medición desde el primer día",
    ],
    benefit: "Una web que explica lo que haces y empuja al contacto.",
    cta: "Quiero mejorar mi web",
    need: "Mejorar mi web",
    slug: "diseno-web",
  },
  {
    id: "marketing",
    pillar: "04",
    name: "Marketing digital",
    claim: "Y cuando ya rindes por dentro, que te encuentren por fuera.",
    description:
      "SEO, Google Ads, Meta Ads y redes sociales con un objetivo medible. Lo hacemos, pero lo colocamos donde corresponde: después de que tu negocio funcione bien por dentro.",
    does: [
      "Posicionamiento SEO y SEO local",
      "Campañas en Google y en Meta con conversiones medidas",
      "Contenidos y redes sociales con objetivo comercial",
      "Analítica y seguimiento de lo que trae clientes",
    ],
    benefit: "Más oportunidades, sabiendo cuáles vienen de dónde.",
    cta: "Quiero conseguir más clientes",
    need: "Conseguir más clientes",
    slug: "seo",
    linkLabel: "Ver todos los servicios de marketing",
  },
];

/** Pilar 01 en detalle: la IA dentro del proceso, no al lado. */
export const ai = {
  eyebrow: "Pilar 01 · Inteligencia artificial",
  title: "La IA solo sirve si está *dentro* de tu forma de trabajar.",
  giant: "DENTRO, NO AL LADO.",
  text: "Un chat abierto en otra pestaña no cambia nada: alguien sigue copiando y pegando. Lo que cambia las cosas es que la IA lea tus documentos, conteste con tu información y escriba en tus programas sola. Qué se hace automático y qué pasa por una persona antes de salir lo decides tú.",
  inputs: ["Tus correos", "Tus documentos", "Tus tarifas", "Tus programas"],
  outputs: ["Datos ya introducidos", "Consultas contestadas", "Documentos generados", "Avisos antes del error"],
  blocks: [
    {
      title: "Integramos",
      text: "Conectamos la IA con lo que ya usas: correo, hojas de cálculo, facturación, CRM, WhatsApp. Sin cambiar de programa.",
    },
    {
      title: "Automatizamos",
      text: "El trabajo repetitivo pasa a ejecutarse solo, con reglas que tú defines y que se pueden cambiar cuando haga falta.",
    },
    {
      title: "Leemos documentos",
      text: "Facturas, albaranes, contratos y correos convertidos en datos utilizables, también si llegan escaneados.",
    },
    {
      title: "Mantienes el control",
      text: "Cada proceso queda registrado y revisable. Lo delicado se queda esperando tu aprobación, no sale solo.",
    },
  ],
  uses: [
    "Leer documentos",
    "Generar documentos",
    "Contestar consultas",
    "Conectar herramientas",
    "Clasificar y ordenar",
    "Avisar de errores",
  ],
};

export const method = {
  eyebrow: "Cómo trabajamos",
  title: "Cinco pasos. Ninguno *improvisado.*",
  link: "Ver el proceso completo",
};

/**
 * Proyectos y casos de uso.
 *
 * IMPORTANTE: aquí NO hay clientes ni resultados. Son ejemplos del tipo de
 * proceso que automatizamos, para que se entienda qué se puede hacer.
 * Van etiquetados como ejemplos de aplicación, no como casos de cliente.
 * Cuando haya casos reales y con permiso, van en data/results.ts.
 */
export const useCases = {
  eyebrow: "Casos de uso",
  title: "Qué tipo de trabajo *desaparece.*",
  text: "Ejemplos de aplicación por sector, para que se vea el tipo de proceso del que hablamos. No son casos de clientes ni llevan resultados asociados.",
  disclaimer: "Ejemplos de aplicación · no son casos de cliente ni resultados medidos",
  items: [
    {
      sector: "Gestorías y despachos",
      process: "Entrada de facturas y documentación",
      manual: "Abrir cada documento, teclear los datos en el programa, renombrar el archivo y guardarlo en la carpeta del cliente.",
      automated: "Los documentos se leen al llegar, los datos se vuelcan solos y el archivo se nombra y se guarda donde toca.",
      stays: "Revisar los casos dudosos y lo que exige criterio fiscal.",
    },
    {
      sector: "Instalación y obra",
      process: "Presupuestos y partes de trabajo",
      manual: "Buscar precios en varias listas, montar el presupuesto a mano, perseguir el parte firmado y pasarlo a facturación.",
      automated: "El presupuesto se genera desde tu tarifa, el parte se rellena desde el móvil y la factura sale del propio parte.",
      stays: "Decidir el precio final y los casos especiales.",
    },
    {
      sector: "Comercio y retail",
      process: "Consultas de clientes y pedidos",
      manual: "Contestar a mano las mismas preguntas de precios, stock y horarios, y apuntar cada pedido en una hoja.",
      automated: "Las consultas frecuentes se contestan con tu información real y cada pedido queda registrado solo.",
      stays: "La conversación con el cliente que sí quiere comprar.",
    },
    {
      sector: "Servicios profesionales",
      process: "Seguimiento e informes",
      manual: "Reunir datos de cada herramienta, montar la tabla, escribir el resumen y enviarlo a quien corresponda.",
      automated: "Los datos se recogen automáticamente, el informe se genera y se envía en la fecha que marques.",
      stays: "Interpretar lo que dicen los números y decidir.",
    },
  ],
  cta: "Quiero ver mi caso",
};

/** Pilar 04: marketing con peso reducido, al final del recorrido. */
export const marketing = {
  eyebrow: "Pilar 04 · Marketing digital",
  title: "También hacemos que te encuentren.",
  text: "Es lo que más tiempo llevamos haciendo y seguimos haciéndolo bien. Pero va después: primero que tu negocio rinda por dentro, luego traer más trabajo a la puerta.",
  items: [
    { name: "SEO y SEO local", text: "Aparecer cuando buscan lo que vendes, sin pagar por cada clic.", slug: "seo" },
    { name: "Google Ads", text: "Campañas medidas, no clics sueltos.", slug: "google-ads" },
    { name: "Meta Ads", text: "Captación en Instagram y Facebook con seguimiento real.", slug: "meta-ads" },
    { name: "Redes sociales", text: "Contenido con objetivo comercial, no por rellenar el calendario.", slug: "social-media" },
  ],
  cta: "Quiero conseguir más clientes",
};

export const audit = {
  eyebrow: "Diagnóstico gratuito",
  title: "Pega tu web. *Te decimos* qué te está costando clientes.",
  text: "Revisamos seguridad, SEO, móvil, conversión y velocidad en menos de un minuto. Sin registro y sin letra pequeña. Después, si quieres, te enviamos el informe con cada punto explicado.",
  bullets: ["Sin registro", "Resultado en menos de 1 minuto", "Solo datos medidos, nunca inventados"],
};

export const about = {
  eyebrow: "Sobre Odisas Lab",
  title: "No vas a hablar con una agencia grande.",
  title2: "Vas a hablar con el equipo que hace *el trabajo.*",
  text: [
    "Odisas Lab es un equipo pequeño. Las personas que analizan tus procesos, diseñan la solución y la construyen son las mismas con las que hablas. Sin comerciales que prometen y equipos que después no se enteran.",
    "Trabajamos con pocos proyectos a la vez, y por eso cada uno se atiende de verdad.",
  ],
  pillars: [
    { title: "Trato directo", text: "Preguntas algo y te responde quien tiene la respuesta." },
    { title: "Empezamos pequeño", text: "Un proceso, funcionando y medido, antes de ampliar a los demás." },
    { title: "Datos antes que opiniones", text: "Medimos el tiempo real que cuesta algo antes y después." },
    { title: "Tecnología con sentido", text: "IA y automatización donde quitan trabajo de verdad, no porque toque." },
  ],
  chainBig: ["Tú", "Comercial", "Gestor de cuenta", "Equipo"],
  chainSmall: ["Tú", "El equipo de Odisas"],
  link: "Conocer Odisas Lab",
};

export const midCta = {
  title: "¿Y si empezamos por *un* proceso?",
  text: "Cuéntanos qué tarea os está comiendo las horas. Te decimos si se puede automatizar y qué haría falta.",
  button: "QUIERO HABLAR CON ODISAS",
};

export const finalCta = {
  title: "Mañana vuelve a tocar esa misma *tarea.*",
  text: "O no. Esa es toda la diferencia.",
  primary: "HABLEMOS",
  secondary: "WHATSAPP",
};

export const form = {
  eyebrow: "Contacto",
  title: "Cuéntanos qué proceso os quita tiempo. Nosotros hacemos *el resto.*",
  text: "Tres pasos, menos de un minuto. Revisamos tu situación antes de contestar y te respondemos en menos de 24 horas laborables.",
  needs: [
    { value: "Automatizar un proceso", label: "Automatizar un proceso" },
    { value: "Integrar IA en mi empresa", label: "Integrar IA en mi empresa" },
    { value: "Una aplicación a medida", label: "Una aplicación a medida" },
    { value: "Mejorar mi web", label: "Mejorar mi web" },
    { value: "Conseguir más clientes", label: "Conseguir más clientes" },
    { value: "No lo tengo claro", label: "No lo tengo claro" },
  ],
  submit: "QUIERO QUE ANALICÉIS MI CASO",
};
