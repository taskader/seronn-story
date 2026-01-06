import { JourneyData } from './types';

export const leagueJourney: JourneyData = {
  id: 'league',
  name: 'League Format',
  sections: [
    {
      id: 'divisions',
      title: 'Three Divisions',
      shortSubtitle: 'Novice, Enthusiast, Pro',
      narrationScript: 'The league operates across three divisions: Novice, Enthusiast, and Pro. Clear progression path with promotion based on performance, not payment.',
      componentId: 'trophy',
      steps: [
        {
          headline: 'Novice Division',
          body: 'Entry-level competition for new players. Lower stakes, skill-building focus, community integration. Promotion to Enthusiast based on tournament performance.',
          optionalPopupId: 'leagueStructure'
        },
        {
          headline: 'Enthusiast Division',
          body: 'Intermediate competition with real prizes. Verified players compete for weekly and monthly rewards. Demonstrating consistency matters.'
        },
        {
          headline: 'Pro Division',
          body: 'Elite competition for top performers. Premium prize pools, broadcast features, and advancement opportunities.',
          industryCopy: {
            propFirm: { body: 'Pro Division success can indicate readiness for funded account consideration.' },
            brokerExchange: { body: 'Pro Division competitors may unlock premium trading conditions and platform features.' },
            cryptoCasino: { body: 'Pro Division players compete for premium crypto prizes and exclusive opportunities.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Division system creates clear progression motivation' },
        { pillar: 'Sponsorship', text: 'Division-specific sponsorship tiers available' }
      ]
    },
    {
      id: 'seasons',
      title: 'Seasonal Structure',
      shortSubtitle: 'Fresh Starts & Championships',
      narrationScript: 'Seasons create rhythm. Fresh leaderboards, promotional opportunities, and championship events drive continued engagement and re-activation.',
      componentId: 'star',
      steps: [
        {
          headline: 'Seasonal Resets',
          body: 'Periodic fresh starts with new leaderboards and themes. Re-engagement opportunities for lapsed users, fresh challenges for active players.'
        },
        {
          headline: 'Seasonal Championships',
          body: 'End-of-season events bring together top performers for championship tournaments with premium prizes and broadcast attention.'
        },
        {
          headline: 'Promotion & Badges',
          body: 'Top performers in each division earn promotion to the next tier. Seasonal badges recognize achievement and create social proof.'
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
      shortSubtitle: 'Variety Keeps It Fresh',
      narrationScript: 'Multiple formats keep competition accessible and engaging. We support various tournament durations and structures to match different player preferences and schedules.',
      componentId: 'layers',
      steps: [
        {
          headline: 'Format Flexibility',
          body: 'The platform supports various tournament formats, from quick sessions to extended competitions. Format mix tailored to partner goals and audience preferences.'
        },
        {
          headline: 'Special Events',
          body: 'Themed tournaments, partner-sponsored events, and celebrity challenges create buzz and drive new user acquisition.',
          industryCopy: {
            propFirm: { body: 'Special events can include evaluation challenges where top performers receive expedited consideration.' },
            brokerExchange: { body: 'Partner-sponsored events feature exclusive trading conditions and platform showcases.' },
            cryptoCasino: { body: 'Special drops, prediction events, and community challenges drive platform excitement.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Format variety maximizes player engagement' },
        { pillar: 'Sponsorship', text: 'Event sponsorship packages available' }
      ]
    },
    {
      id: 'asset-expansion',
      title: 'Asset Class Expansion',
      shortSubtitle: 'Beyond Equities',
      narrationScript: 'The beta focuses on US equities. The system is designed for expansion to crypto, FX, index CFDs where allowed, commodities, rates, and ETFs as separate league instances.',
      componentId: 'trending',
      steps: [
        {
          headline: 'Current Focus: US Equities',
          body: 'The beta operates on US equities, demonstrating the tournament format and content engine with a well-regulated, liquid market.'
        },
        {
          headline: 'Expansion Ready',
          body: 'League instances for crypto, FX, commodities, indices, and other asset classes can be launched as replicas of the same system.',
          industryCopy: {
            propFirm: { body: 'Multi-asset leagues can help identify traders with diverse skill sets across strategy types.' },
            brokerExchange: { body: 'Asset class expansion aligns with your multi-market product offerings.' },
            cryptoCasino: { body: 'Crypto leagues, prediction markets, and new token coverage create fresh opportunities.' }
          }
        },
        {
          headline: 'Side Challenges',
          body: 'Predictive side challenges using reward points create additional engagement without requiring licensed wagering infrastructure.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'New asset classes bring new audience segments' },
        { pillar: 'Category Ownership Upside', text: 'First-mover advantage in finance esports expansion' }
      ]
    },
    {
      id: 'media',
      title: 'Media Value',
      shortSubtitle: 'Content & Broadcast',
      narrationScript: 'League competitions generate premium content for broadcast, streaming, and social. Owned media with consistent characters and production values.',
      componentId: 'film',
      steps: [
        {
          headline: 'Live Tournament Coverage',
          body: 'Real-time streaming on Twitch and YouTube with commentary from our influencer characters. Analysis, player spotlights, and moment capture.'
        },
        {
          headline: 'Highlight Distribution',
          body: 'Automated highlight generation and distribution across all social platforms. Key moments, upsets, and storylines captured and shared.'
        },
        {
          headline: 'Ancillary Shows',
          body: 'Daily shows, post-match analysis, podcasts, and documentary content. Always-on content schedule builds audience between events.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Broadcast and podcast sponsorship inventory' },
        { pillar: 'Brand Amplification', text: 'Premium content positions your brand as industry leader' },
        { pillar: 'Category Ownership Upside', text: 'Media asset value grows with league audience' }
      ]
    }
  ]
};
