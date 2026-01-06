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
  narrationScript: string;
  narrationAudioSrc?: string;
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
      narrationScript: 'We begin with premium financial intelligence. Our system aggregates curated market data from trusted sources like Bloomberg, Reuters, and specialized trading publications, transforming raw information into content-ready material.',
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
      narrationScript: 'Next, our AI production engine transforms raw market data into engaging, shareable content. This autonomous system replaces six or more traditional content production roles, with every piece passing through human editorial review before publication.',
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
      narrationScript: 'Content flows through our multi-format processing pipeline, automatically adapting for shorts, reels, stories, and long-form across every major platform. This eliminates manual video editing and resizing workflows.',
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
      narrationScript: 'Each piece of content is tuned for maximum reach using proven engagement patterns and trending formats. This organic approach reduces paid acquisition costs by forty to sixty percent.',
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
      narrationScript: 'Content publishes simultaneously across twelve platforms including Instagram, YouTube, TikTok, X, LinkedIn, Reddit, and Discord. This creates premium sponsorship inventory across every channel, with human approval gates before all automated publishing.',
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
      narrationScript: 'Our AI monitors and responds to relevant comments across all platforms, driving traffic back to your tournament dashboard. Comment-driven traffic converts at three times the rate of paid advertising, all with human oversight on every automated response.',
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
      narrationScript: 'We produce native language content including podcasts, videos, and engagement in Chinese, Arabic, Spanish, Portuguese, Hindi, and more. This unlocks access to over four billion potential users in non-English speaking markets.',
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
      narrationScript: 'All traffic flows to your branded tournament dashboard, where users compete, engage, and convert. Gamified onboarding increases sign-up completion by sixty-five percent, with full white-label brand customization.',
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
      id: 'join',
      title: 'Tournament Entry',
      shortSubtitle: 'Join the Competition',
      narrationScript: 'Players compete in daily, weekly, and monthly tournaments with real prizes and recognition. Tournament players show twelve times higher engagement compared to passive users, creating premium sponsorship opportunities.',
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
    }
  ]
};
