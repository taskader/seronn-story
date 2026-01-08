import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { tournamentJourney } from '@/content/journeys/vault/tournament';

export default function VaultTournament() {
  return (
    <VaultScrollytellingPage
      journey={tournamentJourney}
      currentSection="tournament"
      heroTitle="Live Tournaments"
      heroSubtitle="Gamified Engagement at Scale"
      heroDescription="Real-time leaderboards, 3-tier divisions, live broadcasts, and comprehensive rewards system"
    />
  );
}
