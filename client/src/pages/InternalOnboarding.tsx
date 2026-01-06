import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { funnelJourney } from '@/content/journeys/funnel';

export default function InternalOnboarding() {
  return (
    <ScrollytellingPage
      journey={funnelJourney}
      heroTitle="CONVERSION FUNNEL"
      heroSubtitle="Viewer to Partner Customer"
      heroDescription="The complete journey from content discovery to qualified acquisition event and exclusive partner handoff."
    />
  );
}
