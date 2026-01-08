import { JourneyData } from '../types';

export const identityJourney: JourneyData = {
  id: 'vault-identity',
  name: 'Identity & Merch',
  sections: [
    {
      id: 'spirit-animals',
      title: 'Spirit Animals',
      shortSubtitle: 'Unique User Identity',
      narrationScript: 'Every user receives a unique AI-generated Spirit Animal avatar that becomes their identity across the platform.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'AI Generation',
          body: 'Custom Spirit Animal avatars generated using AI based on user preferences and trading personality.'
        },
        {
          headline: 'Evolving Avatars',
          body: 'Spirit Animals evolve and gain accessories as users progress through levels and achievements.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Unique identity drives social sharing' }
      ]
    },
    {
      id: 'player-cards',
      title: 'Player Cards',
      shortSubtitle: 'Shareable Stats',
      narrationScript: 'Dynamic player cards showcase user achievements, tournament results, and trading stats in a shareable format.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Stats Display',
          body: 'Win rate, tournament placements, points balance, and badges all visible on player cards.'
        },
        {
          headline: 'Social Sharing',
          body: 'One-click sharing to social platforms with automatically generated preview images.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Organic reach through user sharing' }
      ]
    },
    {
      id: 'merchandise',
      title: 'Merchandise',
      shortSubtitle: 'Physical Products',
      narrationScript: 'Custom merchandise featuring Spirit Animals and Dayrade branding, purchasable with points or cash.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Custom Prints',
          body: 'Spirit Animal artwork on apparel, accessories, and collectibles.'
        },
        {
          headline: 'Limited Editions',
          body: 'Exclusive merchandise drops for tournament winners and special events.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Physical brand presence in daily life' }
      ]
    },
    {
      id: 'badges-achievements',
      title: 'Badges & Achievements',
      shortSubtitle: 'Recognition System',
      narrationScript: 'Achievement badges recognize milestones and special accomplishments, displayed on profiles and player cards.',
      componentId: 'leagueLadder',
      steps: [
        {
          headline: 'Achievement Categories',
          body: 'Badges for tournament wins, streaks, referrals, content engagement, and special events.'
        },
        {
          headline: 'Rare Badges',
          body: 'Limited-edition badges for early adopters, beta testers, and exceptional achievements.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Achievement hunting drives engagement' }
      ]
    }
  ]
};
