import { JourneyData } from './types';

export const funnelJourney: JourneyData = {
  id: 'funnel',
  name: 'Customer Acquisition Funnel',
  sections: [
    {
      id: 'viewer',
      title: 'Viewer Stage',
      shortSubtitle: 'Content Discovery',
      narrationScript: 'The journey begins when a viewer encounters your branded content on social media. Tournament highlights, market commentary, and Spirit Animal content capture attention.',
      componentId: 'viral',
      steps: [
        {
          headline: 'Content Discovery',
          body: 'Viewers discover your brand through tournament highlights, market commentary, and Spirit Animal content on X, Instagram, TikTok, YouTube, and other platforms.',
          industryCopy: {
            propFirm: { body: 'Aspiring funded traders discover your brand through tournament performance showcases and trader success stories.' },
            brokerExchange: { body: 'Active traders discover your platform through market commentary and execution quality demonstrations.' },
            cryptoCasino: { body: 'Crypto enthusiasts discover your platform through prediction tournaments and winning trade highlights.' }
          }
        },
        {
          headline: 'What Viewers Can Do',
          body: 'Watch everything. Cannot interact, cannot earn meaningful rewards, cannot build identity. Content is the hook.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Organic reach builds awareness at minimal cost' }
      ]
    },
    {
      id: 'user',
      title: 'User Stage',
      shortSubtitle: 'Platform Entry',
      narrationScript: 'Engaged viewers become users when they create an account. They get a handle, social card, basic Spirit Animal avatar, and can start earning reward points.',
      componentId: 'dashboard',
      steps: [
        {
          headline: 'Account Creation',
          body: 'Users get a handle, social card, basic Spirit Animal avatar. They can comment on content, earn reward points, and build their presence.',
          optionalPopupId: 'funnelMechanics'
        },
        {
          headline: 'Reward Points Begin',
          body: 'Points accumulate from engagement. Enough to feel valuable, not enough to play real tournaments at scale. Points can unlock avatar upgrades, badges, and entry credits.'
        },
        {
          headline: 'What Users Can Do',
          body: 'Comment, earn points, customize avatar, participate in community. Cannot enter real tournaments or earn prizes.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Gamified entry drives account creation' }
      ]
    },
    {
      id: 'verified',
      title: 'Verified Stage',
      shortSubtitle: 'Identity Confirmation',
      narrationScript: 'Users who complete verification get the verification badge. They can join verified-only ladders, get better reward rates, and become eligible for certain drops and features.',
      componentId: 'verified',
      steps: [
        {
          headline: 'Verification Badge',
          body: 'Complete identity verification to unlock the verified badge. Higher trust, better rewards, access to verified-only features.',
          industryCopy: {
            propFirm: { body: 'Verified users demonstrate serious intent. They are pre-qualified for funded trader evaluation pathways.' },
            brokerExchange: { body: 'Verification satisfies regulatory requirements and qualifies users for live trading account fast-track.' },
            cryptoCasino: { body: 'Verified users gain access to real crypto prizes, prediction tournaments, and premium tiers.' }
          }
        },
        {
          headline: 'What Verified Users Unlock',
          body: 'Verified-only ladders and challenges, better reward point rates, eligibility for certain drops and exclusive content.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Verified users show significantly higher conversion to partner customers' }
      ]
    },
    {
      id: 'player',
      title: 'Player Stage',
      shortSubtitle: 'Tournament Entry',
      narrationScript: 'Verified users become players when they enter tournaments. Players compete, earn badges, build ranked identity, and become eligible for prizes and partner account handoff.',
      componentId: 'join',
      steps: [
        {
          headline: 'Tournament Entry',
          body: 'Players enter real tournaments with real prizes. Competition across Novice, Enthusiast, and Pro divisions with promotion paths.',
          industryCopy: {
            propFirm: { body: 'Top performers earn pathway to funded account evaluation and capital allocation consideration.' },
            brokerExchange: { body: 'Winners receive trading credits, premium conditions, and fast-track to full account benefits.' },
            cryptoCasino: { body: 'Compete for crypto prizes, exclusive NFTs, and platform benefits.' }
          }
        },
        {
          headline: 'Badges & Recognition',
          body: 'Player badge plus performance badges: Player of the Day, Best Risk Management, Most Improved, Comeback of the Week, and more.'
        },
        {
          headline: 'Exclusive Partner Account Requirement',
          body: 'To claim tournament prizes and advance to higher divisions, players must complete partner account creation. This is the qualified acquisition event.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Tournament players show dramatically higher engagement and LTV' }
      ]
    },
    {
      id: 'rewards',
      title: 'Rewards System',
      shortSubtitle: 'Points & Redemptions',
      narrationScript: 'Reward points are the currency of engagement. Users earn enough to feel invested, but must advocate to earn at scale. Points unlock entries, avatars, badges, merch, and more.',
      componentId: 'gift',
      steps: [
        {
          headline: 'Earning Points',
          body: 'Points from tournament performance, sharing content, inviting friends, posting achievements, and community participation.',
          optionalPopupId: 'rewardsSystem'
        },
        {
          headline: 'Redemption Options',
          body: 'Tournament entry credits, avatar generation and upgrades, badges and cosmetics, side challenges, merch design credits, profile boosts, and community perks.'
        },
        {
          headline: 'Advocacy Engine',
          body: 'To earn points at scale, users must advocate: share social cards, invite friends, post achievements. This creates organic growth loops.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Advocacy behaviors drive organic referral growth' },
        { pillar: 'Brand Amplification', text: 'Participant-generated content extends reach' }
      ]
    },
    {
      id: 'badges',
      title: 'Badge System',
      shortSubtitle: 'Recognition & Status',
      narrationScript: 'Badges create visible status. Verification badge, player badge, plus performance and community badges that users display and share.',
      componentId: 'award',
      steps: [
        {
          headline: 'Identity Badges',
          body: 'Verified, Player, and tier badges show status. These are earned through actions, not purchased.'
        },
        {
          headline: 'Performance Badges',
          body: 'Player of the Day, Best Risk Management, Most Improved, Comeback of the Week, Streak Master, and seasonal achievement badges.'
        },
        {
          headline: 'Community Badges',
          body: 'Funniest Comment, Best Post, Top Contributor, Community MVP. Recognition for engagement beyond trading.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Badge sharing creates organic reach' },
        { pillar: 'Customer Acquisition', text: 'Badge collectors show higher retention' }
      ]
    },
    {
      id: 'handoff',
      title: 'Partner Customer',
      shortSubtitle: 'Exclusive Handoff',
      narrationScript: 'The final stage: player becomes partner customer. Exclusive handoff with attribution tracking. The qualified acquisition you paid for.',
      componentId: 'target',
      steps: [
        {
          headline: 'Exclusive Partner Handoff',
          body: 'Players who complete partner account creation become your exclusive customers. Full attribution and tracking. No competition from other partners.'
        },
        {
          headline: 'Qualified Acquisition Events',
          body: 'You pay for qualified actions, not impressions. Crypto casino: first deposit plus verification. Prop firm: paid challenge purchase. Broker: verified account plus first trade.',
          industryCopy: {
            propFirm: { body: 'QAE is defined as paid challenge purchase, not funded trader conversion. You pay for qualified intent, not post-funding performance.' },
            brokerExchange: { body: 'QAE is verified trading account plus first trade execution. Proven interest, not just registration.' },
            cryptoCasino: { body: 'QAE is first deposit plus verification threshold. Real money commitment, not just account creation.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Pay for qualified actions, not impressions' }
      ]
    }
  ]
};
