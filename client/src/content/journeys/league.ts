import { JourneyData } from './types';

export const leagueJourney: JourneyData = {
  id: 'league',
  name: 'League Format',
  sections: [
    {
      id: 'structure',
      title: 'League Structure',
      shortSubtitle: 'Three-Division System',
      narrationScript: 'The Dayrade League operates across three divisions, creating a clear progression path from amateur to professional. This structure maximizes engagement across all skill levels.',
      componentId: 'structure',
      steps: [
        {
          headline: 'Bronze Division',
          body: 'Entry-level competition for new players. Practice tournaments, skill-building challenges, and community events.',
          optionalPopupId: 'leagueStructure'
        },
        {
          headline: 'Silver Division',
          body: 'Intermediate competition with real prizes. Verified players compete for weekly and monthly rewards.'
        },
        {
          headline: 'Gold Division',
          body: 'Elite competition for top performers. Premium prize pools, exclusive content, and advancement opportunities.',
          industryCopy: {
            propFirm: { body: 'Gold Division winners receive direct pathways to funded accounts and capital allocation.' },
            brokerExchange: { body: 'Gold Division competitors unlock institutional-level trading conditions and account benefits.' },
            cryptoCasino: { body: 'Gold Division players compete for premium crypto prizes and platform equity opportunities.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Division system provides clear progression motivation' },
        { pillar: 'Sponsorship', text: 'Division-specific sponsorship tiers available' }
      ]
    },
    {
      id: 'seasons',
      title: 'Seasonal Format',
      shortSubtitle: 'Quarterly Competition',
      narrationScript: 'Each season runs for a quarter, with players competing for seasonal rankings and end-of-season prizes. Fresh starts and promotional opportunities drive continued engagement.',
      componentId: 'seasons',
      steps: [
        {
          headline: 'Quarterly Seasons',
          body: 'Four seasons per year with fresh leaderboards, seasonal themes, and escalating prize pools.'
        },
        {
          headline: 'Seasonal Championships',
          body: 'End-of-season tournaments bring together top performers for championship events and premium prizes.'
        },
        {
          headline: 'Promotion & Relegation',
          body: 'Top performers in each division are promoted to the next tier, while bottom performers face relegation or requalification.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Seasonal resets create re-engagement opportunities' },
        { pillar: 'Sponsorship', text: 'Seasonal title sponsorships available' }
      ]
    },
    {
      id: 'formats',
      title: 'Tournament Formats',
      shortSubtitle: 'Variety & Engagement',
      narrationScript: 'Multiple tournament formats keep competition fresh and accessible. From quick daily challenges to extended monthly competitions, there is a format for every player.',
      componentId: 'formats',
      steps: [
        {
          headline: 'Daily Challenges',
          body: 'Quick 15-minute to 1-hour competitions with instant results and small prizes. High participation, low barrier.'
        },
        {
          headline: 'Weekly Tournaments',
          body: 'Multi-day competitions with cumulative scoring. Larger prizes and higher stakes drive engagement.'
        },
        {
          headline: 'Monthly Championships',
          body: 'Extended competitions with the largest prize pools. Serious competitors demonstrate consistency and skill.'
        },
        {
          headline: 'Special Events',
          body: 'Themed tournaments, celebrity challenges, and partner-sponsored events create buzz and new user acquisition.',
          industryCopy: {
            propFirm: { body: 'Special events include evaluation challenges where winners receive instant funded accounts.' },
            brokerExchange: { body: 'Partner-sponsored events feature exclusive trading conditions and platform integrations.' },
            cryptoCasino: { body: 'NFT drops, airdrop events, and crypto celebrity challenges drive platform excitement.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Format variety maximizes player engagement' },
        { pillar: 'Sponsorship', text: 'Event sponsorship packages available' }
      ]
    },
    {
      id: 'expansion',
      title: 'Asset Class Expansion',
      shortSubtitle: 'Beyond Forex',
      narrationScript: 'The league format expands to cover multiple asset classes, creating opportunities in equities, crypto, commodities, and more. Each asset class brings new audience segments.',
      componentId: 'expansion',
      steps: [
        {
          headline: 'Multi-Asset Leagues',
          body: 'Separate leagues for forex, equities, crypto, commodities, and indices. Players can specialize or compete across asset classes.'
        },
        {
          headline: 'Cross-Asset Championships',
          body: 'Elite events that test performance across multiple asset classes, crowning true market masters.'
        },
        {
          headline: 'New Market Integration',
          body: 'Rapid integration of new asset classes and markets as they emerge, keeping the platform relevant and growing.',
          industryCopy: {
            propFirm: { body: 'Multi-asset leagues help identify traders with diverse skill sets for allocation across strategies.' },
            brokerExchange: { body: 'Asset class expansion aligns with your multi-market product offerings.' },
            cryptoCasino: { body: 'New token listings and prediction markets create fresh tournament opportunities.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'New asset classes bring new audience segments' },
        { pillar: 'Category Ownership Upside', text: 'First-mover advantage in finance esports expansion' }
      ]
    },
    {
      id: 'media',
      title: 'Media Rights',
      shortSubtitle: 'Content & Broadcast',
      narrationScript: 'League competitions generate premium content for broadcast, streaming, and social distribution. Media rights create additional revenue streams and brand exposure.',
      componentId: 'media',
      steps: [
        {
          headline: 'Live Tournament Coverage',
          body: 'Real-time streaming of major events with commentary, analysis, and player spotlights.'
        },
        {
          headline: 'Highlight Distribution',
          body: 'Automated highlight generation and distribution across all social platforms maximizes reach.'
        },
        {
          headline: 'Documentary Content',
          body: 'Long-form content following top players, season storylines, and championship drama builds audience investment.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Broadcast sponsorship and product placement opportunities' },
        { pillar: 'Brand Amplification', text: 'Premium content positions your brand as industry leader' },
        { pillar: 'Category Ownership Upside', text: 'Media asset value grows with league popularity' }
      ]
    }
  ]
};
