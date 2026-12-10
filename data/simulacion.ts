/**
 * Demostración interactiva: el mismo proceso a mano y automatizado.
 *
 * REGLAS DE HONESTIDAD DE ESTE ARCHIVO (no las toques sin leerlas):
 *
 *  1. Aquí NO hay ni un porcentaje de ahorro inventado, ni una promesa de
 *     resultado, ni una métrica de cliente.
 *  2. Los únicos números del cálculo son los que escribe el visitante:
 *     cuántas veces a la semana hace la tarea y cuántos minutos le cuesta.
 *     Los valores iniciales son un punto de partida editable, no un dato nuestro.
 *  3. La parte automatizable se calcula con una regla que se muestra en
 *     pantalla: cada paso que desaparece cuenta 1, cada paso que se simplifica
 *     cuenta 0,5 y cada paso que se queda igual cuenta 0. El visitante puede
 *     mover ese valor a mano.
 *  4. Todo el bloque va etiquetado como SIMULACIÓN en la interfaz.
 *
 * Si algún día hay datos reales medidos con un cliente (con su permiso),
 * no van aquí: van en data/results.ts y se citan como lo que son.
 */

export type StepFate = "igual" | "simplifica" | "desaparece";

export interface SimStep {
  /** Cómo se hace hoy, a mano */
  text: string;
  fate: StepFate;
  /** Qué pasa con ese paso cuando el proceso está automatizado */
  after?: string;
}

export interface SimProcess {
  id: string;
  name: string;
  /** Nombre del icono de lucide-react */
  icon: string;
  /** Cómo entra el trabajo */
  trigger: string;
  steps: SimStep[];
  /** Punto de partida editable: veces por semana */
  times: number;
  /** Punto de partida editable: minutos por vez */
  minutes: number;
  /** Qué se construye para que ese proceso funcione solo */
  build: string;
}

/** Peso de cada tipo de paso al estimar la parte automatizable. Se muestra en pantalla. */
export const FATE_WEIGHT: Record<StepFate, number> = {
  desaparece: 1,
  simplifica: 0.5,
  igual: 0,
};

export const FATE_LABEL: Record<StepFate, string> = {
  desaparece: "Desaparece",
  simplifica: "Se simplifica",
  igual: "Sigue siendo tuyo",
};

/** Semanas laborables al año que usamos para la proyección. Se indica en pantalla. */
export const WORK_WEEKS = 46;
/** Horas de una jornada, para traducir el total a jornadas. Se indica en pantalla. */
export const WORK_DAY_HOURS = 8;

