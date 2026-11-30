import { getTranslations } from 'next-intl/server';
import dynamic from 'next/dynamic';
import { Hero } from '@/components/home/Hero';
import { BlueParticles } from '@/components/home/BlueParticles';
import { IconMarquee } from '@/components/home/IconMarquee';
import { InnovationSection } from '@/components/home/InnovationSection';
import { PhilosophySection } from '@/components/home/PhilosophySection';
import { ArchitectureSection } from '@/components/home/ArchitectureSection';

import BracketsSectionClient from '@/components/home/BracketsSectionClient';

// Heavy/interactive sections loaded only when needed
const JoinSection = dynamic(
  () => import('@/components/home/JoinSection').then(m => ({ default: m.JoinSection }))
);
const ShowcaseSection = dynamic(
  () => import('@/components/home/ShowcaseSection').then(m => ({ default: m.ShowcaseSection }))
);
const PillarsSection = dynamic(
  () => import('@/components/home/PillarsSection').then(m => ({ default: m.PillarsSection }))
);
const GiantsSection = dynamic(
  () => import('@/components/home/GiantsSection').then(m => ({ default: m.GiantsSection }))
);
const CTASection = dynamic(
  () => import('@/components/home/CTASection').then(m => ({ default: m.CTASection }))
);
const ReviewsSection = dynamic(
  () => import('@/components/home/ReviewsSection').then(m => ({ default: m.ReviewsSection }))
);

export default async function HomePage() {
  const t = await getTranslations('HomePage');

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "By Luxor",
    "url": "https://www.luxorintelligence.com",
    "logo": "https://www.luxorintelligence.com/logo.png",
    "sameAs": [
      "https://x.com/luxor_standard",
      "https://www.instagram.com/luxor_standard/",
      "https://github.com/byluxor"
    ]
  };

  return (
    <div className="-mt-16 flex flex-col min-h-screen bg-black overflow-hidden font-sans">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <Hero
        eyebrow={t('eyebrow')}
        title={t('title')}
        subtitle={t('subtitle')}
        mission={t('hero_mission')}
        cta={t('hero_cta')}
      />

      <BlueParticles />

      <IconMarquee />

      <InnovationSection />
      <PhilosophySection />
      <ArchitectureSection />

      <BracketsSectionClient />

      <JoinSection />

      <ShowcaseSection />

      <PillarsSection />

      <GiantsSection />

      <CTASection />

      <ReviewsSection />
    </div>
  );
}
