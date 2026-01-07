import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronLeft, Lock, Radio, Users, UserPlus, FileText, Clapperboard, Trophy, Calculator } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation, Link } from "wouter";

type Journey = 'engine' | 'conversion' | 'rewards' | 'league' | 'roi';

interface JourneyData {
  id: Journey;
  title: string;
  icon: typeof Radio;
  color: string;
  steps: {
    title: string;
    content: string[];
  }[];
}

const journeys: JourneyData[] = [
  {
    id: 'engine',
    title: 'Content Engine',
    icon: Clapperboard,
    color: 'from-purple-500 to-pink-500',
    steps: [
      {
        title: 'Signal Ingestion',
        content: [
          'Monitor most active public day trading conversations',
          'Extract topics, tickers, catalysts, and sentiment',
          'Sources include major social channels and communities',
          'This becomes raw material for show and tournament narrative',
        ],
      },
      {
        title: 'Script Formation',
        content: [
          'Daily outline built from real-time market activity',
          'Segments for setups, risk management, and narrative',
          'Commentator roles and beats are assigned automatically',
          'Designed to be repeatable, consistent, and fast',
        ],
      },
      {
        title: 'Show Generation',
        content: [
          'AI commentators as persistent influencer brands',
          'Appear in main show, shorts, and post-match analysis',
          'Replaces need to pay external influencers',
          'Full media operation without full media headcount',
        ],
      },
      {
        title: 'Shorts Factory',
        content: [
          'Shorts generated automatically from the show',
          'Captions, hooks, and formats created per platform',
          'Thumbnails and titles are generated',
          'Human-in-the-loop approval available before publishing',
        ],
      },
      {
        title: 'Distribution Matrix',
        content: [
          'X, YouTube, TikTok, Instagram, Threads, Facebook',
          'Reddit, Discord, Twitch, Bluesky',
          'Scheduling is automated and consistent',
          'Every piece points back to the league and partner',
        ],
      },
      {
        title: 'Engagement Loop',
        content: [
          'Monitor replies and engagement across all platforms',
          'Generate responses designed to increase reach',
          'Human-in-the-loop approval before posting responses',
          'Community interaction is continuous, not occasional',
        ],
      },
    ],
  },
  {
    id: 'conversion',
    title: 'Conversion Funnel',
    icon: UserPlus,
    color: 'from-cyan-500 to-blue-500',
    steps: [
      {
        title: 'Viewer Stage',
        content: [
          'Anyone can watch the league and content without signup',
          'Watching builds curiosity and trust',
          'Interaction is gated behind signup',
          'Low friction entry keeps funnel wide open',
        ],
      },
      {
        title: 'User Conversion',
        content: [
          'Choose handle and receive personal player card page',
          'Receive spirit-animal avatar that reflects identity',
          'Starter reward points (not enough for tournament entry)',
          'Ability to follow, react, and post inside platform',
        ],
      },
      {
        title: 'Verified Status',
        content: [
          'Verified badge increases credibility',
          'Higher earning potential for reward points',
          'Access to points-based predictive side challenges',
          'Sets up transition to player eligibility',
        ],
      },
      {
        title: 'Player Activation',
        content: [
          'Single, simple partner onboarding action',
          'This is where users become partner clients',
          'Qualified acquisition event triggers',
          'Seamless and guided, not brute force selling',
        ],
      },
    ],
  },
  {
    id: 'rewards',
    title: 'Rewards & Identity',
    icon: Radio,
    color: 'from-orange-500 to-red-500',
    steps: [
      {
        title: 'Spirit Animal System',
        content: [
          'Each user receives unique spirit animal avatar',
          'Avatars reflect trading style and personality',
          'Points can unlock avatar upgrades and variants',
          'Creates emotional connection to platform identity',
        ],
      },
      {
        title: 'Player Cards',
        content: [
          'Personal dayra.de username cards',
          'Shareable profile pages as social hub',
          'Display badges, stats, and achievements',
          'Featured placement perks for top performers',
        ],
      },
      {
        title: 'Badge System',
        content: [
          'Verified and Player badges as baseline',
          'Player of the Day, Best Post, Funniest Comment',
          'Best Risk Management, Biggest Comeback',
          'Most Helpful and community recognition badges',
        ],
      },
      {
        title: 'Points Redemption',
        content: [
          'Free or discounted tournament entry',
          'Avatar generation, upgrades, and variants',
          'Profile cosmetics and limited badges',
          'Merch design unlocks (user pays materials, printing, shipping)',
          'Highlight boosts and featured placement perks',
        ],
      },
    ],
  },
  {
    id: 'league',
    title: 'League Operations',
    icon: Trophy,
    color: 'from-green-500 to-emerald-500',
    steps: [
      {
        title: 'Division Structure',
        content: [
          'Three divisions: Novice, Enthusiast, Pro',
          'Progression paths between divisions',
          'Skill-based matchmaking within divisions',
          'Special seasonal formats and themed challenges',
        ],
      },
      {
        title: 'Broadcast Coverage',
        content: [
          'Live broadcasts on Twitch and YouTube primary',
          'Post-match analysis shows',
          'Highlight reels and daily recaps',
          'Additional streaming endpoints supported',
        ],
      },
      {
        title: 'Human-in-the-Loop',
        content: [
          'Compliance review for outbound media',
          'Brand safety checks on all content',
          'Moderation and community support automation',
          'Escalation protocols for sensitive content',
        ],
      },
      {
        title: 'Expansion Lanes',
        content: [
          'Currently US equities market',
          'Replicable to Crypto, FX, other asset classes',
          'Multi-language support for global markets',
          'No major invention needed for new markets',
        ],
      },
    ],
  },
  {
    id: 'roi',
    title: 'ROI Deep Dive',
    icon: Calculator,
    color: 'from-yellow-500 to-orange-500',
    steps: [
      {
        title: 'Sponsorship Revenue',
        content: [
          'Sellable inventory across broadcasts, dashboard, shows',
          'Partner receives primary brand lane',
          'Co-sponsors fill non-competing categories',
          'Revenue split: 70% partner, 30% Seronn',
          'Can offset partner investment with real media economics',
        ],
      },
      {
        title: 'Employee Offset',
        content: [
          'Traditional: 20-50 person media operation',
          'Researchers, producers, editors, motion designers',
          'Social managers, community managers, support staff',
          'Dayrade: autonomous pipeline with small human QA team',
        ],
      },
      {
        title: 'Customer Acquisition',
        content: [
          'League is the funnel: viewers watch free',
          'Interaction requires registration',
          'Identity and rewards drive conversion',
          'Tournament access exclusive through partner',
          'Engagement becomes qualified customers',
        ],
      },
      {
        title: 'Brand Amplification',
        content: [
          'Daily long-form shows plus shorts',
          'Coverage across all major social platforms',
          'Comment engagement loops multiply reach',
          'Multi-language replication for global audience',
          'Build influencer talent as brand asset',
        ],
      },
      {
        title: 'Ownership Upside',
        content: [
          'Finance is the biggest game in the world',
          'A league around it can become global sport category',
          'Shift from buying ads to owning media property',
          'First-mover advantage in finance entertainment',
          'Expansion lanes: equities now, crypto and FX later',
        ],
      },
    ],
  },
];

