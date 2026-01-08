import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { componentsJourney } from '@/content/journeys/vault/components';

export default function VaultComponents() {
  return (
    <ScrollytellingPage
      journey={componentsJourney}
      heroTitle="COMPONENT LIBRARY"
      heroSubtitle="Building Blocks"
      heroDescription="Reusable UI and content components that power the platform experience."
      vaultMode="components"
    />
  );
}
