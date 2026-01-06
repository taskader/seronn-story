import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { leagueJourney } from '@/content/journeys/league';

export default function League() {
  return (
    <ScrollytellingPage
      journey={leagueJourney}
      heroTitle="THE LEAGUE"
      heroSubtitle="3 Divisions, Seasons, Badges"
      heroDescription="A structured competitive format with promotion paths, performance badges, and media value."
    />
  );
}
