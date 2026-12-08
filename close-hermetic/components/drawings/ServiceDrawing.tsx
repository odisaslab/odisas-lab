import type { ServiceSlug } from '@/data/services';
import { GateScene, GlassScene, PergolaScene, RoofScene } from './ServiceScenes';

/**
 * Escena ilustrada de cada servicio. Se anima cuando un contenedor con [data-play]
 * entra en pantalla (ver RevealObserver).
 */
export function ServiceDrawing({ slug, className = '', title }: { slug: ServiceSlug; className?: string; title?: string }) {
  switch (slug) {
    case 'pergolas-bioclimaticas':
      return <PergolaScene className={className} title={title} />;
    case 'techos-moviles':
      return <RoofScene className={className} title={title} />;
    case 'cortinas-de-cristal':
      return <GlassScene className={className} title={title} />;
    case 'cerrajeria-metalica':
      return <GateScene className={className} title={title} />;
  }
}
