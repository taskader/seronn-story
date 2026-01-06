import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { overviewJourney } from '@/content/journeys/overview';

export default function Overview() {
  return (
    <ScrollytellingPage
      journey={overviewJourney}
      heroTitle="DAYRADE"
      heroSubtitle="Finance Meets Esports"
      heroDescription="An autonomous tournament platform that acquires customers, builds your brand, and creates a self-sustaining content ecosystem."
    />
  );
}
