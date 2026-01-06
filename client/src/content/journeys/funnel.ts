import { JourneyData } from './types';

export const funnelJourney: JourneyData = {
  id: 'funnel',
  name: 'Viewer to Player',
  sections: [
    {
      id: 'viewer',
      title: 'Viewer Stage',
      shortSubtitle: 'First Contact',
      narrationScript: 'The journey begins when a viewer encounters your branded content on social media. High-quality market analysis and tournament highlights capture attention and establish credibility.',
      componentId: 'viewer',
      steps: [
        {
          headline: 'Content Discovery',
          body: 'Viewers discover your brand through viral content on Instagram, TikTok, YouTube, X, and other platforms.',
          industryCopy: {
            propFirm: { body: 'Aspiring funded traders discover your brand through market analysis and success stories from funded traders.' },
            brokerExchange: { body: 'Active traders discover your platform through market commentary and execution quality showcases.' },
            cryptoCasino: { body: 'Crypto enthusiasts discover your platform through market predictions and winning trade highlights.' }
          }
        },
        {
          headline: 'Engagement Hooks',
          body: 'Comment responses, polls, and interactive content convert passive viewers into engaged followers.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Organic reach builds awareness at zero media cost' }
      ]
    },
    {
      id: 'user',
      title: 'User Stage',
      shortSubtitle: 'Platform Entry',
      narrationScript: 'Engaged viewers become users when they create an account on your tournament dashboard. Gamified onboarding increases completion rates significantly.',
      componentId: 'user',
      steps: [
        {
          headline: 'Frictionless Registration',
          body: 'Social login, progressive profiling, and gamified onboarding maximize conversion from viewer to registered user.',
          optionalPopupId: 'funnelMechanics'
        },
        {
          headline: 'Welcome Rewards',
          body: 'New users receive tournament entry credits, practice mode access, and community introduction to drive early engagement.'
        },
        {
          headline: 'Skill Assessment',
          body: 'Practice tournaments establish baseline skill levels and introduce users to the competitive format.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Gamified onboarding increases sign-up completion by 65%' }
      ]
    },
    {
      id: 'verified',
      title: 'Verified Stage',
      shortSubtitle: 'Identity Confirmation',
      narrationScript: 'Users who complete identity verification unlock access to real tournaments and prizes. Verification creates a layer of qualified leads with confirmed intent.',
      componentId: 'verified',
      steps: [
        {
          headline: 'Identity Verification',
          body: 'KYC/AML compliant verification unlocks access to real tournaments, prizes, and advanced features.',
          industryCopy: {
            propFirm: { body: 'Verified users demonstrate serious intent to pursue funded trading accounts.' },
            brokerExchange: { body: 'Verification satisfies regulatory requirements and qualifies users for live trading accounts.' },
            cryptoCasino: { body: 'Verified users gain access to real crypto prizes and premium tournament tiers.' }
          }
        },
        {
          headline: 'Tier Unlocks',
          body: 'Verification unlocks premium tournament tiers, larger prize pools, and exclusive content access.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Verified users are 8x more likely to convert to paying customers' }
      ]
    },
    {
      id: 'player',
      title: 'Player Stage',
      shortSubtitle: 'Active Competitor',
      narrationScript: 'Verified users become players when they enter their first real tournament. Tournament players show dramatically higher engagement and lifetime value compared to passive users.',
      componentId: 'player',
      steps: [
        {
          headline: 'Tournament Entry',
          body: 'Players compete in daily, weekly, and monthly tournaments with real prizes, recognition, and advancement opportunities.',
          industryCopy: {
            propFirm: { body: 'Top performers earn funded account evaluations and fast-track to capital allocation.' },
            brokerExchange: { body: 'Winners receive trading credits, reduced commissions, and premium account upgrades.' },
            cryptoCasino: { body: 'Compete for crypto prizes, NFT rewards, and exclusive platform benefits.' }
          }
        },
        {
          headline: 'Skill Progression',
          body: 'Players advance through divisions based on performance, unlocking higher-stakes competitions and exclusive rewards.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Tournament players have 12x engagement vs. passive users' }
      ]
    },
    {
      id: 'rewards',
      title: 'Rewards & Badges',
      shortSubtitle: 'Recognition System',
      narrationScript: 'Achievement badges, streak rewards, and seasonal recognition create deep engagement loops that drive retention and advocacy.',
      componentId: 'rewards',
      steps: [
        {
          headline: 'Achievement Badges',
          body: 'Earn badges for tournament wins, streaks, community contributions, and skill milestones.',
          optionalPopupId: 'rewardsSystem'
        },
        {
          headline: 'Streak Rewards',
          body: 'Daily and weekly participation streaks unlock bonus rewards and exclusive tournament access.'
        },
        {
          headline: 'Seasonal Recognition',
          body: 'Quarterly and annual leaderboards recognize top performers with premium rewards and platform privileges.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Badge collectors have 3x retention rate' },
        { pillar: 'Brand Amplification', text: 'Badge sharing drives organic referrals' }
      ]
    },
    {
      id: 'advocacy',
      title: 'Advocacy Loops',
      shortSubtitle: 'User-Driven Growth',
      narrationScript: 'Engaged players become advocates, sharing their achievements and inviting others to join. Referral programs and social sharing create viral growth loops.',
      componentId: 'advocacy',
      steps: [
        {
          headline: 'Social Sharing',
          body: 'One-click sharing of wins, badges, and achievements to social platforms drives organic reach and credibility.'
        },
        {
          headline: 'Referral Programs',
          body: 'Invite friends for mutual rewards, creating network effects that accelerate platform growth.',
          industryCopy: {
            propFirm: { body: 'Referral bonuses include additional evaluation attempts and reduced profit splits.' },
            brokerExchange: { body: 'Referrers and invitees both receive trading credits and commission discounts.' },
            cryptoCasino: { body: 'Referral rewards include crypto bonuses and exclusive tournament entries.' }
          }
        },
        {
          headline: 'Community Leadership',
          body: 'Top advocates become community moderators and content contributors, deepening their platform investment.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Referral-driven users have 40% higher LTV' },
        { pillar: 'Employee Offset', text: 'Community advocates reduce support burden' }
      ]
    }
  ]
};
