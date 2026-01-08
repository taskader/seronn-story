import { JourneyData } from '../types';

export const tournamentJourney: JourneyData = {
  id: 'vault-tournament',
  name: 'Live Tournaments',
  sections: [
    {
      id: 'division-structure',
      title: 'Three Divisions',
      shortSubtitle: 'Novice, Enthusiast, Pro',
      narrationScript: 'The league operates across three skill-based divisions. Novice for newcomers, Enthusiast for intermediate competitors, and Pro for elite performers. Promotion is earned through performance, not payment.',
      componentId: 'leagueLadder',
      steps: [
        {
          headline: 'Novice Division',
          body: 'Entry-level competition for new players. Lower stakes, skill-building focus, community integration. Everyone starts here.',
          optionalPopupId: 'leagueStructure'
        },
        {
          headline: 'Enthusiast Division',
          body: 'Intermediate competition with real prizes. Verified players compete for weekly and monthly rewards. Consistency matters.',
        },
        {
          headline: 'Pro Division',
          body: 'Elite competition for top performers. Premium prize pools, broadcast features, and advancement opportunities.',
          industryCopy: {
            propFirm: { body: 'Pro Division success indicates readiness for funded account consideration.' },
            brokerExchange: { body: 'Pro Division competitors unlock premium trading conditions and platform features.' },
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
      id: 'real-time-leaderboards',
      title: 'Real-Time Leaderboards',
      shortSubtitle: 'Live Competition Tracking',
      narrationScript: 'Leaderboards update in real-time during market hours. Players see their ranking move, competitors rise and fall, and dramatic moments unfold live.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Live Updates',
          body: 'Rankings update continuously during market hours. Players watch their position change with each trade.',
        },
        {
          headline: 'Dramatic Moments',
          body: 'Big swings, come-from-behind wins, and close finishes captured and highlighted for content.',
        },
        {
          headline: 'Historical Tracking',
          body: 'Season-over-season performance, personal bests, and progression tracked for each player.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Real-time drama creates shareable moments' }
      ]
    },
    {
      id: 'progression-system',
      title: 'Division Progression',
      shortSubtitle: 'Skill-Based Advancement',
      narrationScript: 'Players advance between divisions based on tournament performance. Top performers in each division earn promotion. Skill earns advancement, not spending.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Performance-Based Promotion',
          body: 'Top finishers in Novice advance to Enthusiast. Top Enthusiast players reach Pro. Clear, merit-based progression.',
        },
        {
          headline: 'Seasonal Cycles',
          body: 'Promotion opportunities at end of each season. Fresh starts, new chances, ongoing motivation.',
        },
        {
          headline: 'Badges & Recognition',
          body: 'Promotion badges recognize achievement. Players display their journey from Novice to Pro.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Progression drives ongoing engagement and retention' }
      ]
    },
    {
      id: 'tournament-formats',
      title: 'Tournament Formats',
      shortSubtitle: 'Variety & Flexibility',
      narrationScript: 'Multiple tournament formats keep competition fresh and accessible. Daily sessions, weekly championships, monthly leagues, and special events.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Daily Tournaments',
          body: 'Regular market-day competitions. Quick sessions, immediate results, consistent engagement.',
        },
        {
          headline: 'Weekly Championships',
          body: 'Larger-scale competitions with bigger prizes. Culmination of daily performance.',
        },
        {
          headline: 'Special Events',
          body: 'Themed tournaments, partner-sponsored events, and celebrity challenges. Buzz and acquisition drivers.',
          industryCopy: {
            propFirm: { body: 'Special events include evaluation challenges with expedited funded account consideration.' },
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
      id: 'live-broadcasts',
      title: 'Live Broadcasts',
      shortSubtitle: 'Tournament Coverage',
      narrationScript: 'Tournament action streams live on Twitch and YouTube. Virtual commentators provide play-by-play, player spotlights, and dramatic moment coverage.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Real-Time Commentary',
          body: 'Virtual commentator personas provide live analysis during tournament sessions. Consistent characters, engaging presentation.',
        },
        {
          headline: 'Player Spotlights',
          body: 'Top performers, rising stars, and dramatic stories highlighted during broadcasts.',
        },
        {
          headline: 'Interactive Elements',
          body: 'Chat integration, predictions, polls, and community engagement during live streams.',
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium live broadcast sponsorship inventory' },
        { pillar: 'Brand Amplification', text: 'Live content creates appointment viewing' }
      ]
    },
    {
      id: 'rewards-prizes',
      title: 'Rewards & Prizes',
      shortSubtitle: 'Performance Incentives',
      narrationScript: 'Tournament performance earns real rewards. Points, badges, prizes, and progression opportunities motivate engagement and create advocacy.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Point Earnings',
          body: 'Performance in tournaments earns reward points. Points redeemable for entries, upgrades, and perks.',
          optionalPopupId: 'rewardsSystem'
        },
        {
          headline: 'Prize Pools',
          body: 'Cash, credits, and prizes for top performers. Division-appropriate rewards for all levels.',
        },
        {
          headline: 'Partner Benefits',
          body: 'Premium prizes tied to partner account creation. Incentive to become your customer.',
          industryCopy: {
            propFirm: { body: 'Top performers earn pathway to funded account evaluation.' },
            brokerExchange: { body: 'Winners receive trading credits and premium account benefits.' },
            cryptoCasino: { body: 'Compete for crypto prizes and exclusive platform benefits.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Prize structure drives partner account creation' }
      ]
    },
    {
      id: 'expansion-potential',
      title: 'Expansion Potential',
      shortSubtitle: 'Beyond US Equities',
      narrationScript: 'The current beta focuses on US equities. The same system replicates to crypto, FX, commodities, and other asset classes as separate league instances.',
      componentId: 'accessGate',
      steps: [
        {
          headline: 'Current: US Equities',
          body: 'Beta operates on US equities. Liquid, regulated, well-understood market for proof of concept.',
        },
        {
          headline: 'Crypto Expansion',
          body: 'Crypto leagues with 24/7 trading, prediction elements, and global participation.',
          industryCopy: {
            cryptoCasino: { body: 'Crypto leagues, prediction markets, and token-based prizes create engagement.' }
          }
        },
        {
          headline: 'FX & Commodities',
          body: 'Additional asset class leagues as replicas of the same system. Global market coverage.',
        },
        {
          headline: 'Multi-Language',
          body: 'Tournament commentary and content in multiple languages for global market access.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'New asset classes bring new audience segments' },
        { pillar: 'Category Ownership Upside', text: 'First-mover in finance esports expansion' }
      ]
    }
  ]
};
