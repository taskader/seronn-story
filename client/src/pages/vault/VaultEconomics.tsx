import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { economicsJourney } from '@/content/journeys/vault/economics';

export default function VaultEconomics() {
  return (
    <VaultScrollytellingPage
      journey={economicsJourney}
      currentSection="economics"
      heroTitle="Economics"
      heroSubtitle="6+ FTE Roles Automated"
      heroDescription="Complete cost transparency, employee offset analysis, and infinite scaling potential"
    />
  );
}
