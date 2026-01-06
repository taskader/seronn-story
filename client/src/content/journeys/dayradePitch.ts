export type IndustryType = 'propFirm' | 'brokerExchange' | 'cryptoCasino';

export interface IndustryCopy {
  headline?: string;
  body?: string;
}

export interface JourneyStep {
  headline: string;
  body: string;
  optionalPopupId?: 'sponsorship' | 'employeeOffset' | 'conversionJourney';
  industryCopy?: Partial<Record<IndustryType, IndustryCopy>>;
}

export interface ROICallout {
  pillar: 'Sponsorship' | 'Employee Offset' | 'Customer Acquisition' | 'Brand Amplification' | 'Category Ownership Upside';
  text: string;
}

export interface JourneySection {
  id: string;
  title: string;
  shortSubtitle: string;
  narrationAudioSrc: string;
  componentId: string;
  steps: JourneyStep[];
  roiCallouts: ROICallout[];
  complianceNote?: string;
}

export interface JourneyData {
  id: string;
  name: string;
  sections: JourneySection[];
}

export const dayradePitch: JourneyData = {
  id: 'dayrade-pitch',
  name: 'Dayrade Platform Pitch',
  sections: [
    {
      id: 'source',
      title: 'Content Sources',
      shortSubtitle: 'Premium Financial Intelligence',
      narrationAudioSrc: '',
      componentId: 'source',
      steps: [
        {
          headline: 'Curated Market Intelligence',
          body: 'We aggregate premium financial content from trusted sources including Bloomberg, Reuters, and specialized trading publications.',
          industryCopy: {
            propFirm: { headline: 'Prop Trading Intelligence', body: 'Real-time market data curated specifically for proprietary trading strategies and funded trader programs.' },
            brokerExchange: { headline: 'Institutional-Grade Content', body: 'Comprehensive market coverage designed for broker-dealer and exchange platforms.' },
            cryptoCasino: { headline: 'Digital Asset Intelligence', body: 'Crypto market analysis and trading signals from top-tier blockchain data providers.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Position your brand alongside premium financial content' }
      ]
    },
    {
      id: 'ai',
      title: 'AI Production Engine',
      shortSubtitle: 'Automated Content Creation',
      narrationAudioSrc: '',
      componentId: 'ai',
      steps: [
        {
          headline: 'Intelligent Content Transformation',
          body: 'Our AI engine processes raw market data into engaging, shareable content formats optimized for each platform.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Human-in-the-Loop Compliance',
          body: 'All automated content passes through editorial review before publication to ensure accuracy and brand safety.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replace 6+ content production roles with AI automation' },
        { pillar: 'Brand Amplification', text: 'Consistent, high-quality content at scale' }
      ],
      complianceNote: 'Human review required before all automated publishing'
    },
    {
      id: 'film',
      title: 'Content Processing',
      shortSubtitle: 'Multi-Format Production',
      narrationAudioSrc: '',
      componentId: 'film',
      steps: [
        {
          headline: 'Adaptive Format Generation',
          body: 'Content is automatically formatted for shorts, reels, stories, and long-form across all major platforms.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Eliminate manual video editing and resizing workflows' }
      ]
    },
    {
      id: 'viral',
      title: 'Viral Optimization',
      shortSubtitle: 'Engagement-First Design',
      narrationAudioSrc: '',
      componentId: 'viral',
      steps: [
        {
          headline: 'Algorithm-Optimized Content',
          body: 'Each piece is tuned for maximum reach using proven engagement patterns and trending formats.',
          industryCopy: {
            propFirm: { body: 'Content optimized to attract serious traders seeking funded accounts and professional development.' },
            brokerExchange: { body: 'Designed to attract high-value retail and institutional clients to your trading platform.' },
            cryptoCasino: { body: 'Viral-ready content targeting crypto enthusiasts and gaming communities.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Organic reach reduces paid acquisition costs by 40-60%' }
      ]
    },
    {
      id: 'platform',
      title: 'Multi-Platform Distribution',
      shortSubtitle: 'Auto-Publishing Network',
      narrationAudioSrc: '',
      componentId: 'platform',
      steps: [
        {
          headline: '12-Platform Simultaneous Publishing',
          body: 'Content reaches Instagram, YouTube, TikTok, X, LinkedIn, Reddit, Discord, and more in a single workflow.',
          optionalPopupId: 'sponsorship'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium inventory across 12+ platforms and podcast network' },
        { pillar: 'Brand Amplification', text: 'Unified brand presence across all major social channels' }
      ],
      complianceNote: 'Human approval gate before automated cross-platform publishing'
    },
    {
      id: 'engagement',
      title: 'Automated Engagement',
      shortSubtitle: 'Smart Community Management',
      narrationAudioSrc: '',
      componentId: 'engagement',
      steps: [
        {
          headline: 'Intelligent Comment Responses',
          body: 'AI monitors and responds to relevant comments, driving traffic back to your tournament dashboard.',
          industryCopy: {
            propFirm: { body: 'Engage potential funded traders with personalized responses that guide them to your evaluation programs.' },
            brokerExchange: { body: 'Convert social engagement into account sign-ups with targeted call-to-action responses.' },
            cryptoCasino: { body: 'Build community excitement with responsive engagement that drives platform registrations.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Comment-driven traffic converts at 3x paid advertising rates' },
        { pillar: 'Employee Offset', text: 'Replace community management team with AI responders' }
      ],
      complianceNote: 'Human oversight on all automated engagement responses'
    },
    {
      id: 'global',
      title: 'Global Content Empire',
      shortSubtitle: 'Multilingual Reach',
      narrationAudioSrc: '',
      componentId: 'global',
      steps: [
        {
          headline: 'Native Language Content',
          body: 'Podcasts, videos, and engagement in Chinese, Arabic, Spanish, Portuguese, Hindi, and more.',
          industryCopy: {
            propFirm: { body: 'Reach funded trader prospects in emerging markets with native-language content and support.' },
            brokerExchange: { body: 'Expand into new regulatory jurisdictions with localized content and compliance.' },
            cryptoCasino: { body: 'Tap into global crypto communities with culturally-relevant content and engagement.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Access 4B+ potential users in non-English markets' },
        { pillar: 'Category Ownership Upside', text: 'First-mover advantage in underserved language markets' }
      ]
    },
    {
      id: 'dashboard',
      title: 'Tournament Dashboard',
      shortSubtitle: 'Engagement Hub',
      narrationAudioSrc: '',
      componentId: 'dashboard',
      steps: [
        {
          headline: 'Central Command Center',
          body: 'All traffic flows to your branded tournament dashboard where users compete, engage, and convert.',
          optionalPopupId: 'conversionJourney'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Gamified onboarding increases sign-up completion by 65%' },
        { pillar: 'Brand Amplification', text: 'White-label dashboard with full brand customization' }
      ]
    },
    {
      id: 'locked',
      title: 'Verification Gate',
      shortSubtitle: 'Tournament Entry Required',
      narrationAudioSrc: '',
      componentId: 'locked',
      steps: [
        {
          headline: 'Identity Verification',
          body: 'Users must complete verification to access premium tournament features and rewards.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Verified users have 8x higher lifetime value' }
      ]
    },
    {
      id: 'unlocked',
      title: 'Access Granted',
      shortSubtitle: 'Welcome to the Arena',
      narrationAudioSrc: '',
      componentId: 'unlocked',
      steps: [
        {
          headline: 'Full Platform Access',
          body: 'Verified players unlock tournaments, leaderboards, rewards, and exclusive content.'
        }
      ],
      roiCallouts: [
        { pillar: 'Category Ownership Upside', text: 'Build defensible community moat with verified user base' }
      ]
    },
    {
      id: 'verified',
      title: 'Verified Creator',
      shortSubtitle: 'Identity Confirmed',
      narrationAudioSrc: '',
      componentId: 'verified',
      steps: [
        {
          headline: 'Creator Credentials',
          body: 'Verified creators earn badges, social cards, and enhanced visibility across the platform.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'User-generated content amplifies brand reach 10x' }
      ]
    },
    {
      id: 'join',
      title: 'Tournament Entry',
      shortSubtitle: 'Join the Competition',
      narrationAudioSrc: '',
      componentId: 'join',
      steps: [
        {
          headline: 'Enter the Arena',
          body: 'Players compete in daily, weekly, and monthly tournaments with real prizes and recognition.',
          industryCopy: {
            propFirm: { body: 'Top performers earn funded account evaluations and fast-track to capital allocation.' },
            brokerExchange: { body: 'Winners receive trading credits, reduced commissions, and premium account upgrades.' },
            cryptoCasino: { body: 'Compete for crypto prizes, NFT rewards, and exclusive platform benefits.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Tournament players have 12x engagement vs. passive users' },
        { pillar: 'Sponsorship', text: 'Premium tournament sponsorship packages available' }
      ]
    },
    {
      id: 'loop',
      title: 'Continuous Growth',
      shortSubtitle: 'The Cycle Never Ends',
      narrationAudioSrc: '',
      componentId: 'loop',
      steps: [
        {
          headline: 'Perpetual Content Engine',
          body: 'The system runs 24/7, continuously creating, distributing, and engaging to drive growth.'
        }
      ],
      roiCallouts: [
        { pillar: 'Category Ownership Upside', text: 'Compounding content library builds long-term defensibility' },
        { pillar: 'Employee Offset', text: 'Zero incremental headcount for 10x content output' }
      ]
    }
  ]
};
