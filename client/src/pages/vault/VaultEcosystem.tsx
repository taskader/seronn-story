import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { ecosystemJourney } from '@/content/journeys/vault/ecosystem';

export default function VaultEcosystem() {
  return (
    <VaultScrollytellingPage
      journey={ecosystemJourney}
      currentSection="ecosystem"
      heroTitle="The Ecosystem"
      heroSubtitle="15 Stages from Signal to Advocate"
      heroDescription="AI scrapes signals → auto-edits clips → multi-platform distribution → organic reach → user conversion → tournament engagement → viral advocacy loop"
    />
  );
}
