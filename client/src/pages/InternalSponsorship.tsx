import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { JourneyData } from '@/content/journeys/types';

const sponsorshipJourney: JourneyData = {
  id: 'sponsorship',
  name: 'Sponsorship Inventory',
  sections: [
    {
      id: 'broadcast',
      title: 'Live Broadcast Inventory',
      shortSubtitle: 'Tournament Coverage',
      narrationScript: 'Live tournament broadcasts offer premium sponsorship placements with engaged audiences watching competition in real-time.',
      componentId: 'film',
      steps: [
        {
          headline: 'Broadcast Graphics',
          body: 'Overlays, lower thirds, score bug, intermission cards, and segment bumpers. Visible throughout live tournament coverage.'
        },
        {
          headline: 'Commentary Integration',
          body: 'Sponsored segments, presenter mentions, and branded analysis moments woven into natural broadcast flow.'
        },
        {
          headline: 'Studio Placements',
          body: 'Desk, wall, and monitor placements in the virtual studio environment. Visible in wide shots and segment transitions.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium broadcast inventory during live tournaments' }
      ]
    },
    {
      id: 'platform',
      title: 'Platform Inventory',
      shortSubtitle: 'Dashboard & App',
      narrationScript: 'The tournament dashboard and player apps offer persistent sponsorship placements seen during daily engagement.',
      componentId: 'dashboard',
      steps: [
        {
          headline: 'Dashboard Ad Slots',
          body: 'Banner positions, sidebar modules, and interstitial placements within the tournament dashboard interface.'
        },
        {
          headline: 'Leaderboard Placements',
          body: 'Sponsored leaderboard modules, "Presented by" header credits, and podium sponsor logos.'
        },
        {
          headline: 'Profile Page Modules',
          body: 'Sponsor modules on player profiles, achievement pages, and social card designs.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Daily visibility in platform engagement' }
      ]
    },
    {
      id: 'podcast',
      title: 'Podcast Inventory',
      shortSubtitle: 'Audio Content',
      narrationScript: 'Multi-language podcast network offers traditional audio sponsorship formats with engaged listener audiences.',
      componentId: 'radio',
      steps: [
        {
          headline: 'Pre-Roll & Mid-Roll',
          body: 'Traditional podcast ad placements. Host-read or produced spots placed at natural break points.'
        },
        {
          headline: 'Sponsor Segments',
          body: 'Dedicated segments within episodes. "This analysis brought to you by..." integration.'
        },
        {
          headline: 'Show Title Sponsorship',
          body: 'Full show sponsorship. "The Dayrade Daily, presented by [Partner]" branding across all episodes.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Audio inventory across multi-language podcast network' }
      ]
    },
    {
      id: 'social',
      title: 'Social Inventory',
      shortSubtitle: 'Cross-Platform',
      narrationScript: 'Social media content across twelve platforms offers scalable sponsorship integration with organic reach.',
      componentId: 'platform',
      steps: [
        {
          headline: 'Pinned & Featured Posts',
          body: 'Sponsored posts pinned to profile tops and featured in story highlights across platforms.'
        },
        {
          headline: 'Short Outros',
          body: 'Sponsor tags on short-form content. End cards and "Brought to you by" template integration.'
        },
        {
          headline: 'Graphics Branding',
          body: 'Sponsor logos on highlight graphics, quote cards, and shareable tournament moment images.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Organic reach multiplies paid placement value' },
        { pillar: 'Brand Amplification', text: 'Sponsor visibility in participant-shared content' }
      ]
    },
    {
      id: 'cosponsor',
      title: 'Co-Sponsor Model',
      shortSubtitle: 'Non-Competing Brands',
      narrationScript: 'Like Formula 1 or major soccer leagues, the platform supports multiple aspirational co-sponsors that do not conflict with partner business goals.',
      componentId: 'users',
      steps: [
        {
          headline: 'Partner Primary Rights',
          body: 'Partner gets primary inventory rights for their own brand plus majority share of third-party sponsor revenue from co-sponsor slots.'
        },
        {
          headline: 'Non-Competing Categories',
          body: 'Co-sponsors selected from categories that do not conflict with partner business. Technology, lifestyle, financial tools, media companies.'
        },
        {
          headline: 'Seronn Incentive Share',
          body: 'Dayrade/Seronn keeps a minority share of sponsorship revenue to ensure alignment and ongoing investment in platform growth.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Shared upside keeps all parties aligned' }
      ]
    },
    {
      id: 'managed',
      title: 'Managed Sales Option',
      shortSubtitle: 'We Sell, You Earn',
      narrationScript: 'If partner does not want to manage sponsor sales, Seronn can sell unused inventory with a revenue share. The broadcast never looks empty.',
      componentId: 'megaphone',
      steps: [
        {
          headline: 'Optional Sales Support',
          body: 'Partners who prefer not to manage sponsor relationships can opt into managed sales for unused inventory slots.'
        },
        {
          headline: 'Revenue Share Model',
          body: 'Seronn sells to qualified, non-competing sponsors. Revenue shared with partner. No empty slots on broadcasts.'
        },
        {
          headline: 'Partner Approval Rights',
          body: 'Partner retains approval rights over all co-sponsors. Nothing goes live without explicit partner sign-off.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Maximize inventory value without sales overhead' }
      ]
    },
    {
      id: 'exclusive',
      title: 'Exclusive Package',
      shortSubtitle: 'Ad-Free Option',
      narrationScript: 'If partner wants to block third-party co-sponsors entirely, an exclusive package is available with adjusted economics.',
      componentId: 'shield',
      steps: [
        {
          headline: 'No Third-Party Sponsors',
          body: 'Partner can opt for an exclusive, ad-free experience with no co-sponsor inventory sold to other brands.'
        },
        {
          headline: 'Price Adjustment',
          body: 'Exclusive package includes a price uplift that compensates Seronn for foregone sponsorship revenue opportunity.'
        },
        {
          headline: 'Full Brand Control',
          body: 'Partner brand is the only commercial presence across all inventory. Complete brand environment ownership.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium for complete brand exclusivity' }
      ]
    }
  ]
};

export default function InternalSponsorship() {
  return (
    <ScrollytellingPage
      journey={sponsorshipJourney}
      heroTitle="SPONSORSHIP"
      heroSubtitle="Inventory & Co-Sponsor Model"
      heroDescription="A complete map of sponsorship inventory across broadcast, platform, podcast, and social channels."
    />
  );
}
