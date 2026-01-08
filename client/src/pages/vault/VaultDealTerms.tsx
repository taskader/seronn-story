import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { dealTermsJourney } from '@/content/journeys/vault/dealTerms';

export default function VaultDealTerms() {
  return (
    <VaultScrollytellingPage
      journey={dealTermsJourney}
      currentSection="terms"
      heroTitle="Deal Terms"
      heroSubtitle="Partnership Structure"
      heroDescription="Mobilization → Monthly operations → Performance fees → Sponsorship model → Buyout option"
    />
  );
}
