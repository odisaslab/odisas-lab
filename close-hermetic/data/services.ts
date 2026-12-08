/**
 * Servicios de Close Hermetic. Los tres primeros figuran en el menú de la web actual;
 * la cerrajería metálica es la actividad principal declarada y la forja a medida sale de la bio de Instagram.
 *
 * Los textos describen el producto de forma general y honesta. No prometen garantías, plazos
 * ni especificaciones técnicas que el cliente no haya confirmado.
 * PENDIENTE (cliente): revisar el detalle técnico de cada servicio y los tipos de cerrajería que realiza.
 */

export type ServiceSlug =
  | 'pergolas-bioclimaticas'
  | 'techos-moviles'
  | 'cortinas-de-cristal'
  | 'cerrajeria-metalica';

export interface Faq {
  q: string;
  a: string;
}

export interface Service {
  slug: ServiceSlug;
  name: string;
  /** Nombre corto para menús y tarjetas */
  short: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  lead: string;
  /** Frase de una línea para las tarjetas de la home */
  promise: string;
  problem: { title: string; body: string };
  benefits: { title: string; body: string }[];
  applicationsTitle: string;
  applications: string[];
  faqs: Faq[];
  /** Pregunta concreta que lleva al asistente con este servicio preseleccionado */
  ctaTitle: string;
  keywords: string[];
}

