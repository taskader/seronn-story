import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { techJourney } from '@/content/journeys/vault/tech';

export default function VaultTech() {
  return (
    <ScrollytellingPage
      journey={techJourney}
      heroTitle="TECH ARCHITECTURE"
      heroSubtitle="Enterprise-Grade Infrastructure"
      heroDescription="Cloud-native architecture built for scale, security, and global distribution."
      vaultMode="tech"
    />
  );
}