export const processes: SimProcess[] = [
  {
    id: "presupuestos",
    name: "Presupuestos y facturas",
    icon: "FileText",
    trigger: "Entra una petición por email, WhatsApp o teléfono",
    times: 12,
    minutes: 15,
    build:
      "Un sistema que lee la petición, saca los precios de tu tarifa, genera el documento con tus datos y lo deja listo para que lo apruebes.",
    steps: [
      { text: "Leer la petición y entender qué piden", fate: "simplifica", after: "Llega resumida y con los datos ya extraídos" },
      { text: "Buscar precios y condiciones en tus listas", fate: "desaparece", after: "Se toman de tu tarifa, siempre la vigente" },
      { text: "Copiar los datos del cliente a la plantilla", fate: "desaparece", after: "Se rellenan desde tu base de datos" },
      { text: "Calcular importes, descuentos e impuestos", fate: "desaparece", after: "Calculado, sin errores de tecleo" },
      { text: "Revisar el documento antes de enviarlo", fate: "simplifica", after: "Revisas un borrador ya hecho" },
      { text: "Enviar y anotar el seguimiento", fate: "desaparece", after: "Se envía y se registra solo" },
      { text: "Decidir el precio en los casos especiales", fate: "igual" },
    ],
  },
  {
    id: "consultas",
    name: "Consultas y clientes nuevos",
    icon: "MessageSquare",
    trigger: "Llega una consulta por la web, el email o WhatsApp",
    times: 30,
    minutes: 6,
    build:
      "Un asistente que contesta con la información real de tu empresa, pide lo que falta y deja cada contacto registrado y clasificado.",
    steps: [
      { text: "Contestar las preguntas de siempre: precios, plazos, horarios", fate: "desaparece", after: "Contestadas con tu información real" },
      { text: "Pedir los datos que faltan para poder atenderle", fate: "desaparece", after: "El sistema los pide y los guarda" },
      { text: "Apuntar el contacto en una hoja o en la agenda", fate: "desaparece", after: "Se registra solo donde trabajes" },
      { text: "Separar lo que es un cliente potencial de lo que no", fate: "simplifica", after: "Llega ya clasificado y ordenado" },
      { text: "Avisar a la persona que tiene que atenderlo", fate: "desaparece", after: "Se avisa a quien corresponde" },
      { text: "Hablar con el cliente y cerrar la venta", fate: "igual" },
    ],
  },
  {
    id: "documentacion",
    name: "Documentación y archivo",
    icon: "FolderOpen",
    trigger: "Llegan albaranes, facturas y contratos",
    times: 25,
    minutes: 5,
    build:
      "Un proceso que lee cada documento al llegar, vuelca los datos en tu programa y lo archiva con tu criterio de nombres y carpetas.",
    steps: [
      { text: "Abrir cada documento y leer los datos", fate: "desaparece", after: "Se leen automáticamente, también escaneados" },
      { text: "Teclear los datos en el programa", fate: "desaparece", after: "Se vuelcan solos" },
      { text: "Renombrar el archivo y guardarlo en su carpeta", fate: "desaparece", after: "Se nombra y archiva con tu criterio" },
      { text: "Comprobar que no falta ningún documento", fate: "simplifica", after: "Te avisa de lo que falta" },
      { text: "Cuadrar lo que no coincide", fate: "simplifica", after: "Llegan señaladas solo las diferencias" },
      { text: "Resolver los casos raros", fate: "igual" },
    ],
  },
  {
    id: "informes",
    name: "Informes y seguimiento",
    icon: "BarChart3",
    trigger: "Toca el informe de la semana o del mes",
    times: 2,
    minutes: 90,
    build:
      "Un informe que se construye solo con los datos de tus herramientas, con un borrador de resumen escrito y enviado en la fecha que marques.",
    steps: [
      { text: "Reunir los datos de cada herramienta", fate: "desaparece", after: "Se recogen automáticamente" },
      { text: "Montar la tabla y los gráficos", fate: "desaparece", after: "El informe se genera ya montado" },
      { text: "Escribir el resumen de lo que ha pasado", fate: "simplifica", after: "Borrador escrito, tú lo ajustas" },
      { text: "Enviarlo a quien corresponda", fate: "desaparece", after: "Se envía en la fecha que marques" },
      { text: "Decidir qué hacer con lo que dice el informe", fate: "igual" },
    ],
  },
];

/** Parte automatizable sugerida por los pasos, entre 0 y 1. Pura aritmética sobre la lista. */
export function suggestedShare(process: SimProcess) {
  const total = process.steps.length;
  if (!total) return 0;
  const sum = process.steps.reduce((acc, step) => acc + FATE_WEIGHT[step.fate], 0);
  return sum / total;
}

export const simulation = {
  eyebrow: "Demostración",
  title: "Elige un proceso. Mira qué pasa cuando se *automatiza.*",
  text: "Esto es una simulación, no un caso real. Los datos los pones tú y el cálculo es aritmética sobre lo que escribas: no hay porcentajes de ahorro inventados ni promesas de resultados.",
  badge: "Simulación",
  pickLabel: "Elige el proceso",
  columns: { before: "Hoy, a mano", after: "Con Odisas Lab" },
  inputs: {
    times: "Veces por semana",
    minutes: "Minutos cada vez",
    share: "Parte del proceso que se automatiza",
    help: "Cambia estos tres valores por los de tu empresa. El resultado se recalcula al instante.",
  },
  resultLabels: {
    now: "Tiempo que cuesta hoy",
    after: "Lo que seguiría costando",
    saved: "Tiempo que se libera",
    week: "a la semana",
    year: `al año (${WORK_WEEKS} semanas laborables)`,
    days: `jornadas de ${WORK_DAY_HOURS} h`,
  },
  shareNote:
    "Punto de partida: los pasos que desaparecen cuentan 1, los que se simplifican 0,5 y los que siguen siendo tuyos 0. Súbelo o bájalo según tu caso.",
  honesty:
    "Que el proceso de tu empresa se pueda automatizar así o no, y en qué medida, es exactamente lo que miramos antes de proponerte nada. Sin verlo, cualquier cifra que te demos sería inventada.",
  cta: "Quiero que revisemos este proceso",
  buildLabel: "Qué construimos",
};
