import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { operationsJourney } from '@/content/journeys/vault/operations';

export default function VaultOperations() {
  return (
    <VaultScrollytellingPage
      journey={operationsJourney}
      currentSection="operations"
      heroTitle="Daily Operations"
      heroSubtitle="Market-Day Runbook"
      heroDescription="90%+ automation with human-in-the-loop approval gates. Pre-market → Live hours → Post-market → Overnight operations"
    />
  );
}
