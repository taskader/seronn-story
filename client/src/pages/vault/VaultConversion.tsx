import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { conversionJourney } from '@/content/journeys/vault/conversion';

export default function VaultConversion() {
  return (
    <ScrollytellingPage
      journey={conversionJourney}
      heroTitle="WEBSITE CONVERSION"
      heroSubtitle="Optimized Funnels That Convert"
      heroDescription="Every touchpoint optimized to move users through the conversion funnel efficiently."
      vaultMode="conversion"
    />
  );
}
