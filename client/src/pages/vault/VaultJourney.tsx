import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { journeyJourney } from '@/content/journeys/vault/journey';

export default function VaultJourney() {
  return (
    <ScrollytellingPage
      journey={journeyJourney}
      heroTitle="THE JOURNEY"
      heroSubtitle="From Viewer to Partner Customer"
      heroDescription="Every user follows a progression path from discovery to verified partner customer."
      vaultMode="journey"
    />
  );
}
