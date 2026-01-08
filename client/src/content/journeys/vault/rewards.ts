import { JourneyData } from '../types';

export const rewardsJourney: JourneyData = {
  id: 'vault-rewards',
  name: 'Rewards & Growth',
  sections: [
    {
      id: 'points-system',
      title: 'Points System',
      shortSubtitle: 'Engagement Currency',
      narrationScript: 'Every interaction earns points. Watch content, participate in chat, enter tournaments, refer friends - all rewarded.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Earning Mechanics',
          body: 'Points earned for watching content, chat engagement, tournament entry, referrals, and social sharing.'
        },
        {
          headline: 'Multipliers',
          body: 'Streak bonuses and special events multiply earning potential for active users.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Gamified engagement increases retention' }
      ]
    },
    {
      id: 'redemption-options',
      title: 'Redemption Options',
      shortSubtitle: 'Valuable Rewards',
      narrationScript: 'Points unlock real value - merchandise, tournament entries, premium features, and partner offers.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Merchandise Store',
          body: 'Custom Spirit Animal merchandise, trading apparel, and exclusive collectibles.'
        },
        {
          headline: 'Platform Perks',
          body: 'Premium features, custom avatars, chat badges, and tournament bypasses.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'User-generated brand advocacy' }
      ]
    },
    {
      id: 'referral-program',
      title: 'Referral Program',
      shortSubtitle: 'Viral Growth Engine',
      narrationScript: 'Users earn significant rewards for bringing friends into the ecosystem, creating organic viral loops.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Referral Tracking',
          body: 'Unique referral codes track new user acquisition with attribution through verification.'
        },
        {
          headline: 'Tiered Rewards',
          body: 'Bonus points for each verified referral, with escalating rewards for high-volume advocates.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Organic user acquisition at minimal cost' }
      ]
    },
    {
      id: 'leaderboard-rewards',
      title: 'Leaderboard Rewards',
      shortSubtitle: 'Tournament Prizes',
      narrationScript: 'Top performers in tournaments earn exclusive rewards, recognition, and partner incentives.',
      componentId: 'leagueLadder',
      steps: [
        {
          headline: 'Weekly Prizes',
          body: 'Cash equivalents, merchandise, and partner-sponsored rewards for weekly leaders.'
        },
        {
          headline: 'Monthly Championships',
          body: 'Grand prizes for monthly tournament winners including exclusive experiences.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Competition drives engagement and conversion' }
      ]
    }
  ]
};
