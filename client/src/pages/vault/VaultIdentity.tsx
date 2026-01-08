import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { identityJourney } from '@/content/journeys/vault/identity';

export default function VaultIdentity() {
  return (
    <ScrollytellingPage
      journey={identityJourney}
      heroTitle="IDENTITY & MERCH"
      heroSubtitle="Spirit Animals & Physical Products"
      heroDescription="Unique user identities and merchandise that build community and brand advocacy."
      vaultMode="identity"
    />
  );
}
