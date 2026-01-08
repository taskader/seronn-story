import { JourneyData } from '../types';

export const operationsJourney: JourneyData = {
  id: 'vault-operations',
  name: 'Daily Operations Runbook',
  sections: [
    {
      id: 'pre-market',
      title: 'Pre-Market Operations',
      shortSubtitle: '6:00 AM - 9:30 AM EST',
      narrationScript: 'Operations begin before the market opens. Overnight signals are scraped, scripts generated, thumbnails created, and social queues prepared. All automated, all ready before the opening bell.',
      componentId: 'dailyOperations',
      steps: [
        {
          headline: 'Overnight Signal Scraping',
          body: 'AI monitors overnight trading conversation across global markets. Asian session moves, pre-market news, and early sentiment captured while you sleep.',
        },
        {
          headline: 'Script Generation',
          body: 'Market day show scripts generated from overnight signals. Commentator personas prepared with talking points, ticker mentions, and narrative arcs.',
        },
        {
          headline: 'Asset Preparation',
          body: 'Thumbnails, titles, descriptions, and social posts generated for all content formats. Queue loaded before markets open.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Zero manual effort required for pre-market prep' }
      ]
    },
    {
      id: 'market-hours',
      title: 'Live Market Hours',
      shortSubtitle: '9:30 AM - 4:00 PM EST',
      narrationScript: 'During market hours, the engine runs at full capacity. Live broadcasts, real-time clip extraction, continuous social posting, tournament leaderboard updates, and human oversight for quality control.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Live Broadcast Production',
          body: 'Virtual commentators present live market coverage. Graphics, overlays, and partner branding displayed throughout. 95% automated, 5% human oversight.',
        },
        {
          headline: 'Real-Time Clip Extraction',
          body: 'AI identifies shareable moments as they happen. Clips extracted, formatted, and queued within minutes of key events.',
        },
        {
          headline: 'Continuous Social Posting',
          body: 'Content publishes throughout market hours across all platforms. Optimal timing per channel, trending hashtags, and engagement hooks.',
        },
        {
          headline: 'Tournament Operations',
          body: 'Leaderboards update in real-time. Player rankings, position changes, and dramatic moments captured and highlighted.',
        },
        {
          headline: 'Human-in-the-Loop Review',
          body: 'All outbound content passes through human approval gate. Brand safety, accuracy, and compliance verified before publishing.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: '95% automation with human oversight' },
        { pillar: 'Brand Amplification', text: 'Continuous content stream during peak hours' }
      ],
      complianceNote: 'Human review gate available for all market-hours content'
    },
    {
      id: 'post-market',
      title: 'Post-Market Operations',
      shortSubtitle: '4:00 PM - 8:00 PM EST',
      narrationScript: 'After the close, highlight reels compile, post-match analysis shows generate, daily recaps distribute, and engagement responses prepare for overnight interaction.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Highlight Reel Generation',
          body: 'Best moments from the market day compiled into shareable highlight packages. Multiple formats for different platforms.',
        },
        {
          headline: 'Post-Match Analysis',
          body: 'AI generates post-market analysis shows featuring tournament results, key trades, and market insights. 95% automated production.',
        },
        {
          headline: 'Daily Recap Distribution',
          body: 'Recap content published across all platforms. Email newsletters, social summaries, and community updates sent on schedule.',
        },
        {
          headline: 'Engagement Response Prep',
          body: 'AI generates responses to the day\'s comments and mentions. Queue prepared for human review and overnight posting.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces post-production and community teams' },
        { pillar: 'Brand Amplification', text: 'Content cadence continues after market close' }
      ]
    },
    {
      id: 'overnight',
      title: 'Overnight Operations',
      shortSubtitle: '8:00 PM - 6:00 AM EST',
      narrationScript: 'While you sleep, the system continues. Scheduled posts publish in optimal windows, comments are monitored and flagged, next-day assets generate, and analytics compile.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Scheduled Social Posts',
          body: 'Evergreen content, throwback highlights, and engagement posts publish during optimal late-night and early-morning windows.',
        },
        {
          headline: 'Comment Monitoring',
          body: 'AI monitors incoming comments across all platforms. Urgent items flagged for morning review, routine responses queued.',
        },
        {
          headline: 'Next-Day Preparation',
          body: 'Tomorrow\'s show templates, graphics, and assets generated overnight. Ready for morning signal ingestion.',
        },
        {
          headline: 'Analytics & Reporting',
          body: 'Performance data compiled across all platforms. Daily reports generated for morning review.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: '24/7 operations without overnight staff' },
        { pillar: 'Brand Amplification', text: 'Global audience coverage across time zones' }
      ]
    },
    {
      id: 'weekly-cycle',
      title: 'Weekly Operations',
      shortSubtitle: 'Recurring Weekly Tasks',
      narrationScript: 'Beyond daily operations, weekly cycles manage podcast production, tournament progression, seasonal content, and performance optimization.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Podcast Production',
          body: 'Multi-language podcast episodes produced weekly. Market recaps, tournament highlights, and educational content in Chinese, Spanish, Arabic, Portuguese, and more.',
        },
        {
          headline: 'Tournament Progression',
          body: 'Weekly tournament results compiled. Division promotions, badge awards, and leaderboard updates processed.',
        },
        {
          headline: 'Content Optimization',
          body: 'Performance data analyzed to optimize future content. Trending formats, successful hooks, and audience preferences inform next week\'s strategy.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Weekly tasks run without manual coordination' },
        { pillar: 'Customer Acquisition', text: 'Continuous optimization improves conversion' }
      ]
    },
    {
      id: 'human-gates',
      title: 'Human-in-the-Loop Gates',
      shortSubtitle: 'Quality & Compliance Controls',
      narrationScript: 'Throughout every operation, human approval gates ensure brand safety and quality. AI proposes, humans approve. Speed of automation with safety of human judgment.',
      componentId: 'termsLock',
      steps: [
        {
          headline: 'Content Approval',
          body: 'All AI-generated content can be gated by human review before publishing. Scripts, graphics, and posts reviewed on demand.',
        },
        {
          headline: 'Engagement Approval',
          body: 'Automated comment responses queued for human approval before posting. Brand voice and accuracy verified.',
        },
        {
          headline: 'Escalation Protocols',
          body: 'Sensitive topics, breaking news, and potential controversies flagged for human decision. AI knows when to pause and ask.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Speed of AI with safety of human oversight' }
      ],
      complianceNote: 'Human approval available at every stage of the pipeline'
    }
  ]
};
