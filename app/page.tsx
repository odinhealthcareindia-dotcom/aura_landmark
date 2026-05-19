import { Hero } from '@/components/sections/hero';
import { Press } from '@/components/sections/press';
import { WhoWeAre } from '@/components/sections/who-we-are';
import { Strategy } from '@/components/sections/strategy';
import { CurrentOffering } from '@/components/sections/current-offering';
import { CtaInvest } from '@/components/sections/cta-invest';
import { Assets } from '@/components/sections/assets';
import { News } from '@/components/sections/news';

export default function HomePage() {
  return (
    <>
      <Hero />
      <Press />
      <WhoWeAre />
      <Strategy />
      <CurrentOffering />
      <CtaInvest />
      <Assets />
      <News />
    </>
  );
}
