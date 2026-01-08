import { JourneyData } from '../types';

export const socialJourney: JourneyData = {
  id: 'vault-social',
  name: 'Distribution Engine',
  sections: [
    {
      id: 'platform-overview',
      title: 'Platform Coverage',
      shortSubtitle: '10+ Simultaneous Channels',
      narrationScript: 'The distribution engine publishes content across ten or more platforms simultaneously. YouTube, TikTok, Instagram, X, Facebook, Reddit, Discord, Twitch, Bluesky, Threads, and expanding as new platforms emerge.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Video Platforms',
          body: 'YouTube for long-form and Shorts. TikTok for vertical virality. Twitch for live streaming. Each platform receives native formatting.',
        },
        {
          headline: 'Social Platforms',
          body: 'Instagram Reels and Stories, X (Twitter) clips and threads, Facebook video and groups, Threads for quick updates.',
        },
        {
          headline: 'Community Platforms',
          body: 'Reddit for community engagement and discussion, Discord for real-time community, Bluesky for emerging audience.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Unified presence across all major channels' },
        { pillar: 'Sponsorship', text: 'Premium inventory across 10+ platforms' }
      ]
    },
    {
      id: 'youtube-strategy',
      title: 'YouTube Strategy',
      shortSubtitle: 'Long-Form & Shorts',
      narrationScript: 'YouTube receives both long-form shows and optimized Shorts. Full episodes build subscriber relationships, Shorts capture discovery traffic and funnel viewers to longer content.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Full Episodes',
          body: 'Daily market shows, post-match analysis, weekly recaps, and special events published as long-form content.',
        },
        {
          headline: 'YouTube Shorts',
          body: 'Highlight clips optimized for Shorts discovery algorithm. Vertical format, hooks in first 2 seconds, CTAs to subscribe.',
        },
        {
          headline: 'Playlist Strategy',
          body: 'Content organized into playlists for watch-time optimization. Series structure builds returning audience.',
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Pre-roll, mid-roll, and sponsor segment inventory' }
      ]
    },
    {
      id: 'tiktok-instagram',
      title: 'TikTok & Instagram',
      shortSubtitle: 'Viral Short-Form',
      narrationScript: 'TikTok and Instagram Reels are the viral engines. Algorithm-optimized clips designed for discovery, trending sounds, and shareable moments that drive new audience acquisition.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'TikTok Optimization',
          body: 'Trending sounds, hooks in first second, captions for silent viewing, engagement-driving CTAs.',
          industryCopy: {
            propFirm: { body: 'Reach aspiring traders on their discovery platform of choice.' },
            brokerExchange: { body: 'Capture attention from active retail traders browsing their feeds.' },
            cryptoCasino: { body: 'Viral crypto content reaches prediction and trading enthusiasts.' }
          }
        },
        {
          headline: 'Instagram Reels',
          body: 'Same core content, adapted for Instagram\'s algorithm and audience. Stories for behind-the-scenes and daily updates.',
        },
        {
          headline: 'Cross-Pollination',
          body: 'Best-performing content from one platform adapted and reposted to others. Success compounds.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Viral reach reduces paid acquisition costs' },
        { pillar: 'Brand Amplification', text: 'Discovery-first platforms drive new audience' }
      ]
    },
    {
      id: 'x-twitter',
      title: 'X (Twitter) Strategy',
      shortSubtitle: 'Trading Community Hub',
      narrationScript: 'X remains the center of trading conversation. Clips, threads, hot takes, and real-time engagement with Finance Twitter. Our AI knows how to engage without crossing lines.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Clip Distribution',
          body: 'Key moments posted with engagement-driving captions. Quote tweets of relevant market conversation.',
        },
        {
          headline: 'Thread Strategy',
          body: 'Educational threads, tournament recaps, and analysis breakdowns. Long-form value in thread format.',
        },
        {
          headline: 'Real-Time Engagement',
          body: 'AI monitors and responds to relevant trading conversation. Human approval for all engagement responses.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Finance Twitter is where traders discover new platforms' }
      ],
      complianceNote: 'Human approval required for all automated engagement'
    },
    {
      id: 'community-platforms',
      title: 'Community Platforms',
      shortSubtitle: 'Reddit & Discord',
      narrationScript: 'Reddit and Discord serve different purposes than social feeds. Reddit for broader community engagement and discussion, Discord for real-time community building and player support.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Reddit Presence',
          body: 'Educational content and tournament highlights posted to relevant trading subreddits. Community-first approach, not promotional spam.',
        },
        {
          headline: 'Discord Community',
          body: 'Official Discord server for tournament announcements, player support, community chat, and exclusive content.',
        },
        {
          headline: 'Moderation at Scale',
          body: 'AI assists with moderation, flagging issues, and community management. Human oversight for decisions.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'AI-assisted community management' },
        { pillar: 'Brand Amplification', text: 'Community presence builds loyalty' }
      ]
    },
    {
      id: 'streaming-platforms',
      title: 'Live Streaming',
      shortSubtitle: 'Twitch & YouTube Live',
      narrationScript: 'Live tournament broadcasts stream on Twitch and YouTube. Real-time commentary, viewer interaction, and premium sponsorship inventory during peak engagement.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Tournament Broadcasts',
          body: 'Live streaming during market hours with virtual commentators. Leaderboard overlays, player spotlights, dramatic moment coverage.',
          optionalPopupId: 'sponsorship'
        },
        {
          headline: 'Viewer Interaction',
          body: 'Chat integration, polls, predictions, and community engagement during live streams.',
        },
        {
          headline: 'VOD Strategy',
          body: 'Streams automatically archived and clipped. Best moments extracted for social distribution.',
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium live broadcast sponsorship inventory' },
        { pillar: 'Brand Amplification', text: 'Live content creates appointment viewing' }
      ]
    },
    {
      id: 'automated-scheduling',
      title: 'Automated Scheduling',
      shortSubtitle: 'Optimal Timing Per Platform',
      narrationScript: 'Content publishes at optimal times for each platform\'s algorithm and audience. Morning for YouTube, lunch for TikTok, market hours for Twitter. All automated, all optimized.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Platform-Specific Timing',
          body: 'Each platform has optimal posting windows. AI schedules content to hit peak engagement times.',
        },
        {
          headline: 'Time Zone Coverage',
          body: 'Content scheduled for global audiences. US market hours, European morning, Asian evening all covered.',
        },
        {
          headline: 'Queue Management',
          body: 'Content queue visible for human review. Pause, reorder, or cancel scheduled posts as needed.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Automated scheduling replaces social managers' }
      ]
    },
    {
      id: 'engagement-responses',
      title: 'Engagement Responses',
      shortSubtitle: 'AI-Powered Community Interaction',
      narrationScript: 'AI monitors comments across all platforms and generates contextual responses. Every response drives traffic back to your tournament dashboard. Human approval before posting ensures brand safety.',
      componentId: 'termsLock',
      steps: [
        {
          headline: 'Comment Monitoring',
          body: 'AI tracks mentions, replies, and relevant conversations across all platforms in real-time.',
        },
        {
          headline: 'Response Generation',
          body: 'Contextual responses generated with brand voice. CTAs woven in naturally, driving traffic to dashboard.',
          industryCopy: {
            propFirm: { body: 'Responses guide interested traders toward your evaluation programs.' },
            brokerExchange: { body: 'Convert social engagement into platform interest and account signups.' },
            cryptoCasino: { body: 'Build community excitement and drive platform registrations.' }
          }
        },
        {
          headline: 'Human Approval Gate',
          body: 'All responses queued for human review before posting. Brand safety and accuracy verified.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Comment-driven traffic converts at 3x paid ads' },
        { pillar: 'Employee Offset', text: 'AI replaces community management workload' }
      ],
      complianceNote: 'Human oversight on all automated engagement responses'
    }
  ]
};
