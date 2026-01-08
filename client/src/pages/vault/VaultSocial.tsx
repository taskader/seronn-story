import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { socialJourney } from '@/content/journeys/vault/social';

export default function VaultSocial() {
  return (
    <VaultScrollytellingPage
      journey={socialJourney}
      currentSection="social"
      heroTitle="Distribution Engine"
      heroSubtitle="10+ Platforms Simultaneously"
      heroDescription="YouTube, TikTok, Instagram, X, Facebook, Reddit, Discord, Twitch, Bluesky, Threads — all auto-published during market hours"
    />
  );
}
