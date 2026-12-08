import type { ServiceSlug } from '@/data/services';
import { GlassCurtainSvg } from './GlassCurtainSvg';
import { MetalworkSvg } from './MetalworkSvg';
import { PergolaSvg } from './PergolaSvg';
import { RoofSvg } from './RoofSvg';

/** Dibujo técnico de cada servicio, con la clase de interacción al pasar el cursor que le corresponde. */
export const hoverClass: Record<ServiceSlug, string> = {
  'pergolas-bioclimaticas': 'slats-hover',
  'techos-moviles': 'roof-hover',
  'cortinas-de-cristal': 'glass-hover',
  'cerrajeria-metalica': '',
};

export function ServiceDrawing({ slug, className = '', title }: { slug: ServiceSlug; className?: string; title?: string }) {
  switch (slug) {
    case 'pergolas-bioclimaticas':
      return <PergolaSvg className={className} labels={false} title={title} />;
    case 'techos-moviles':
      return <RoofSvg className={className} title={title} />;
    case 'cortinas-de-cristal':
      return <GlassCurtainSvg className={className} title={title} />;
    case 'cerrajeria-metalica':
      return <MetalworkSvg className={className} title={title} />;
  }
}
