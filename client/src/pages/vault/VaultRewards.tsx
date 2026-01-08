import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { rewardsJourney } from '@/content/journeys/vault/rewards';

export default function VaultRewards() {
  return (
    <ScrollytellingPage
      journey={rewardsJourney}
      heroTitle="REWARDS & GROWTH"
      heroSubtitle="Engagement That Compounds"
      heroDescription="Points, rewards, and referral mechanics that drive viral growth and retention."
      vaultMode="rewards"
    />
  );
}
