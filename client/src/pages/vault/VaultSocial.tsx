import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { socialJourney } from '@/content/journeys/vault/social';

export default function VaultSocial() {
  return (
    <ScrollytellingPage
      journey={socialJourney}
      heroTitle="DISTRIBUTION ENGINE"
      heroSubtitle="10+ Platforms Simultaneously"
      heroDescription="YouTube, TikTok, Instagram, X, Facebook, Reddit, Discord, Twitch, Bluesky, Threads — all auto-published during market hours"
      vaultMode="social"
    />
  );
}
