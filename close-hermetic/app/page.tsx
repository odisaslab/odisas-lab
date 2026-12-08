import type { Metadata } from 'next';
import { Hero } from '@/components/home/Hero';
import { Marquee } from '@/components/home/Marquee';
import { ServicesBento } from '@/components/home/ServicesBento';
import { RoofSection } from '@/components/home/RoofSection';
import { Difference } from '@/components/home/Difference';
import { WorkTeaser } from '@/components/home/WorkTeaser';
import { Process } from '@/components/home/Process';
import { Testimonials } from '@/components/home/Testimonials';
import { HomeFaq } from '@/components/home/HomeFaq';
import { FinalCta } from '@/components/sections/FinalCta';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/data/site';

export const metadata: Metadata = pageMetadata({
  title: 'Cerramientos de terraza y cerrajería metálica en Madrid | Close Hermetic',
  description: site.description,
  path: '/',
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <ServicesBento />
      <RoofSection />
      <Difference />
      <WorkTeaser />
      <Process />
      <Testimonials />
      <HomeFaq />
      <FinalCta />
    </>
  );
}
