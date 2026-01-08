import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { tournamentJourney } from '@/content/journeys/vault/tournament';

export default function VaultTournament() {
  return (
    <ScrollytellingPage
      journey={tournamentJourney}
      heroTitle="LIVE TOURNAMENTS"
      heroSubtitle="Gamified Engagement at Scale"
      heroDescription="Real-time leaderboards, 3-tier divisions, live broadcasts, and comprehensive rewards system"
      vaultMode="tournament"
    />
  );
}
