import { JourneyData } from './types';

export const engineJourney: JourneyData = {
  id: 'engine',
  name: 'Autonomous Content Engine',
  sections: [
    {
      id: 'ingest',
      title: 'Tournament Content Sources',
      shortSubtitle: 'Live Competition Data',
      narrationScript: 'The engine begins with tournament moments. Live leaderboards, player statistics, winning trades, and notable performances feed directly into the content pipeline.',
      componentId: 'source',
      steps: [
        {
          headline: 'Tournament Performance Data',
          body: 'Live leaderboards, player statistics, winning strategies, and notable trades captured in real-time during competition.',
          industryCopy: {
            propFirm: { headline: 'Trader Evaluation Data', body: 'Performance metrics that showcase skill, risk management, and consistency for potential funded trader candidates.' },
            brokerExchange: { headline: 'Platform Activity Data', body: 'Trading activity and execution quality metrics that demonstrate platform capabilities to prospective users.' },
            cryptoCasino: { headline: 'Competition Highlights', body: 'Top performers, biggest swings, and memorable moments from crypto prediction tournaments.' }
          }
        },
        {
          headline: 'Market Context',
          body: 'Relevant market conditions and news context added to tournament content for educational and entertainment value.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Fresh content from every tournament session' }
      ]
    },
    {
      id: 'transform',
      title: 'AI Production Engine',
      shortSubtitle: 'Automated Content Creation',
      narrationScript: 'The AI production engine transforms tournament data into engaging content. This system is designed to offset multiple traditional production roles, with human review available at every stage.',
      componentId: 'ai',
      steps: [
        {
          headline: 'Intelligent Content Transformation',
          body: 'Tournament moments are transformed into engaging, shareable content formats optimized for each platform and audience.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Multi-Format Production',
          body: 'Content automatically adapts to shorts, reels, stories, long-form videos, podcast episodes, daily shows, and written recaps.'
        },
        {
          headline: 'Human-in-the-Loop Review',
          body: 'All automated content can pass through editorial review before publication. Scripts, graphics, and posts reviewable before going live.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Designed to replace video editors, writers, researchers, and social managers' },
        { pillar: 'Brand Amplification', text: 'Consistent, high-quality content at scale' }
      ],
      complianceNote: 'Human review available before all automated publishing'
    },
    {
      id: 'shows',
      title: 'Show Production',
      shortSubtitle: 'Daily & Post-Match Content',
      narrationScript: 'Beyond clips, we produce full shows. Daily market commentary, post-match analysis, weekly recaps, and podcast episodes keep audiences engaged between tournament sessions.',
      componentId: 'film',
      steps: [
        {
          headline: 'Daily Market Show',
          body: 'Morning market commentary featuring our influencer commentators. Consistent appointment viewing that builds audience habit.'
        },
        {
          headline: 'Post-Match Analysis',
          body: 'After each tournament session, breakdown shows analyze key moments, highlight top performers, and tease upcoming competitions.'
        },
        {
          headline: 'Podcast Network',
          body: 'Multi-language podcast episodes covering tournament stories, market education, and competitor interviews. Available on Spotify, Apple, and major platforms.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Pre-roll, mid-roll, and sponsor segment inventory' },
        { pillar: 'Brand Amplification', text: 'Consistent content schedule builds audience' }
      ]
    },
    {
      id: 'optimize',
      title: 'Viral Optimization',
      shortSubtitle: 'Algorithm-First Design',
      narrationScript: 'Each piece of content is designed for discoverability. Trending formats, platform-specific hooks, and engagement patterns that work.',
      componentId: 'viral',
      steps: [
        {
          headline: 'Platform-Native Content',
          body: 'Each platform receives content tailored to its algorithm, format requirements, and audience expectations.',
          industryCopy: {
            propFirm: { body: 'Content designed to attract serious traders seeking funded accounts and professional trading careers.' },
            brokerExchange: { body: 'Designed to attract high-value retail and institutional clients to your trading platform.' },
            cryptoCasino: { body: 'Viral-ready content targeting crypto enthusiasts and prediction gaming communities.' }
          }
        },
        {
          headline: 'Engagement Optimization',
          body: 'Hooks, thumbnails, captions, and calls-to-action tested and refined based on platform performance data.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Organic reach can reduce paid acquisition costs significantly' }
      ]
    },
    {
      id: 'distribute',
      title: 'Multi-Platform Distribution',
      shortSubtitle: 'Simultaneous Publishing',
      narrationScript: 'Content publishes across all platforms in a single workflow. X, Threads, Instagram, Facebook, YouTube, TikTok, Reddit, Discord, Twitch, Bluesky, and others.',
      componentId: 'platform',
      steps: [
        {
          headline: 'Simultaneous Publishing',
          body: 'Content reaches X, Threads, Instagram, Facebook, YouTube, TikTok, Reddit, Discord, Twitch, Bluesky and more in coordinated releases.',
          optionalPopupId: 'sponsorship'
        },
        {
          headline: 'Streaming Platforms',
          body: 'Live tournament broadcasts on Twitch and YouTube, with optional expansion to other streaming services.'
        },
        {
          headline: 'Human Approval Gate',
          body: 'All automated publishing can be gated by human approval. Partner brand safety and compliance workflows available.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium inventory across 12+ platforms' },
        { pillar: 'Brand Amplification', text: 'Unified presence across all major channels' }
      ],
      complianceNote: 'Human approval gate available before cross-platform publishing'
    },
    {
      id: 'engage',
      title: 'Automated Engagement',
      shortSubtitle: 'Community Management at Scale',
      narrationScript: 'AI monitors and responds to relevant comments across platforms, driving traffic back to your tournament dashboard. Human oversight available on all automated responses.',
      componentId: 'engagement',
      steps: [
        {
          headline: 'Intelligent Comment Responses',
          body: 'AI monitors and responds to relevant comments, driving traffic back to your tournament dashboard and building community.',
          industryCopy: {
            propFirm: { body: 'Engage potential funded traders with responses that guide them toward your evaluation programs.' },
            brokerExchange: { body: 'Convert social engagement into account interest with targeted call-to-action responses.' },
            cryptoCasino: { body: 'Build community excitement with responsive engagement that drives platform interest.' }
          }
        },
        {
          headline: 'Human Review Available',
          body: 'All automated comments and responses can be queued for human review before posting. Brand safety controls available.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Comment-driven traffic can convert at higher rates than paid ads' },
        { pillar: 'Employee Offset', text: 'Designed to reduce community management workload' }
      ],
      complianceNote: 'Human oversight available on automated engagement'
    },
    {
      id: 'global',
      title: 'Global Reach',
      shortSubtitle: 'Multilingual Content',
      narrationScript: 'Native language content in Chinese, Arabic, Spanish, Portuguese, Hindi, and more. Podcasts, videos, and engagement adapted for each market.',
      componentId: 'global',
      steps: [
        {
          headline: 'Native Language Content',
          body: 'Podcasts, videos, and engagement in Chinese, Arabic, Spanish, Portuguese, Hindi, and expanding. Not just translated, culturally adapted.',
          industryCopy: {
            propFirm: { body: 'Reach funded trader prospects in emerging markets with native-language content and support.' },
            brokerExchange: { body: 'Expand into new jurisdictions with localized content tailored to regional trading cultures.' },
            cryptoCasino: { body: 'Tap into global crypto communities with culturally-relevant content and local market context.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Access non-English speaking markets globally' },
        { pillar: 'Category Ownership Upside', text: 'First-mover advantage in underserved markets' }
      ]
    }
  ]
};
