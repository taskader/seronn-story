import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { overviewJourney } from '@/content/journeys/overview';
import { JourneySection } from '@/content/journeys/types';
import { GenericSection } from '@/components/GenericSection';

function renderSection(section: JourneySection, index: number, props: { scrollProgress: number; chapterProgress: number }) {
  return (
    <GenericSection
      section={section}
      scrollProgress={props.scrollProgress}
      chapterProgress={props.chapterProgress}
    />
  );
}

export default function Overview() {
  return (
    <ScrollytellingPage
      journey={overviewJourney}
      renderSection={renderSection}
      heroTitle="DAYRADE"
      heroSubtitle="Trading Tournaments Meet Media Empire"
      heroDescription="Transform your brand into a self-sustaining ecosystem that acquires customers, builds brand, and generates revenue."
    />
  );
}
