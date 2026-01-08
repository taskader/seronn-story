import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { communityJourney } from '@/content/journeys/vault/community';

export default function VaultCommunity() {
  return (
    <VaultScrollytellingPage
      journey={communityJourney}
      currentSection="community"
      heroTitle="Community Engine"
      heroSubtitle="Users Become Advocates"
      heroDescription="Spirit animals, player cards, badges, points economy, and viral sharing create self-sustaining growth"
    />
  );
}