export default function Vault() {
  const [hasAccess, setHasAccess] = useState(false);
  const [selectedJourney, setSelectedJourney] = useState<Journey | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [, navigate] = useLocation();

  useEffect(() => {
    const access = localStorage.getItem('vaultAccess') === 'true';
    if (!access) {
      navigate('/vault-access');
    } else {
      setHasAccess(true);
    }
  }, [navigate]);

  if (!hasAccess) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white/60">Checking access...</div>
      </div>
    );
  }

  const activeJourney = journeys.find(j => j.id === selectedJourney);

  if (activeJourney) {
    const step = activeJourney.steps[currentStep];
    const progress = ((currentStep + 1) / activeJourney.steps.length) * 100;

    return (
      <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white">
        <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
          <motion.div 
            className={`h-full bg-gradient-to-r ${activeJourney.color}`}
            style={{ width: `${progress}%` }}
          />
        </div>

        <header className="fixed top-2 left-0 right-0 z-40 px-4">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button 
              variant="ghost" 
              onClick={() => {
                setSelectedJourney(null);
                setCurrentStep(0);
              }}
              className="text-white/60"
              data-testid="button-back-to-vault"
            >
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to Vault
            </Button>
            <div className="text-white/40 text-sm font-mono">
              {currentStep + 1} / {activeJourney.steps.length}
            </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-32"
          >
            <div className="max-w-2xl w-full">
              <motion.div 
                className={`w-16 h-16 mx-auto mb-6 rounded-xl bg-gradient-to-br ${activeJourney.color} flex items-center justify-center`}
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <activeJourney.icon className="w-8 h-8 text-white" />
              </motion.div>

              <h1 className="text-3xl md:text-4xl font-display font-bold text-white text-center mb-8">
                {step.title}
              </h1>

              <div className="space-y-4">
                {step.content.map((item, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-lg p-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${activeJourney.color} mt-2`} />
                    <span className="text-white/80">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {currentStep < activeJourney.steps.length - 1 ? (
          <motion.button
            onClick={() => setCurrentStep(prev => prev + 1)}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 text-white/60 hover:text-white"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            data-testid="button-next-vault-step"
          >
            <span className="text-sm">Continue</span>
            <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5">
              <ChevronDown className="w-6 h-6" />
            </div>
          </motion.button>
        ) : (
          <motion.div
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Button 
              onClick={() => {
                setSelectedJourney(null);
                setCurrentStep(0);
              }}
              className={`bg-gradient-to-r ${activeJourney.color} text-white`}
              data-testid="button-complete-journey"
            >
              Complete Journey
            </Button>
          </motion.div>
        )}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white px-4 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <motion.div 
            className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Lock className="w-8 h-8 text-cyan-400" />
          </motion.div>
          
          <h1 className="text-4xl font-display font-bold text-white mb-4">Partner Vault</h1>
          <p className="text-white/60 max-w-lg mx-auto">
            Deep-dive content for vetted partners. Select a journey to explore.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {journeys.map((journey, i) => (
            <motion.button
              key={journey.id}
              onClick={() => setSelectedJourney(journey.id)}
              className={`text-left bg-white/5 border border-white/10 rounded-xl p-6 hover:border-white/20 transition-all group`}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.02 }}
              data-testid={`button-journey-${journey.id}`}
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${journey.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <journey.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-display font-semibold text-white mb-2">{journey.title}</h3>
              <p className="text-white/40 text-sm">{journey.steps.length} sections</p>
            </motion.button>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/">
            <Button variant="ghost" className="text-white/40" data-testid="link-back-to-landing">
              <ChevronLeft className="w-4 h-4 mr-1" />
              Back to Landing
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
