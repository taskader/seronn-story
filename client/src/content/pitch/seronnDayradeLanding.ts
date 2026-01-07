export type IndustryMode = 'prop' | 'broker' | 'casino';

export interface PartialStepCopy {
  bigLines?: string[];
  bodyBullets?: string[];
  narrationText?: string;
}

export interface StepModal {
  label: string;
  type: 'video' | 'image' | 'demo';
  src?: string;
  demoKey?: string;
}

export interface LandingStep {
  id: string;
  title: string;
  bigLines: string[];
  bodyBullets: string[];
  narration: {
    text: string;
    secondsEstimate?: number;
  };
  visualKey: string;
  modal?: StepModal;
  industryOverrides?: {
    prop?: PartialStepCopy;
    broker?: PartialStepCopy;
    casino?: PartialStepCopy;
  };
}

export interface SeronnDayradeLanding {
  meta: {
    title: string;
    subtitle: string;
  };
  industries: IndustryMode[];
  qaeDefinitions: Record<IndustryMode, string>;
  steps: LandingStep[];
}

export const SERONN_DAYRADE_LANDING: SeronnDayradeLanding = {
  meta: {
    title: "Seronn built Dayrade",
    subtitle: "An autonomous finance esports engine that turns markets into a broadcast league and turns viewers into verified players for one exclusive partner."
  },
  industries: ['prop', 'broker', 'casino'],
  qaeDefinitions: {
    prop: "Qualified Acquisition Event: Paid challenge purchase (evaluation), not funded trader.",
    broker: "Qualified Acquisition Event: Verified account plus first trade executed (illustrative minimum notional threshold).",
    casino: "Qualified Acquisition Event: First time deposit with basic verification (illustrative minimum deposit threshold)."
  },
  steps: [
    {
      id: "splash",
      title: "The world's biggest game becomes a sport",
      bigLines: [
        "Finance is the biggest game in the world",
        "Dayrade turns it into a broadcast league",
        "Built to run autonomously, at scale"
      ],
      bodyBullets: [
        "Three divisions: Novice, Enthusiast, Pro",
        "Always-on shows, clips, and community engagement",
        "A seamless funnel from viewer to verified player",
        "One partner can own the category"
      ],
      narration: {
        text: "Welcome. This is Dayrade, built by Seronn. We turn live markets into a real sport with divisions, storylines, and broadcast content. The engine is designed to run autonomously at scale with a responsible human approval layer. The result is a league that converts viewers into verified players and ultimately into customers of one exclusive partner.",
        secondsEstimate: 25
      },
      visualKey: "HeroStadium"
    },
    {
      id: "signals",
      title: "Signals in",
      bigLines: [
        "We capture what traders care about"
      ],
      bodyBullets: [
        "We watch the most active public day trading conversations",
        "Topics, tickers, catalysts, and sentiment",
        "Sources include major social channels and communities",
        "This becomes the daily content and tournament narrative"
      ],
      narration: {
        text: "Every day starts with signals. We monitor the most active public day trading conversations and extract the topics traders are already obsessed with. That becomes the raw material for the show, the clips, and the league story.",
        secondsEstimate: 15
      },
      visualKey: "SourceCluster",
      modal: { label: "View Example", type: "demo", demoKey: "SignalsDemo" }
    },
    {
      id: "compliance",
      title: "Human approval layer",
      bigLines: [
        "Automation with responsible controls"
      ],
      bodyBullets: [
        "We apply brand safety and compliance checks",
        "Human-in-the-loop approval for outbound media is available",
        "We avoid sensitive claims and keep messaging brand-safe",
        "This is designed for enterprise partners"
      ],
      narration: {
        text: "Before anything goes out, we apply brand safety and compliance checks. We also support a human-in-the-loop approval step for outbound publishing and responses. That is how we keep this enterprise safe while remaining autonomous.",
        secondsEstimate: 15
      },
      visualKey: "ComplianceGate"
    },
    {
      id: "script",
      title: "Daily show plan",
      bigLines: [
        "Signals become a structured script"
      ],
      bodyBullets: [
        "Daily outline built from what the market is doing now",
        "Segments for setups, risk, and narrative",
        "Commentator roles and beats are assigned",
        "Designed to be repeatable, consistent, and fast"
      ],
      narration: {
        text: "We convert signals into a structured show plan. The goal is consistency and speed. The system builds segments, assigns beats, and prepares the commentator flow so production is predictable and scalable.",
        secondsEstimate: 12
      },
      visualKey: "AIEngine"
    },
    {
      id: "podcast",
      title: "Autonomous show production",
      bigLines: [
        "We build our own influencer talent"
      ],
      bodyBullets: [
        "On-air commentators are persistent character brands",
        "They appear in the main show, shorts, and post-match analysis",
        "This replaces the need to pay external influencers",
        "A full media operation without full media headcount"
      ],
      narration: {
        text: "The show is produced using on-air commentator characters designed as influencer brands. Instead of paying for influencers, we build our own talent. Those characters are used everywhere: the main show, shorts, and analysis formats.",
        secondsEstimate: 15
      },
      visualKey: "PodcastStudio",
      modal: { label: "Watch Sample", type: "video", src: "/media/sample-podcast.mp4" }
    },
    {
      id: "clips",
      title: "Clip factory",
      bigLines: [
        "One show becomes many assets"
      ],
      bodyBullets: [
        "Shorts are generated automatically from the show",
        "Captions, hooks, and formats are created per platform",
        "Thumbnails and titles are generated",
        "Everything stays brand-safe with the approval layer"
      ],
      narration: {
        text: "Next, the show becomes a clip factory. We generate shorts with captions, hooks, and platform-specific formatting. The output looks like a full production team made it, but it is automated and reviewable.",
        secondsEstimate: 12
      },
      visualKey: "ViralClips",
      modal: { label: "View Clip Set", type: "demo", demoKey: "ClipsDemo" }
    },
    {
      id: "distribution",
      title: "Distribution matrix",
      bigLines: [
        "Full social coverage"
      ],
      bodyBullets: [
        "X, YouTube, TikTok, Instagram, Threads, Facebook",
        "Reddit, Discord, Twitch, Bluesky",
        "Twitch and YouTube are primary streaming endpoints",
        "Every piece points back to the league and the partner",
        "Brand amplification becomes always-on"
      ],
      narration: {
        text: "Distribution is automated across every major platform. X, YouTube, TikTok, Instagram, Threads, Facebook, Reddit, Discord, Twitch, and Bluesky. Twitch and YouTube are primary streaming endpoints. The purpose is always-on brand amplification that drives viewers back into the league experience.",
        secondsEstimate: 15
      },
      visualKey: "PlatformCluster"
    },
    {
      id: "engagement",
      title: "Auto engagement",
      bigLines: [
        "Comments become conversations"
      ],
      bodyBullets: [
        "We monitor replies and engagement",
        "We draft responses designed to increase reach",
        "Human-in-the-loop approval is available before posting",
        "Community interaction is continuous, not occasional"
      ],
      narration: {
        text: "Engagement is where most brands fall behind. We monitor replies and generate responses designed to increase reach and continue the conversation. A human approval step can be used before anything posts.",
        secondsEstimate: 12
      },
      visualKey: "AutoEngagement",
      modal: { label: "See Engagement Flow", type: "demo", demoKey: "EngagementDemo" }
    },
    {
      id: "multilingual",
      title: "Multilingual expansion",
      bigLines: [
        "The same engine, every language"
      ],
      bodyBullets: [
        "We can generate content in multiple languages",
        "Localized hooks and platform conventions",
        "Expands reach without expanding headcount",
        "Turns one league into global distribution"
      ],
      narration: {
        text: "The engine can run in multiple languages. That means global expansion without scaling teams linearly. One league can generate global distribution with localized content.",
        secondsEstimate: 10
      },
      visualKey: "GlobalAudience"
    },
    {
      id: "viewer",
      title: "Viewer entry",
      bigLines: [
        "Anyone can watch"
      ],
      bodyBullets: [
        "Visitors can view the league and content without signing up",
        "Watching builds curiosity and trust",
        "Interaction is gated behind signup",
        "This keeps the funnel low friction"
      ],
      narration: {
        text: "People can watch without signing up. That removes friction. But interaction is gated behind signup, so curiosity turns into registration for tangible benefits.",
        secondsEstimate: 10
      },
      visualKey: "TournamentJoin"
    },
    {
      id: "viewer-to-user",
      title: "Why they sign up",
      bigLines: [
        "Identity and rewards, instantly"
      ],
      bodyBullets: [
        "They choose their handle and get a personal player card page",
        "They receive a spirit-animal avatar that reflects style and identity",
        "They receive starter reward points",
        "They can follow, react, and post inside the platform",
        "Starter points are valuable but not enough to enter tournaments"
      ],
      narration: {
        text: "Signup is not a generic account. It is identity. Users pick a handle, receive a player card page, and get a spirit-animal avatar. They also get starter reward points and the ability to follow and post. Points are valuable, but intentionally not enough for tournament entry. That creates a reason to engage and share.",
        secondsEstimate: 18
      },
      visualKey: "IdentityCard",
      modal: { label: "See Player Card", type: "demo", demoKey: "PlayerCardDemo" }
    },
    {
      id: "user-ui",
      title: "User interaction",
      bigLines: [
        "The UI nudges engagement"
      ],
      bodyBullets: [
        "Users can interact, react, follow, and post",
        "They earn points through participation and sharing",
        "They unlock cosmetics, upgrades, and perks",
        "The platform converts users into advocates early"
      ],
      narration: {
        text: "Once someone is a user, the UI nudges participation. They interact, earn points, and unlock upgrades. The system is designed to turn users into advocates early, instead of pushing them to buy immediately.",
        secondsEstimate: 12
      },
      visualKey: "Dashboard"
    },
    {
      id: "user-to-verified",
      title: "Why they verify",
      bigLines: [
        "Status unlocks"
      ],
      bodyBullets: [
        "Verified badge tier increases credibility",
        "Higher earning potential for reward points",
        "Access to advanced features and side challenges using points",
        "Sets up the transition to player eligibility"
      ],
      narration: {
        text: "Verification is about status and unlocks. Verified users gain credibility, earn more points, and can access advanced features like points-based predictive side challenges. It also prepares them for player eligibility.",
        secondsEstimate: 12
      },
      visualKey: "VerificationGate"
    },
    {
      id: "verified-to-player",
      title: "One click to become a client",
      bigLines: [
        "Seamless partner onboarding"
      ],
      bodyBullets: [
        "Verification clears the path to player status",
        "Player onboarding becomes a single, simple action",
        "This is where users become clients of the exclusive partner",
        "Frictionless, not brute force selling"
      ],
      narration: {
        text: "Verified users are now ready to become players. This is where the partner integration shines. Player onboarding becomes a single, simple action, and that is the moment they become a client of the exclusive partner. It is seamless and guided, not brute force selling.",
        secondsEstimate: 15
      },
      visualKey: "OneClickOnboard",
      industryOverrides: {
        prop: {
          bodyBullets: [
            "Verification clears the path to player status",
            "Player onboarding links to paid challenge purchase",
            "Users become funded trader candidates",
            "Credibility from tournament performance transfers to evaluation"
          ],
          narrationText: "Verified users are ready to become players. For prop firms, player onboarding links directly to a paid challenge purchase. Their tournament credibility transfers to evaluation credibility. That is the qualified acquisition event."
        },
        broker: {
          bodyBullets: [
            "Verification clears the path to player status",
            "Player onboarding links to verified trading account creation",
            "First trade execution completes the qualified acquisition event",
            "Seamless transition from tournament to live trading"
          ],
          narrationText: "Verified users are ready to become players. For brokers, player onboarding creates a verified trading account and first trade execution completes the qualified acquisition event. Tournament engagement becomes live trading engagement."
        },
        casino: {
          bodyBullets: [
            "Verification clears the path to player status",
            "Player onboarding links to first deposit",
            "Deposit plus verification completes the qualified acquisition event",
            "Retention mechanics keep players engaged beyond signup"
          ],
          narrationText: "Verified users are ready to become players. For crypto casinos, player onboarding links to first deposit. Deposit plus verification completes the qualified acquisition event. Retention mechanics keep players engaged after signup."
        }
      }
    },
    {
      id: "league",
      title: "The league",
      bigLines: [
        "A real sport structure"
      ],
      bodyBullets: [
        "Three divisions: Novice, Enthusiast, Pro",
        "Seasonal structure with themed challenges and rulesets",
        "Live broadcasts plus post-match analysis shows",
        "Progression, leaderboards, badges, and rewards",
        "Special formats like time-boxed sessions already supported"
      ],
      narration: {
        text: "The league has real sport structure. Three divisions from Novice to Pro. Seasonal structure with themed challenges and special rulesets. Live broadcasts with post-match analysis. Progression, leaderboards, badges, and rewards keep players coming back.",
        secondsEstimate: 15
      },
      visualKey: "LeagueLadder",
      modal: { label: "See League Format", type: "demo", demoKey: "LeagueDemo" }
    },
    {
      id: "rewards-utility",
      title: "Reward points feel valuable",
      bigLines: [
        "Points unlock real value"
      ],
      bodyBullets: [
        "Free or discounted tournament entry",
        "Avatar generation, upgrades, and variants",
        "Points-based predictive side challenges",
        "Profile cosmetics, limited badges, featured placement",
        "Merch design unlocks (users pay materials, printing, shipping)"
      ],
      narration: {
        text: "Points are not cosmetic only. They unlock real value: free entry, avatar generation and upgrades, points-based predictive side challenges, profile cosmetics, highlight boosts, and merch design unlocks. Users pay for materials, but we generate the design. That makes ownership real and turns users into walking brand assets.",
        secondsEstimate: 18
      },
      visualKey: "RewardsLoop"
    },
    {
      id: "pillars",
      title: "Partner ROI stack",
      bigLines: [
        "Five independent ROI lanes"
      ],
      bodyBullets: [
        "Sponsorship inventory across broadcast, dashboard, and shows",
        "Employee offset via autonomous operations with approval controls",
        "Customer acquisition through the exclusive path to play",
        "Brand amplification through always-on content",
        "Ownership upside if the category goes supernova"
      ],
      narration: {
        text: "The partner ROI stacks in five independent lanes: sponsorship inventory, employee offset, customer acquisition, brand amplification, and category ownership upside. Even if one lane underperforms, the others support the investment.",
        secondsEstimate: 15
      },
      visualKey: "ROIPillars",
      industryOverrides: {
        prop: {
          bodyBullets: [
            "Sponsorship inventory across broadcast, dashboard, and shows",
            "Employee offset via autonomous operations with approval controls",
            "Customer acquisition: paid challenge purchases from qualified traders",
            "Brand amplification positions you as the serious trader destination",
            "Ownership upside if finance esports becomes mainstream"
          ]
        },
        broker: {
          bodyBullets: [
            "Sponsorship inventory across broadcast, dashboard, and shows",
            "Employee offset via autonomous operations with approval controls",
            "Customer acquisition: verified accounts plus first trades",
            "Brand amplification drives platform awareness and credibility",
            "Ownership upside in the emerging finance entertainment category"
          ]
        },
        casino: {
          bodyBullets: [
            "Sponsorship inventory across broadcast, dashboard, and shows",
            "Employee offset via autonomous operations with approval controls",
            "Customer acquisition: first deposits with verification",
            "Brand amplification keeps your platform top of mind",
            "Ownership upside as prediction gaming grows"
          ]
        }
      }
    },
    {
      id: "unlock-terms",
      title: "Unlock terms",
      bigLines: [
        "Terms unlock after the full walkthrough"
      ],
      bodyBullets: [
        "This keeps the public pitch compelling and focused",
        "Pricing appears only after full context",
        "Full term sheet requires Partner Vault access",
        "Book a call for final pricing and structure"
      ],
      narration: {
        text: "Terms unlock after the full walkthrough so the story lands first. Once unlocked, you can review the commercial structure. Full term sheet access is reserved for vetted partners.",
        secondsEstimate: 12
      },
      visualKey: "TermsLock"
    },
    {
      id: "cta",
      title: "Request Partner Vault access",
      bigLines: [
        "If you want the term sheet, request access"
      ],
      bodyBullets: [
        "Enter your details and LinkedIn profile",
        "We confirm you match the outreach target list",
        "You receive an access code",
        "Then you can see the full vault journeys and term sheet"
      ],
      narration: {
        text: "To access the Partner Vault, request access. Provide your LinkedIn profile and details. We confirm you match the outreach list and issue an access code. Then you can review the full journeys and term sheet.",
        secondsEstimate: 12
      },
      visualKey: "AccessGate",
      modal: { label: "Request Access", type: "demo", demoKey: "AccessFormDemo" }
    }
  ]
};
