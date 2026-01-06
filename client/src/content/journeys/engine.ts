import { JourneyData } from './types';

export const engineJourney: JourneyData = {
  id: 'engine',
  name: 'Autonomous Engine',
  sections: [
    {
      id: 'ingest',
      title: 'Content Ingestion',
      shortSubtitle: 'Premium Financial Intelligence',
      narrationScript: 'Our engine begins with premium financial intelligence, aggregating curated market data from trusted sources and transforming raw information into content-ready material.',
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
        },
        {
          headline: 'Tournament Performance Data',
          body: 'Live leaderboards, player statistics, winning strategies, and notable trades feed directly into the content pipeline.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Position your brand alongside premium financial content' }
      ]
    },
    {
      id: 'transform',
      title: 'AI Transformation',
      shortSubtitle: 'Autonomous Production',
      narrationScript: 'The AI production engine transforms raw data into engaging, shareable content. This autonomous system replaces multiple traditional content production roles, with every piece passing through human editorial review.',
      componentId: 'ai',
      steps: [
        {
          headline: 'Intelligent Content Transformation',
          body: 'Our AI engine processes raw market data into engaging, shareable content formats optimized for each platform.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Multi-Format Production',
          body: 'Content automatically adapts to shorts, reels, stories, long-form videos, podcast episodes, and written articles.'
        },
        {
          headline: 'Human-in-the-Loop Compliance',
          body: 'All automated content passes through editorial review before publication to ensure accuracy and brand safety.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces video editors, writers, researchers, and social media managers' },
        { pillar: 'Brand Amplification', text: 'Consistent, high-quality content at scale' }
      ],
      complianceNote: 'Human review required before all automated publishing'
    },
    {
      id: 'optimize',
      title: 'Viral Optimization',
      shortSubtitle: 'Algorithm-First Design',
      narrationScript: 'Each piece of content is tuned for maximum reach using proven engagement patterns and trending formats. Organic reach reduces paid acquisition costs significantly.',
      componentId: 'viral',
      steps: [
        {
          headline: 'Algorithm-Optimized Content',
          body: 'Each piece is tuned for maximum reach using proven engagement patterns, trending audio, and platform-specific hooks.',
          industryCopy: {
            propFirm: { body: 'Content optimized to attract serious traders seeking funded accounts and professional development.' },
            brokerExchange: { body: 'Designed to attract high-value retail and institutional clients to your trading platform.' },
            cryptoCasino: { body: 'Viral-ready content targeting crypto enthusiasts and gaming communities.' }
          }
        },
        {
          headline: 'A/B Testing at Scale',
          body: 'Multiple content variants are tested simultaneously across platforms, with winning formats automatically prioritized.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Organic reach reduces paid acquisition costs by 40-60%' }
      ]
    },
    {
      id: 'distribute',
      title: 'Multi-Platform Distribution',
      shortSubtitle: 'Simultaneous Publishing',
      narrationScript: 'Content publishes simultaneously across twelve platforms in a single workflow, with human approval gates ensuring quality and compliance.',
      componentId: 'platform',
      steps: [
        {
          headline: '12-Platform Simultaneous Publishing',
          body: 'Content reaches Instagram, YouTube, TikTok, X, LinkedIn, Reddit, Discord, and more in a single workflow.',
          optionalPopupId: 'sponsorship'
        },
        {
          headline: 'Platform-Native Optimization',
          body: 'Each platform receives content tailored to its specific algorithm, format requirements, and audience expectations.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium inventory across 12+ platforms and podcast network' },
        { pillar: 'Brand Amplification', text: 'Unified brand presence across all major social channels' }
      ],
      complianceNote: 'Human approval gate before automated cross-platform publishing'
    },
    {
      id: 'engage',
      title: 'Automated Engagement',
      shortSubtitle: 'Smart Community Management',
      narrationScript: 'AI monitors and responds to relevant comments across all platforms, driving traffic back to your tournament dashboard. This automated engagement converts at significantly higher rates than paid advertising.',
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
        },
        {
          headline: 'Community Building',
          body: 'Automated engagement nurtures community growth while maintaining authentic voice and brand consistency.'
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
      title: 'Global Reach',
      shortSubtitle: 'Multilingual Content',
      narrationScript: 'We produce native language content in Chinese, Arabic, Spanish, Portuguese, Hindi, and more, unlocking access to over four billion potential users in non-English speaking markets.',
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
        },
        {
          headline: 'Cultural Adaptation',
          body: 'Content is adapted for cultural context, not just translated, ensuring authentic resonance in each market.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Access 4B+ potential users in non-English markets' },
        { pillar: 'Category Ownership Upside', text: 'First-mover advantage in underserved language markets' }
      ]
    }
  ]
};
