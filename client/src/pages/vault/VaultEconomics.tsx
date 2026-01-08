import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { economicsJourney } from '@/content/journeys/vault/economics';

export default function VaultEconomics() {
  return (
    <ScrollytellingPage
      journey={economicsJourney}
      heroTitle="ECONOMICS"
      heroSubtitle="6+ FTE Roles Automated"
      heroDescription="Complete cost transparency, employee offset analysis, and infinite scaling potential"
      vaultMode="economics"
    />
  );
}
