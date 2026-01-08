import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { activationJourney } from '@/content/journeys/vault/activation';

export default function VaultActivation() {
  return (
    <ScrollytellingPage
      journey={activationJourney}
      heroTitle="ACTIVATION PLAN"
      heroSubtitle="From Contract to Launch"
      heroDescription="Structured activation process from partner onboarding to full public launch."
      vaultMode="activation"
    />
  );
}
