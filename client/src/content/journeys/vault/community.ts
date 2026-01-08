import { JourneyData } from '../types';

export const communityJourney: JourneyData = {
  id: 'vault-community',
  name: 'Community Engine',
  sections: [
    {
      id: 'spirit-animals',
      title: 'Spirit Animal System',
      shortSubtitle: 'Identity Beyond Bulls & Bears',
      narrationScript: 'Every user receives a Spirit Animal avatar that reflects their trading personality. These anthropomorphic personas become personal brands users invest in emotionally.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Personal Identity',
          body: 'Users select a Spirit Animal that represents their trading style. Wolves, foxes, owls, bears, ravens, and more.',
        },
        {
          headline: 'Creative Freedom',
          body: 'Spirit Animals unlock massive creative range beyond traditional bulls, bears, and candle charts.',
        },
        {
          headline: 'Emotional Investment',
          body: 'Users invest in their avatar\'s development. Upgrades, cosmetics, and evolution create attachment.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Identity investment drives organic sharing' },
        { pillar: 'Customer Acquisition', text: 'Unique identity creates differentiation' }
      ]
    },
    {
      id: 'avatar-evolution',
      title: 'Avatar Evolution',
      shortSubtitle: 'Growth Through Achievement',
      narrationScript: 'Avatars evolve with user achievement. Performance, engagement, and advocacy earn upgrades. Visual progression creates aspiration.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Base Avatars',
          body: 'All users start with a base Spirit Animal. Clean, recognizable, ready for customization.',
        },
        {
          headline: 'Upgrade Paths',
          body: 'Points and achievements unlock avatar upgrades. Visual evolution reflects player progression.',
        },
        {
          headline: 'Rare Variants',
          body: 'Limited edition variants for special achievements. Status symbols within the community.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Evolution drives continued engagement' }
      ]
    },
    {
      id: 'player-cards',
      title: 'Player Cards',
      shortSubtitle: 'Shareable Social Proof',
      narrationScript: 'Every user has a player card at dayra.de. Stats, badges, achievements, and avatar displayed. Designed for sharing across social platforms.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Profile Pages',
          body: 'Personal dayra.de URLs display player stats, badges, tournament history, and achievements.',
        },
        {
          headline: 'Social Optimization',
          body: 'Player cards designed with Open Graph tags for beautiful social sharing previews.',
        },
        {
          headline: 'Achievement Display',
          body: 'Badges, division status, season highlights all visible on player cards.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Player cards drive organic social sharing' }
      ]
    },
    {
      id: 'badge-system',
      title: 'Badge System',
      shortSubtitle: 'Recognition & Status',
      narrationScript: 'Badges create visible status and aspiration. Verification badges, performance badges, and community badges all earned through action.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Identity Badges',
          body: 'Verified badge, Player badge, division badges. Core status indicators.',
        },
        {
          headline: 'Performance Badges',
          body: 'Player of the Day, Best Risk Management, Most Improved, Comeback of the Week, Streak Master.',
        },
        {
          headline: 'Community Badges',
          body: 'Funniest Comment, Best Post, Top Contributor, Community MVP. Recognition beyond trading.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Badge sharing creates organic reach' },
        { pillar: 'Customer Acquisition', text: 'Badge collectors show higher retention' }
      ]
    },
    {
      id: 'points-economy',
      title: 'Points Economy',
      shortSubtitle: 'Earn & Redeem',
      narrationScript: 'Reward points are the currency of engagement. Earned through performance, advocacy, and participation. Redeemable for entries, upgrades, and perks.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Earning Points',
          body: 'Tournament performance, content sharing, friend invites, achievement unlocks all earn points.',
          optionalPopupId: 'rewardsSystem'
        },
        {
          headline: 'Redemption Options',
          body: 'Tournament entries, avatar upgrades, badge unlocks, cosmetics, profile boosts, and community perks.',
        },
        {
          headline: 'Advocacy Multipliers',
          body: 'Sharing and inviting earns bonus points. System incentivizes organic growth.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Points system drives advocacy and referrals' }
      ]
    },
    {
      id: 'merch-system',
      title: 'Merch System',
      shortSubtitle: 'Physical Brand Presence',
      narrationScript: 'Users can redeem points to unlock merch designs featuring their Spirit Animal. They pay for materials and shipping, you get physical brand presence.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Design Unlocks',
          body: 'Points unlock merch designs. Shirts, hoodies, accessories featuring Spirit Animals.',
        },
        {
          headline: 'User Pays Materials',
          body: 'User covers printing and shipping costs. Platform facilitates, no inventory risk.',
        },
        {
          headline: 'Walking Billboards',
          body: 'Users proudly wear their Spirit Animal. Physical brand presence in the real world.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Physical merch extends brand reach' }
      ]
    },
    {
      id: 'viral-sharing',
      title: 'Viral Sharing',
      shortSubtitle: 'User-Generated Growth',
      narrationScript: 'Every achievement comes with shareable content. Tournament wins, badge unlocks, avatar upgrades all designed for social posting.',
      componentId: 'accessGate',
      steps: [
        {
          headline: 'Achievement Graphics',
          body: 'Every badge, win, and milestone comes with share-ready graphics optimized for social platforms.',
        },
        {
          headline: 'One-Click Sharing',
          body: 'Share buttons integrated throughout the experience. Minimum friction, maximum sharing.',
        },
        {
          headline: 'Organic Reach',
          body: 'Every share exposes your brand to the user\'s network. Free acquisition at scale.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'User sharing reduces acquisition costs' },
        { pillar: 'Brand Amplification', text: 'Participant content extends reach exponentially' }
      ]
    },
    {
      id: 'advocate-development',
      title: 'Advocate Development',
      shortSubtitle: 'Users Become Ambassadors',
      narrationScript: 'The most engaged users become organic advocates. They create content, host watch parties, recruit friends, and champion your brand without compensation.',
      componentId: 'termsLock',
      steps: [
        {
          headline: 'Natural Advocacy',
          body: 'Identity investment and achievement create organic advocates. No ambassador program needed.',
        },
        {
          headline: 'Content Creation',
          body: 'Top users create their own content featuring their Spirit Animals and achievements.',
        },
        {
          headline: 'Community Leadership',
          body: 'Engaged users help moderate, mentor newcomers, and build community culture.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Organic advocates drive free growth' },
        { pillar: 'Employee Offset', text: 'Community self-moderates at scale' }
      ]
    }
  ]
};
