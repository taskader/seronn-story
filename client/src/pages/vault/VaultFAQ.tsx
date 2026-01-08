import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { faqJourney } from '@/content/journeys/vault/faq';

export default function VaultFAQ() {
  return (
    <ScrollytellingPage
      journey={faqJourney}
      heroTitle="FAQ"
      heroSubtitle="Common Questions Answered"
      heroDescription="Answers to frequently asked questions about partnership, economics, and operations."
      vaultMode="faq"
    />
  );
}
