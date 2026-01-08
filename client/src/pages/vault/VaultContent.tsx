import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { contentJourney } from '@/content/journeys/vault/content';

export default function VaultContent() {
  return (
    <ScrollytellingPage
      journey={contentJourney}
      heroTitle="CONTENT FACTORY"
      heroSubtitle="Zero-Staff Production at Scale"
      heroDescription="Market day broadcasts → clip factory → automated publishing. AI-powered pipeline from signal to distribution"
      vaultMode="content"
    />
  );
}
