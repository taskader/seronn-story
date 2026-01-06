import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { leagueJourney } from '@/content/journeys/league';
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

export default function League() {
  return (
    <ScrollytellingPage
      journey={leagueJourney}
      renderSection={renderSection}
      heroTitle="THE LEAGUE"
      heroSubtitle="3 Divisions, Seasons, Promotion & Expansion"
      heroDescription="A structured competitive format that drives engagement and creates media value."
    />
  );
}
