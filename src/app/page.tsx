import { capabilities } from '@/content/capabilities';
import { servicesIn } from '@/content/service-catalog';
import { Audiences, CapabilityBento, Differentiators, HomeHero, HowWeWork, PrismTeaser, ProblemPicker, WhoWeAre, WorkRail } from '@/components/home';
import { CtaBand } from '@/components/ui';
import { LatestPosts, StartHerePosts } from '@/components/LatestPosts';
import type { Metadata } from 'next';
import { withLegacySeo } from '@/lib/seo';

export const metadata: Metadata = withLegacySeo('/', {});

export default function Home() {
  return (
    <>
      <HomeHero />
      <HowWeWork />
      <ProblemPicker />
      <PrismTeaser />
      <WhoWeAre />
      <CapabilityBento named={Object.fromEntries(capabilities.map((c) => [c.slug, servicesIn(c.slug).map((s) => ({ slug: s.slug, name: s.name }))]))} />
      <Audiences />
      <WorkRail />
      <Differentiators />
      <LatestPosts />
      <StartHerePosts />
      <CtaBand />
    </>
  );
}
