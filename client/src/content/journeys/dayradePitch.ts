import { JourneyData } from './types';

export type { IndustryType, IndustryCopy, JourneyStep, ROICallout, JourneySection, JourneyData } from './types';

export const dayradePitch: JourneyData = {
  id: 'dayrade-pitch',
  name: 'Dayrade Platform Pitch',
  title: 'Seronn Story',
  subtitle: 'The Future of Finance as Sport',
  sections: [
    {
      id: 'splash',
      title: 'Finance x Esports',
      shortSubtitle: 'Autonomous League Engine',
      narrationScript: "Finance is the biggest game in the world. Dayrade turns it into a broadcast league. Built by Seronn, our engine runs autonomously at scale to turn viewers into verified players, and players into customers for one exclusive partner.",
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'The World’s Biggest Game',
          body: 'We turn live markets into a real sport with divisions, storylines, and broadcast content. One partner can own the category.',
        }
      ],
      roiCallouts: [
        { pillar: 'Category Ownership Upside', text: 'Own the "Finance Esports" category exclusively' }
      ]
    },
    {
      id: 'source-intake',
      title: 'Signals In',
      shortSubtitle: 'Market Intelligence',
      narrationScript: "Every day starts with signals. We monitor the most active public day trading conversations and extract the topics traders are already obsessed with. That becomes the raw material for the show, the clips, and the league story.",
      componentId: 'source',
      steps: [
        {
          headline: 'We Capture What Matters',
          body: 'We watch the most active public day trading conversations across X, Reddit, and Discord to capture topics, tickers, and sentiment.',
          optionalPopupId: 'sponsorship'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Position your brand at the center of market conversation' }
      ]
    },
    {
      id: 'compliance',
      title: 'Human Approval Layer',
      shortSubtitle: 'Responsible Automation',
      narrationScript: "Before anything goes out, we apply brand safety and compliance checks. We also support a human-in-the-loop approval step for outbound publishing and responses. That is how we keep this enterprise safe while remaining autonomous.",
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Automation with Controls',
          body: 'Every outward facing media artifact must pass a human-in-the-loop approval step for safety, compliance, and accuracy.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Automated operations with reduced risk' }
      ],
      complianceNote: 'Human-in-the-loop approval required for all publishing'
    },
    {
      id: 'script-generation',
      title: 'Daily Show Plan',
      shortSubtitle: 'Structured Narrative',
      narrationScript: "We convert signals into a structured show plan. The goal is consistency and speed. The system builds segments, assigns beats, and prepares the commentator flow so production is predictable and scalable.",
      componentId: 'ai',
      steps: [
        {
          headline: 'Signals Becomes Script',
          body: 'Daily outline built from market context, creating segments for setups, risk, and narrative beats.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replace editorial planning teams with AI' }
      ]
    },
    {
      id: 'podcast-generation',
      title: 'Autonomous Production',
      shortSubtitle: 'Influencer Talent',
      narrationScript: "The show is produced using on-air commentator characters designed as influencer brands. Instead of paying for external influencers, we build our own talent. Those characters are used everywhere: the main show, shorts, and analysis formats.",
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'We Build Our Own Talent',
          body: 'On-air commentators are persistent character brands that live as social personalities. No expensive influencer contracts.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Own the influencers, don’t rent them' }
      ]
    },
    {
      id: 'clip-factory',
      title: 'Clip Factory',
      shortSubtitle: 'Asset Generation',
      narrationScript: "Next, the show becomes a clip factory. We generate shorts with captions, hooks, and platform-specific formatting. The output looks like a full production team made it, but it is automated and reviewable.",
      componentId: 'viral',
      steps: [
        {
          headline: 'One Show, Many Assets',
          body: 'Shorts are generated automatically (9:16, 1:1, 16:9) with captions, hooks, and formats created per platform.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Eliminate manual video editing and resizing costs' }
      ]
    },
    {
      id: 'distribution',
      title: 'Distribution Matrix',
      shortSubtitle: 'Full Social Suite',
      narrationScript: "Distribution is automated across every major platform. X, YouTube, TikTok, Instagram, Threads, Facebook, Reddit, Discord, Twitch, and Bluesky. Twitch and YouTube are primary streaming endpoints. The purpose is always-on brand amplification that drives viewers back into the league experience.",
      componentId: 'platform',
      steps: [
        {
          headline: 'Full Social Coverage',
          body: 'Simultaneous publishing to X, Reddit, YouTube, TikTok, Instagram, Facebook, Threads, BlueSky, Discord, and Twitch.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Always-on blitz across all platforms' }
      ]
    },
    {
      id: 'engagement',
      title: 'Auto Engagement',
      shortSubtitle: 'Community Management',
      narrationScript: "Engagement is where most brands fall behind. We monitor replies and generate responses designed to increase reach and continue the conversation. A human approval step can be used before anything posts.",
      componentId: 'engagement',
      steps: [
        {
          headline: 'Comments Become Conversations',
          body: 'We monitor replies and draft responses designed to increase reach. Community interaction is continuous, not occasional.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Automated moderation and community management' }
      ]
    },
    {
      id: 'viewer-dashboard',
      title: 'Viewer Dashboard',
      shortSubtitle: 'Traffic Destination',
      narrationScript: "All traffic flows to your branded tournament dashboard. Viewers can watch the league and understand the stakes. Watching builds curiosity and trust, but interaction is gated behind signup to keep the funnel low friction.",
      componentId: 'dashboard',
      steps: [
        {
          headline: 'The Central Hub',
          body: 'Traffic routed to website and tournament viewer dashboard. Visitors can watch, but must sign up to interact.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'High-intent traffic funneled to one destination' }
      ]
    },
    {
      id: 'viewer-to-user',
      title: 'Why Sign Up?',
      shortSubtitle: 'Identity & Rewards',
      narrationScript: "Signup is not a generic account. It is identity. Users pick a handle, receive a player card, and get a spirit-animal avatar that expands our brand universe. They earn starter points to follow and react, but must verify to compete.",
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Identity Economy',
          body: 'Users claim unique handles, generate Spirit Animal avatars, and get a shareable player card.',
        },
        {
          headline: 'Points Utility',
          body: 'Earn points for engagement. Use points for profile boosts, cosmetic upgrades, and side challenges.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Gamified signup increases conversion' }
      ]
    },
    {
      id: 'user-to-verified',
      title: 'Why Verify?',
      shortSubtitle: 'Status Unlocks',
      narrationScript: "Verification is about status and unlocks. Verified users gain the badge, earn higher rewards multipliers, and access predictive side challenges. It sets the stage for the final step: becoming a player.",
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Status & Access',
          body: 'Verification unlocks the badge, higher multipliers, and more earning paths. It creates trust.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Verification filters for high-quality leads' }
      ]
    },
    {
      id: 'verified-to-player',
      title: 'Become a Client',
      shortSubtitle: 'One-Click Onboarding',
      narrationScript: "Verified users are ready to become players. This is where the partner integration shines. Player onboarding becomes a single, simple action, and that is the moment they become a client of the exclusive partner. It is seamless and guided.",
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Seamless Conversion',
          body: 'This is where users become clients. One-click path into partner’s account onboarding.',
          industryCopy: {
            propFirm: { headline: 'Funded Trader Path', body: 'Player onboarding links directly to evaluation purchase. Credibility transfers to the funded path.' },
            brokerExchange: { headline: 'Account Creation', body: 'Player onboarding links to verified trading account. First trade is the acquisition event.' },
            cryptoCasino: { headline: 'First Deposit', body: 'Player onboarding links to first deposit. Retention mechanics keep them playing.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Frictionless conversion from fan to client' }
      ]
    },
    {
      id: 'league',
      title: 'The League',
      shortSubtitle: 'Real Competition',
      narrationScript: "The league has real sport structure. Three divisions: Novice, Enthusiast, and Pro. We run seasonal formats with themed challenges. Live broadcasts and post-match analysis keep players engaged and coming back.",
      componentId: 'leagueLadder',
      steps: [
        {
          headline: 'A Real Sport Structure',
          body: 'Three divisions (Novice, Enthusiast, Pro), seasonal structures, and live broadcasts.',
        }
      ],
      roiCallouts: [
        { pillar: 'Category Ownership Upside', text: 'Create the de facto standard for finance competition' }
      ]
    },
    {
      id: 'roi-lanes',
      title: 'Partner ROI Stack',
      shortSubtitle: 'Five Independent Lanes',
      narrationScript: "The partner ROI stacks in five independent lanes: sponsorship, employee offset, customer acquisition, brand amplification, and category ownership. Even if one lane underperforms, the others support the investment.",
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Five Strategic Pilars',
          body: 'Explore the five lanes of value creation. Interactive model available in the vault.',
        }
      ],
      roiCallouts: [
        { pillar: 'Category Ownership Upside', text: 'Total value exceeds the sum of parts' }
      ]
    },
    {
      id: 'cta',
      title: 'Partner Vault',
      shortSubtitle: 'Request Access',
      narrationScript: "To see the full commercial structure and roadmap, request access to the Partner Vault. Provide your details, and we will issue an access code for the deep-dive journeys.",
      componentId: 'accessGate',
      steps: [
        {
          headline: 'Request Private Access',
          body: 'Enter your details to request access to the Partner Vault, where you can view the full term sheet.',
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Exclusive opportunity for one partner per region' }
      ]
    }
  ]
};
