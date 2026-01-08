import { VaultScrollytellingPage } from '@/components/VaultScrollytellingPage';
import { contentJourney } from '@/content/journeys/vault/content';

export default function VaultContent() {
  return (
    <VaultScrollytellingPage
      journey={contentJourney}
      currentSection="content"
      heroTitle="Content Factory"
      heroSubtitle="Zero-Staff Production at Scale"
      heroDescription="Market day broadcasts → clip factory → automated publishing. AI-powered pipeline from signal to distribution"
    />
  );
}
