import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { ecosystemJourney } from '@/content/journeys/vault/ecosystem';

export default function VaultEcosystem() {
  return (
    <ScrollytellingPage
      journey={ecosystemJourney}
      heroTitle="THE ECOSYSTEM"
      heroSubtitle="15 Stages from Signal to Advocate"
      heroDescription="AI scrapes signals → auto-edits clips → multi-platform distribution → organic reach → user conversion → tournament engagement → viral advocacy loop"
      vaultMode="ecosystem"
    />
  );
}
