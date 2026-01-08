import { JourneyData } from '../types';

export const ecosystemJourney: JourneyData = {
  id: 'vault-ecosystem',
  name: 'The Dayrade Ecosystem',
  sections: [
    {
      id: 'signal-discovery',
      title: 'Signal Discovery',
      shortSubtitle: 'AI-Powered Market Intelligence',
      narrationScript: 'The ecosystem begins with intelligent signal discovery. Our AI monitors public trading conversations across social platforms in real-time, identifying topics, tickers, catalysts, and sentiment that drive market narratives.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Conversation Monitoring',
          body: 'AI crawls X, Reddit, Discord, Stocktwits, and specialized trading forums. No private data, only public discourse that shapes market sentiment.',
          industryCopy: {
            propFirm: { body: 'Identify trending strategies and trader discussions relevant to your funded trader candidates.' },
            brokerExchange: { body: 'Surface market themes and instrument interest that align with your product offerings.' },
            cryptoCasino: { body: 'Track crypto narratives, meme trends, and prediction opportunities in real-time.' }
          }
        },
        {
          headline: 'Signal Extraction',
          body: 'Topics, tickers, catalysts, and sentiment extracted automatically. Raw conversations become structured content opportunities.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces research and content curation roles' },
        { pillar: 'Brand Amplification', text: 'Always-current content aligned with market conversation' }
      ]
    },
    {
      id: 'ai-processing',
      title: 'AI Analysis Engine',
      shortSubtitle: 'Intelligent Content Pipeline',
      narrationScript: 'Raw signals flow into our AI analysis engine. Here, market conversations transform into structured show scripts, commentary narratives, and content formats ready for production.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Script Generation',
          body: 'AI generates show scripts with our influencer commentator personas. Consistent character voices, market education, entertainment value built in.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Multi-Format Adaptation',
          body: 'Single source material becomes full episodes, highlight clips, podcast segments, social posts, and written recaps automatically.'
        },
        {
          headline: 'Human Review Gate',
          body: 'All generated content queued for human editorial review before production begins. Brand safety and accuracy checks built into the workflow.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces writers, researchers, and script editors' },
        { pillar: 'Brand Amplification', text: 'Consistent quality and voice at scale' }
      ],
      complianceNote: 'Human review available before all content enters production'
    },
    {
      id: 'episode-production',
      title: 'Full Episode Production',
      shortSubtitle: 'Automated Show Assembly',
      narrationScript: 'Approved scripts flow into automated video production. Virtual commentators, graphics, overlays, and effects assembled without manual editing intervention.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Virtual Commentators',
          body: 'Our AI-driven influencer personas present market coverage with consistent character, style, and entertainment value.'
        },
        {
          headline: 'Graphics & Overlays',
          body: 'Partner branding, sponsor placements, ticker displays, and visual effects applied automatically to match show templates.'
        },
        {
          headline: 'Daily Show Production',
          body: 'Market-day shows produced before opening bell, post-market recaps generated within hours of close, weekly roundups assembled on schedule.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces video editors and production staff' },
        { pillar: 'Sponsorship', text: 'Premium pre-roll and mid-roll inventory' }
      ]
    },
    {
      id: 'highlight-extraction',
      title: 'Highlight Detection',
      shortSubtitle: 'Key Moment Identification',
      narrationScript: 'AI watches completed episodes and identifies shareable moments. Dramatic trades, key insights, quotable commentary, and reaction-worthy content flagged automatically.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Moment Detection',
          body: 'AI identifies peak engagement moments: dramatic reversals, sharp insights, humorous exchanges, and visually compelling sequences.'
        },
        {
          headline: 'Clip Boundary Setting',
          body: 'Start and end points set to maximize engagement while maintaining context. Hooks, payoffs, and calls-to-action optimized per platform.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: '50+ clips generated per market day' }
      ]
    },
    {
      id: 'clip-extraction',
      title: 'Clip Extraction',
      shortSubtitle: 'Platform-Optimized Shorts',
      narrationScript: 'Marked highlights become platform-ready clips. Vertical for TikTok and Reels, square for feeds, landscape for YouTube shorts. Each format optimized for its algorithm.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Multi-Format Rendering',
          body: 'Single source clip rendered in vertical, square, and landscape formats. Captions, thumbnails, and text overlays generated for each.'
        },
        {
          headline: 'Platform Optimization',
          body: 'Hook placement, duration, text style, and call-to-action positioning tailored for each platform algorithm and audience behavior.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces clip editors and format specialists' }
      ]
    },
    {
      id: 'distribution',
      title: 'Multi-Platform Distribution',
      shortSubtitle: '10+ Simultaneous Channels',
      narrationScript: 'Ready content publishes simultaneously across ten or more platforms. YouTube, TikTok, Instagram, X, Facebook, Reddit, Discord, Twitch, Bluesky, Threads, and expanding.',
      componentId: 'accessGate',
      steps: [
        {
          headline: 'Simultaneous Publishing',
          body: 'Single workflow pushes content to all platforms. Optimal timing per channel, native formatting, and platform-specific hashtags applied automatically.',
          optionalPopupId: 'sponsorship'
        },
        {
          headline: 'Platform Coverage',
          body: 'YouTube, TikTok, Instagram, X (Twitter), Facebook, Reddit, Discord, Twitch, Bluesky, Threads. New platforms added as they emerge.'
        },
        {
          headline: 'Human Approval Gate',
          body: 'All publishing can be gated by human approval. Partner brand safety and compliance workflows available at every stage.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Unified presence across all major channels' },
        { pillar: 'Sponsorship', text: 'Premium inventory across 10+ platforms' }
      ],
      complianceNote: 'Human approval available before cross-platform publishing'
    },
    {
      id: 'social-traffic',
      title: 'Social Traffic Engine',
      shortSubtitle: 'Driving Platform Visits',
      narrationScript: 'Every piece of content includes calls-to-action driving viewers to the Dayrade platform. Comments, bio links, pinned posts, and stories all funnel traffic to your branded destination.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'CTA Integration',
          body: 'Every clip, post, and comment includes natural calls-to-action driving traffic to your tournament dashboard.'
        },
        {
          headline: 'Bio & Link Optimization',
          body: 'Profile links, link trees, and story swipe-ups continuously updated with current promotions, tournaments, and entry points.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Organic traffic converts at higher rates than paid' }
      ]
    },
    {
      id: 'landing-conversion',
      title: 'Landing Conversion',
      shortSubtitle: 'Viewer to User',
      narrationScript: 'Traffic lands on your branded Dayrade dashboard. Gamified onboarding, Spirit Animal avatar creation, and immediate engagement opportunities convert viewers into registered users.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Gamified Onboarding',
          body: 'New visitors guided through account creation with Spirit Animal avatar selection, username claiming, and immediate engagement opportunities.'
        },
        {
          headline: 'Instant Engagement',
          body: 'Users can comment, earn points, and participate in community activities immediately after registration. No waiting for verification to feel included.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Gamified onboarding increases completion by 65%' }
      ]
    },
    {
      id: 'tournament-entry',
      title: 'Tournament Entry',
      shortSubtitle: 'User to Player',
      narrationScript: 'Engaged users become tournament players. Real competition, real leaderboards, real prizes. This is where casual interest transforms into committed engagement.',
      componentId: 'leagueLadder',
      steps: [
        {
          headline: 'Tournament Access',
          body: 'Verified users enter real tournaments across Novice, Enthusiast, and Pro divisions. Competition drives engagement and retention.',
          industryCopy: {
            propFirm: { body: 'Tournament performance provides evaluation data for funded trader selection.' },
            brokerExchange: { body: 'Players demonstrate trading activity and platform value through competition.' },
            cryptoCasino: { body: 'Prediction tournaments with crypto prizes drive deposits and engagement.' }
          }
        },
        {
          headline: 'Partner Account Requirement',
          body: 'To claim prizes and advance divisions, players must complete partner account creation. This is your Qualified Acquisition Event.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Tournament players convert to partner customers at 12x rate' }
      ]
    },
    {
      id: 'rewards-badges',
      title: 'Rewards & Badges',
      shortSubtitle: 'Identity & Recognition',
      narrationScript: 'Players earn points, badges, and recognition. These create emotional investment and social proof that users share organically across their networks.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Badge System',
          body: 'Verified, Player, Player of the Day, Best Risk Management, Most Improved, and more. Badges are earned through actions, creating aspiration.',
          optionalPopupId: 'rewardsSystem'
        },
        {
          headline: 'Points Economy',
          body: 'Points earned through performance, engagement, and advocacy. Redeemable for entries, avatar upgrades, cosmetics, and platform perks.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Badge sharing creates organic reach' }
      ]
    },
    {
      id: 'identity-creation',
      title: 'Identity Creation',
      shortSubtitle: 'Spirit Animal Personas',
      narrationScript: 'Users create Spirit Animal personas that reflect their trading style. These anthropomorphic avatars become personal brands users invest in emotionally.',
      componentId: 'termsLock',
      steps: [
        {
          headline: 'Spirit Animal Selection',
          body: 'Users choose an animal persona that reflects their trading personality. Wolves, foxes, owls, bears, and more create creative identity beyond bulls and candles.'
        },
        {
          headline: 'Avatar Evolution',
          body: 'Avatars upgrade with points and achievements. Visual progression creates investment and aspiration.'
        },
        {
          headline: 'Player Cards',
          body: 'Personal dayra.de profile pages display achievements, stats, and badges. Shareable social proof that users post organically.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Identity investment drives organic sharing' }
      ]
    },
    {
      id: 'social-sharing',
      title: 'Social Sharing',
      shortSubtitle: 'User-Generated Content',
      narrationScript: 'Users share achievements, badges, and player cards organically. Every share is free marketing that drives new viewers into the funnel.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Achievement Sharing',
          body: 'Tournament wins, badge unlocks, and leaderboard placements come with shareable graphics optimized for social platforms.'
        },
        {
          headline: 'Free Marketing',
          body: 'Every user share drives new viewers to discover your branded tournament platform. Organic acquisition at zero marginal cost.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'User sharing reduces acquisition costs significantly' },
        { pillar: 'Brand Amplification', text: 'Participant content extends reach exponentially' }
      ]
    },
    {
      id: 'advocate-loop',
      title: 'Advocate Loop',
      shortSubtitle: 'Self-Sustaining Growth',
      narrationScript: 'The most engaged users become brand advocates. They create content, invite friends, and drive growth without additional investment. The loop is complete.',
      componentId: 'accessGate',
      steps: [
        {
          headline: 'User to Advocate',
          body: 'Top performers and engaged users become organic advocates. They create content, host watch parties, and recruit friends.'
        },
        {
          headline: 'Self-Sustaining Engine',
          body: 'The ecosystem feeds itself. Content drives viewers, viewers become users, users become players, players become advocates, advocates drive new viewers.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Self-sustaining growth reduces marginal acquisition cost' },
        { pillar: 'Category Ownership Upside', text: 'Network effects compound over time' }
      ]
    }
  ]
};