export const services: Service[] = [
  {
    slug: 'pergolas-bioclimaticas',
    name: 'Pérgolas bioclimáticas',
    short: 'Pérgolas bioclimáticas',
    seoTitle: 'Pérgolas bioclimáticas en Madrid a medida',
    metaDescription:
      'Pérgolas bioclimáticas de lamas de aluminio orientables y motorizadas, a medida de tu terraza, patio o jardín. Taller en Humanes de Madrid. Pide presupuesto.',
    h1: 'Pérgolas bioclimáticas en Madrid',
    lead: 'Lamas de aluminio orientables y motorizadas que regulan la luz, la sombra y la ventilación. A medida de tu terraza, patio o jardín.',
    promise: 'Luz cuando quieres, sombra cuando la necesitas.',
    problem: {
      title: 'Un exterior que solo usas unos pocos meses',
      body: 'En verano el sol castiga y en invierno la lluvia vacía la terraza. Un toldo sufre con el viento y una cubierta fija te quita la luz. La pérgola bioclimática resuelve las dos cosas: abres las lamas para que entren el sol y la brisa, y las cierras para protegerte.',
    },
    benefits: [
      {
        title: 'Controlas la luz y la temperatura',
        body: 'Las lamas giran sobre su eje. Abiertas, ventilan y dejan pasar el sol; cerradas, dan sombra. El aire caliente sale entre ellas en lugar de quedarse acumulado debajo.',
      },
      {
        title: 'Resguardo cuando llueve',
        body: 'Con las lamas cerradas, el agua se recoge y se conduce por la propia estructura, así que la zona de debajo sigue siendo útil en días de lluvia.',
      },
      {
        title: 'Motorizada, sin esfuerzo',
        body: 'Las lamas se orientan con motor. Ajustas la posición en segundos según la hora del día o el tiempo que haga.',
      },
      {
        title: 'Diseñada para tu espacio',
        body: 'Adosada a la fachada o independiente, con las medidas de tu terraza. Te asesoramos sobre la configuración y el acabado que mejor encajan.',
      },
    ],
    applicationsTitle: 'Dónde se instala',
    applications: ['Terrazas y áticos', 'Patios', 'Jardines y zonas de piscina', 'Porches', 'Terrazas de hostelería'],
    faqs: [
      {
        q: '¿Cuánto cuesta una pérgola bioclimática?',
        a: 'Depende de las medidas, de si va adosada a la fachada o es independiente, del número de lamas y del acabado. No damos precios cerrados sin ver el espacio: con medidas aproximadas y unas fotos te damos una primera valoración y la confirmamos al tomar medidas.',
      },
      {
        q: '¿Se puede cerrar también por los laterales?',
        a: 'Sí. Se puede combinar con cortinas de cristal en los laterales para convertir la terraza en un espacio resguardado. Cuéntanos qué quieres conseguir y te proponemos la combinación.',
      },
      {
        q: '¿Necesito permiso para instalarla?',
        a: 'Depende de tu ayuntamiento y, si vives en un edificio, de tu comunidad de propietarios. Conviene consultarlo antes. Al pedir presupuesto, indícanos si estás en una comunidad y lo tendremos en cuenta en la propuesta.',
      },
      {
        q: '¿Qué mantenimiento necesita?',
        a: 'El aluminio no necesita pintura. Basta con limpiar las lamas y las zonas de desagüe de vez en cuando para que el agua evacúe bien.',
      },
    ],
    ctaTitle: '¿Tienes en mente una pérgola para tu terraza?',
    keywords: ['pérgolas bioclimáticas Madrid', 'pérgola bioclimática motorizada', 'pérgola de lamas orientables'],
  },
  {
    slug: 'techos-moviles',
    name: 'Techos móviles',
    short: 'Techos móviles',
    seoTitle: 'Techos móviles para terrazas en Madrid',
    metaDescription:
      'Techos móviles para terrazas con apertura manual o motorizada del 50 %, 66 %, 75 % u 80 %. Aluminio en el color que elijas. Taller en Humanes de Madrid.',
    h1: 'Techos móviles para terrazas en Madrid',
    lead: 'Módulos que se deslizan sobre guías para cubrir o descubrir la terraza cuando quieras. Apertura manual o motorizada, del 50 % al 80 %.',
    promise: 'Cubierta los días de lluvia, cielo abierto cuando hace bueno.',
    problem: {
      title: 'Necesitas cubrir la terraza, pero no siempre',
      body: 'Una cubierta fija protege de la lluvia, pero convierte la terraza en un espacio interior y oscuro. Con un techo móvil eliges cada día: cerrado cuando llueve o hace frío, abierto cuando apetece sol.',
    },
    benefits: [
      {
        title: 'El cerramiento que más nos piden',
        body: 'Es la solución más versátil para terrazas y patios: protege como una cubierta y se abre como si no estuviera.',
      },
      {
        title: 'Apertura del 50, 66, 75 u 80 %',
        body: 'Los módulos se recogen unos sobre otros. Con 2 módulos se descubre el 50 % de la superficie, con 3 el 66 %, con 4 el 75 % y con 5 el 80 %.',
      },
      {
        title: 'Manual o motorizado',
        body: 'El manual es sencillo y económico. El motorizado es más cómodo si vas a abrir y cerrar a menudo o si el techo es grande.',
      },
      {
        title: 'Aluminio en el color que elijas',
        body: 'Eliges el color de la perfilería para que el techo combine con la fachada, la carpintería o la pérgola existente.',
      },
    ],
    applicationsTitle: 'Dónde se instala',
    applications: ['Terrazas de viviendas', 'Patios', 'Porches', 'Áticos', 'Terrazas de bares y restaurantes'],
    faqs: [
      {
        q: '¿Qué grado de apertura me conviene?',
        a: 'Cuantos más módulos, más superficie queda descubierta: 50 % con 2 módulos, 66 % con 3, 75 % con 4 y 80 % con 5. El número de módulos depende también del fondo de la terraza; lo vemos contigo al tomar medidas.',
      },
      {
        q: '¿Cuánto cuesta un techo móvil?',
        a: 'Depende de la superficie, del número de módulos, del tipo de apertura (manual o motorizada) y del color. Con las medidas aproximadas y unas fotos te preparamos una primera valoración sin compromiso.',
      },
      {
        q: '¿Manual o motorizado?',
        a: 'Si lo vas a abrir pocas veces y la superficie es pequeña, el manual funciona muy bien. Si lo vas a mover a diario o es grande, el motorizado compensa. Te aconsejamos según el uso real que le vayas a dar.',
      },
      {
        q: '¿Se puede combinar con cortinas de cristal?',
        a: 'Sí, es una combinación muy habitual: el techo móvil cubre y las cortinas de cristal cierran los laterales, de forma que la terraza queda resguardada y se puede abrir por completo.',
      },
    ],
    ctaTitle: '¿Quieres saber qué techo móvil encaja en tu terraza?',
    keywords: ['techos móviles terrazas Madrid', 'techo móvil motorizado', 'techo corredero terraza'],
  },
  {
    slug: 'cortinas-de-cristal',
    name: 'Cortinas de cristal',
    short: 'Cortinas de cristal',
    seoTitle: 'Cortinas de cristal para terrazas en Madrid',
    metaDescription:
      'Cortinas de cristal para cerrar terrazas, áticos y porches sin perder las vistas. Paneles que se recogen por completo. Taller en Humanes de Madrid. Presupuesto.',
    h1: 'Cortinas de cristal en Madrid',
    lead: 'Paneles de vidrio que se deslizan y se recogen en un lateral. Cierras la terraza contra el viento y la lluvia sin perder las vistas.',
    promise: 'Cierra la terraza sin perder las vistas.',
    problem: {
      title: 'Una terraza abierta se queda vacía medio año',
      body: 'El viento y la lluvia dejan la terraza sin uso buena parte del año, y un cerramiento de obra te quita luz y vistas. Las cortinas de cristal cierran el espacio cuando lo necesitas y se recogen por completo cuando no.',
    },
    benefits: [
      {
        title: 'Vistas sin interrupciones',
        body: 'Los paneles de vidrio no llevan perfiles verticales entre ellos, así que la vista queda limpia y la luz entra igual que con la terraza abierta.',
      },
      {
        title: 'Se recogen por completo',
        body: 'Los paneles se deslizan por una guía y se agrupan en un lateral. Cuando hace bueno, la terraza vuelve a estar abierta del todo.',
      },
      {
        title: 'Más meses de terraza',
        body: 'Protegen del viento y de la lluvia y crean un espacio resguardado que puedes usar en otoño y primavera.',
      },
      {
        title: 'Combinables con techo o pérgola',
        body: 'Si tu terraza no tiene techo, las cortinas se combinan con un techo móvil o una pérgola bioclimática para cerrar el espacio completo.',
      },
    ],
    applicationsTitle: 'Dónde se instala',
    applications: ['Terrazas y balcones', 'Áticos', 'Porches', 'Locales y terrazas de hostelería'],
    faqs: [
      {
        q: '¿Las cortinas de cristal aíslan del frío?',
        a: 'Protegen del viento y la lluvia y hacen el espacio mucho más resguardado, pero no son una ventana con aislamiento térmico. Si tu prioridad es el aislamiento, coméntanoslo y valoramos contigo qué solución encaja.',
      },
      {
        q: '¿Se pueden poner en una terraza sin techo?',
        a: 'Las cortinas necesitan un apoyo superior donde fijar la guía. Si no hay techo, se combinan con un techo móvil o una pérgola bioclimática.',
      },
      {
        q: '¿Cuánto cuesta cerrar una terraza con cortinas de cristal?',
        a: 'Depende de los metros lineales, de la altura y de la forma de la terraza (recta, en esquina o en U). Envíanos medidas aproximadas y fotos y te damos una primera valoración.',
      },
      {
        q: '¿Necesito permiso de la comunidad?',
        a: 'En la mayoría de edificios, cerrar una terraza afecta a la fachada y conviene consultarlo con la comunidad y el ayuntamiento. Indícanos tu caso al pedir presupuesto y lo tendremos en cuenta.',
      },
    ],
    ctaTitle: '¿Quieres cerrar tu terraza sin perder la luz?',
    keywords: ['cortinas de cristal Madrid', 'cerramiento de terraza sin perfiles', 'acristalamiento de terrazas'],
  },
  {
    slug: 'cerrajeria-metalica',
    name: 'Cerrajería metálica',
    short: 'Cerrajería y forja',
    seoTitle: 'Cerrajería metálica a medida en Humanes de Madrid',
    metaDescription:
      'Puertas, rejas, barandillas, vallados, estructuras y forja a medida. Cerrajería metálica con taller propio en Humanes de Madrid. Solicita presupuesto.',
    h1: 'Cerrajería metálica a medida en Humanes de Madrid',
    lead: 'Puertas, rejas, barandillas, vallados, estructuras y piezas de forja pensadas para tu hueco, desde nuestro taller de Humanes de Madrid.',
    promise: 'Hecho a la medida de tu hueco, no al revés.',
    problem: {
      title: 'Las piezas de catálogo no encajan en tu hueco',
      body: 'Una reja que no ajusta, una barandilla que no termina de encajar o una puerta estándar que hay que forzar. La cerrajería a medida se diseña para tu hueco y para el uso que le vas a dar, y se instala ajustada.',
    },
    benefits: [
      {
        title: 'Hecha para tu hueco',
        body: 'Partimos de las medidas reales y de cómo vas a usar la pieza. Así evitas holguras, remiendos y adaptaciones de última hora.',
      },
      {
        title: 'Seguridad en accesos y ventanas',
        body: 'Rejas, puertas y cancelas que protegen tu vivienda o tu local sin renunciar a un diseño cuidado.',
      },
      {
        title: 'Hierro y aluminio, un solo equipo',
        body: 'Si tu proyecto combina estructura metálica, barandillas y un cerramiento de aluminio, lo coordinamos todo nosotros.',
      },
      {
        title: 'Forja y mobiliario a medida',
        body: 'También diseñamos piezas de forja y muebles metálicos a medida para interior y exterior.',
      },
    ],
    applicationsTitle: 'Qué hacemos',
    applications: [
      'Puertas y cancelas',
      'Rejas de seguridad',
      'Barandillas y pasamanos',
      'Vallados de parcela',
      'Escaleras y estructuras',
      'Muebles y piezas de forja',
    ],
    faqs: [
      {
        q: '¿Cuánto cuesta una reja o una puerta a medida?',
        a: 'Depende de las medidas, del diseño, del material y del acabado. Con una foto del hueco y unas medidas aproximadas te damos una primera orientación, y la confirmamos al tomar medidas.',
      },
      {
        q: '¿Puedo enviaros planos o un diseño?',
        a: 'Sí. En el formulario de presupuesto puedes adjuntar fotos, planos o bocetos en imagen o PDF.',
      },
      {
        q: '¿Trabajáis para locales y comunidades?',
        a: 'Sí, trabajamos tanto para viviendas como para locales. Cuéntanos el proyecto y el plazo que manejas.',
      },
      {
        q: '¿Cuánto se tarda en fabricar e instalar?',
        a: 'Depende de la pieza y de la carga de trabajo del taller en ese momento. Te indicamos un plazo estimado junto con el presupuesto.',
      },
    ],
    ctaTitle: '¿Necesitas una pieza de cerrajería a medida?',
    keywords: ['cerrajería metálica Humanes de Madrid', 'rejas a medida Madrid', 'puertas metálicas a medida', 'forja a medida'],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
