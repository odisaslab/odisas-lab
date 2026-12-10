import type { ProcessStep } from "@/types";

/**
 * Metodología de Odisas Lab.
 *
 * El orden importa: primero se mide lo que cuesta un proceso hoy, y solo
 * después se automatiza. Sin esa medida no hay forma honesta de decir
 * cuánto se ahorra, así que no se dice.
 */
export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Analizamos",
    description:
      "Qué procesos tenéis, cómo se hacen hoy y cuánto tiempo cuesta cada uno. Medimos antes de proponer nada.",
  },
  {
    step: "02",
    title: "Priorizamos",
    description:
      "De todo lo que se puede automatizar, elegimos por dónde empezar: lo que más tiempo libera con menos riesgo.",
  },
  {
    step: "03",
    title: "Diseñamos",
    description:
      "Cómo funcionará el proceso nuevo: qué se hace solo, qué pasa por una persona y qué ocurre si algo falla.",
  },
  {
    step: "04",
    title: "Construimos",
    description:
      "Lo montamos, lo conectamos con tus herramientas y lo probamos con casos reales antes de dejarlo trabajando.",
  },
  {
    step: "05",
    title: "Medimos y ampliamos",
    description:
      "Comparamos el tiempo real con el de antes. Si el primer proceso funciona, pasamos al siguiente.",
  },
];

/**
 * Versión ampliada de la metodología para la página /proceso.
 * Cada paso explica qué hacemos, qué recibes y qué necesitamos de ti.
 */
export const processDetail = [
  {
    step: "01",
    title: "Analizamos",
    summary:
      "Antes de automatizar nada, hay que saber qué cuesta lo que ya hacéis. Sin esa medida, cualquier promesa de ahorro es una suposición.",
    weDo: [
      "Recorremos vuestros procesos tal y como se hacen hoy, paso a paso",
      "Medimos cuántas veces se repite cada tarea y cuánto tiempo lleva",
      "Vemos qué herramientas usáis y cuáles no se hablan entre ellas",
      "Detectamos dónde aparecen los errores y cuánto cuesta corregirlos",
    ],
    youGet: "Un mapa de vuestros procesos con el tiempo que consume cada uno, sin tecnicismos.",
    fromYou: "Una conversación con quien hace el trabajo de verdad, no solo con quien decide.",
  },
  {
    step: "02",
    title: "Priorizamos",
    summary:
      "No todo lo automatizable compensa. Elegimos el proceso por el que empezar y descartamos lo que no sale a cuenta.",
    weDo: [
      "Ordenamos los procesos por tiempo liberado y por dificultad",
      "Señalamos lo que se puede automatizar del todo y lo que solo en parte",
      "Decimos claramente qué no conviene tocar y por qué",
      "Proponemos un primer proyecto pequeño y medible",
    ],
    youGet: "Una propuesta con un punto de partida concreto, su coste y qué esperamos que cambie.",
    fromYou: "Sinceridad con el presupuesto y con lo que la empresa está dispuesta a cambiar.",
  },
  {
    step: "03",
    title: "Diseñamos",
    summary:
      "Cómo va a funcionar el proceso nuevo, con sus límites escritos: qué hace la máquina y qué sigue siendo decisión de una persona.",
    weDo: [
      "Definimos el recorrido completo: qué entra, qué se hace y qué sale",
      "Marcamos los pasos que requieren aprobación humana antes de salir",
      "Decidimos qué pasa cuando algo no encaja, para que avise en lugar de inventar",
      "Acordamos dónde se guardan los datos y quién accede a ellos",
    ],
    youGet: "El proceso nuevo por escrito y validado antes de escribir una línea de código.",
    fromYou: "Validación de las reglas. Nada se automatiza sin tu visto bueno.",
  },
  {
    step: "04",
    title: "Construimos",
    summary:
      "El trabajo hecho y conectado con lo que ya usáis. Probado con vuestros casos reales, no con ejemplos de laboratorio.",
    weDo: [
      "Montamos la automatización, la aplicación o la integración acordada",
      "La conectamos con vuestro correo, facturación, CRM o hojas de cálculo",
      "La probamos con casos reales y corregimos lo que falle",
      "Enseñamos a usarla a quien va a convivir con ella",
    ],
    youGet: "El proceso funcionando, documentado y con un responsable claro de cada parte.",
    fromYou: "Accesos a las herramientas implicadas y una persona de referencia para las dudas.",
  },
  {
    step: "05",
    title: "Medimos y ampliamos",
    summary:
      "Comparamos el tiempo real con el que medimos al principio. Con eso delante se decide si se amplía.",
    weDo: [
      "Medimos otra vez el mismo proceso, ahora automatizado",
      "Revisamos los casos que han necesitado intervención y por qué",
      "Ajustamos las reglas con lo aprendido en las primeras semanas",
      "Proponemos el siguiente proceso solo si el primero ha funcionado",
    ],
    youGet: "La comparación antes y después, y una decisión informada sobre qué hacer a continuación.",
    fromYou: "Feedback de quien lo usa a diario: qué va bien y qué sigue molestando.",
  },
];

/** Lo que hace falta por tu parte para que un proyecto salga bien. */
export const collaboration = [
  {
    title: "Acceso a cómo trabajáis de verdad",
    description:
      "Necesitamos ver el proceso real, no el que está en el manual. Es la única forma de automatizarlo bien.",
  },
  {
    title: "Una persona que decida",
    description:
      "Alguien que pueda validar las reglas y responder dudas. Los proyectos que se atascan casi siempre se atascan aquí.",
  },
  {
    title: "Sinceridad con el presupuesto",
    description:
      "Saber cuánto hay disponible nos permite proponer lo que encaja, no lo que suena bien.",
  },
  {
    title: "Margen para las primeras semanas",
    description:
      "Un proceso nuevo se ajusta con casos reales. Las primeras semanas conviene revisarlo, no darlo por hecho.",
  },
];
