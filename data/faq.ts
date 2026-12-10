import type { FaqItem } from "@/types";

/**
 * FAQ de la home. También alimenta el schema FAQPage.
 * Ninguna respuesta promete porcentajes de ahorro ni plazos que no dependan de nosotros.
 */
export const faqs: FaqItem[] = [
  {
    question: "¿Cuánto tiempo se ahorra realmente al automatizar un proceso?",
    answer:
      "Depende del proceso, y no te vamos a dar un porcentaje antes de verlo. Lo que hacemos es medir cuánto cuesta hoy esa tarea en tu empresa y qué pasos concretos se pueden quitar; con eso delante el cálculo se puede hacer sin suponer nada. Cualquier cifra que te demos sin haber mirado tu caso sería inventada.",
  },
  {
    question: "¿Con qué empresas trabajáis?",
    answer:
      "Con pymes, despachos, talleres, instaladores, comercios y profesionales que tienen un volumen de trabajo real detrás. No hace falta un tamaño mínimo ni un departamento técnico: lo que hace falta es que haya tareas que se repitan.",
  },
  {
    question: "¿Hay que cambiar de programas o de forma de trabajar?",
    answer:
      "Casi nunca. Lo normal es integrarnos con lo que ya usáis: correo, hojas de cálculo, facturación, CRM o WhatsApp. Solo recomendamos cambiar una herramienta cuando impide automatizar y mantenerla cuesta más que sustituirla.",
  },
  {
    question: "¿Y si la IA se equivoca?",
    answer:
      "Se diseña asumiendo que puede equivocarse. Los pasos con consecuencias —enviar algo a un cliente, emitir una factura, borrar datos— se quedan esperando aprobación humana, y todo queda registrado para poder revisarlo. Lo que el sistema no sabe resolver lo deriva a una persona en lugar de inventar una respuesta.",
  },
  {
    question: "¿Cuánto cuesta y por dónde se empieza?",
    answer:
      "Se empieza por un proceso, el que más tiempo os quite, con un presupuesto cerrado antes de empezar. Automatizar una tarea concreta y una aplicación de gestión completa no son comparables, así que analizamos tu caso y te decimos el coste y qué incluye. Si no encaja con tu presupuesto, te lo decimos y buscamos otra forma de empezar.",
  },
  {
    question: "¿Seguís haciendo webs y marketing?",
    answer:
      "Sí, y seguimos haciéndolo bien: SEO, Google Ads, Meta Ads, redes y desarrollo web. Lo que ha cambiado es el orden con el que lo planteamos: primero que la empresa rinda por dentro y después traer más trabajo a la puerta.",
  },
];
