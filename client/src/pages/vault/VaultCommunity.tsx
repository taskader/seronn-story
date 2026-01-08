import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { communityJourney } from '@/content/journeys/vault/community';

export default function VaultCommunity() {
  return (
    <ScrollytellingPage
      journey={communityJourney}
      heroTitle="COMMUNITY ENGINE"
      heroSubtitle="Users Become Advocates"
      heroDescription="Spirit animals, player cards, badges, points economy, and viral sharing create self-sustaining growth"
      vaultMode="community"
    />
  );
}
