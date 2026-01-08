import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { operationsJourney } from '@/content/journeys/vault/operations';

export default function VaultOperations() {
  return (
    <ScrollytellingPage
      journey={operationsJourney}
      heroTitle="DAILY OPERATIONS"
      heroSubtitle="Market-Day Runbook"
      heroDescription="90%+ automation with human-in-the-loop approval gates. Pre-market → Live hours → Post-market → Overnight operations"
      vaultMode="operations"
    />
  );
}
