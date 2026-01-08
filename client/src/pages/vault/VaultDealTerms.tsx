import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { dealTermsJourney } from '@/content/journeys/vault/dealTerms';

export default function VaultDealTerms() {
  return (
    <ScrollytellingPage
      journey={dealTermsJourney}
      heroTitle="DEAL TERMS"
      heroSubtitle="Partnership Structure"
      heroDescription="Mobilization → Monthly operations → Performance fees → Sponsorship model → Buyout option"
      vaultMode="terms"
    />
  );
}
