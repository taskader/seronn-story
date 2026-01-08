import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { featuresJourney } from '@/content/journeys/vault/features';

export default function VaultFeatures() {
  return (
    <ScrollytellingPage
      journey={featuresJourney}
      heroTitle="FEATURE LIBRARY"
      heroSubtitle="Complete Platform Capabilities"
      heroDescription="Comprehensive feature set powering content, engagement, and conversion."
      vaultMode="features"
    />
  );
}
