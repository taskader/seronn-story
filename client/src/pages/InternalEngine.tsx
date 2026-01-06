import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { engineJourney } from '@/content/journeys/engine';

export default function InternalEngine() {
  return (
    <ScrollytellingPage
      journey={engineJourney}
      heroTitle="CONTENT ENGINE"
      heroSubtitle="Autonomous Production Pipeline"
      heroDescription="How we transform tournament moments into multi-platform content at scale, with human oversight at every step."
    />
  );
}
