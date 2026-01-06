import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { engineJourney } from '@/content/journeys/engine';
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

export default function Engine() {
  return (
    <ScrollytellingPage
      journey={engineJourney}
      renderSection={renderSection}
      heroTitle="AUTONOMOUS ENGINE"
      heroSubtitle="Content & Operations Automation"
      heroDescription="How we transform market data into multi-platform content without exposing the how."
    />
  );
}
