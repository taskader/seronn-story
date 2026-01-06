import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { funnelJourney } from '@/content/journeys/funnel';

export default function Funnel() {
  return (
    <ScrollytellingPage
      journey={funnelJourney}
      heroTitle="CONVERSION FUNNEL"
      heroSubtitle="Viewer to Partner Customer"
      heroDescription="The journey from casual viewer to verified player to exclusive partner customer handoff."
    />
  );
}
