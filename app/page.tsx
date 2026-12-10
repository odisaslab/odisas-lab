import { About } from "@/components/home/About";
import { AiSection } from "@/components/home/AiSection";
import { AuditSection } from "@/components/home/AuditSection";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { Hero } from "@/components/home/Hero";
import { LeadForm } from "@/components/home/LeadForm";
import { Marketing } from "@/components/home/Marketing";
import { Marquee } from "@/components/home/Marquee";
import { Method } from "@/components/home/Method";
import { MidCta } from "@/components/home/MidCta";
import { Problem } from "@/components/home/Problem";
import { Services } from "@/components/home/Services";
import { Simulacion } from "@/components/home/Simulacion";
import { UseCases } from "@/components/home/UseCases";
import { PointerEffects } from "@/components/motion/PointerEffects";
import { ScrollEffects } from "@/components/motion/ScrollEffects";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/data/faq";
import { faqSchema, pageMeta } from "@/lib/seo";

export const metadata = {
  ...pageMeta({
    title: "Odisas Lab · IA y automatización para que tu empresa rinda más",
    description:
      "Integramos inteligencia artificial y automatizamos el trabajo repetitivo de tu empresa: menos horas en tareas sin criterio, menos errores y la misma calidad en menos tiempo. También aplicaciones a medida, web y marketing.",
    path: "/",
  }),
  title: { absolute: "Odisas Lab · IA y automatización para que tu empresa rinda más" },
};

/**
 * Orden de la home (diciembre 2026).
 *
 * El recorrido va del problema a la prueba y de la prueba a la solución:
 *   problema → la IA dentro del proceso → demostración interactiva →
 *   los cuatro pilares → casos de uso → cómo trabajamos → marketing → contacto
 *
 * El marketing va al final a propósito: primero que la empresa rinda por dentro.
 * Los tonos alternan oscuro / claro para que ninguna sección se confunda con la anterior.
 */
export default function HomePage() {
  return (
    <>
      <ScrollEffects />
      <PointerEffects />
      <Hero />
      <Marquee />
      <Problem />
      <AiSection />
      <Simulacion />
      <Services />
      <UseCases />
      <Method />
      <Marketing />
      <AuditSection />
      <About />
      <MidCta />
      <LeadForm />
      <Faq />
      <FinalCta />
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
