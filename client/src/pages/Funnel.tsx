import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { funnelJourney } from '@/content/journeys/funnel';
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

export default function Funnel() {
  return (
    <ScrollytellingPage
      journey={funnelJourney}
      renderSection={renderSection}
      heroTitle="THE FUNNEL"
      heroSubtitle="Viewer to User to Verified to Player"
      heroDescription="The onboarding gates, rewards, badges, and advocacy loops that convert attention into action."
    />
  );
}
