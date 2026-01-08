import { motion } from 'framer-motion';
import { 
  Clock,
  Radio,
  Video,
  Scissors,
  Share2,
  Users,
  MessageSquare,
  BarChart3,
  Shield,
  AlertTriangle,
  CheckCircle2,
  Zap,
  Cpu,
  Eye,
  TrendingUp,
  FileText,
  Settings,
  PlayCircle,
  Activity,
  Sparkles,
  Database,
  Bell
} from 'lucide-react';

interface Operation {
  id: string;
  time: string;
  title: string;
  description: string;
  icon: any;
  automation: 'autonomous' | 'human-optional';
  category: 'content' | 'distribution' | 'moderation' | 'analytics' | 'system';
  duration?: string;
}

const preMarketOperations: Operation[] = [
  {
    id: 'pm-1',
    time: '6:00 AM',
    title: 'Overnight Data Sync',
    description: 'Global market data, news feeds, and social sentiment aggregated',
    icon: Database,
    automation: 'autonomous',
    category: 'system'
  },
  {
    id: 'pm-2',
    time: '7:00 AM',
    title: 'AI Model Warmup',
    description: 'Commentary models loaded, personalities initialized, voice synthesis ready',
    icon: Cpu,
    automation: 'autonomous',
    category: 'system'
  },
  {
    id: 'pm-3',
    time: '8:00 AM',
    title: 'Pre-Market Signal Analysis',
    description: 'Futures, pre-market movers, overnight news analyzed for talking points',
    icon: TrendingUp,
    automation: 'autonomous',
    category: 'content',
    duration: '45 min'
  },
  {
    id: 'pm-4',
    time: '8:45 AM',
    title: 'Pre-Market Show Generation',
    description: 'AI generates script, selects graphics, assembles 20-minute pre-market show',
    icon: Video,
    automation: 'autonomous',
    category: 'content',
    duration: '15 min'
  },
  {
    id: 'pm-5',
    time: '9:00 AM',
    title: 'Pre-Market Broadcast',
    description: 'Live stream starts on all platforms with market preview and key levels',
    icon: PlayCircle,
    automation: 'autonomous',
    category: 'distribution',
    duration: '20 min'
  },
  {
    id: 'pm-6',
    time: '9:00 AM',
    title: 'Brand Safety Pre-Check',
    description: 'AI moderation scans generated content for brand risk (human review optional)',
    icon: Shield,
    automation: 'human-optional',
    category: 'moderation',
    duration: '5 min'
  },
  {
    id: 'pm-7',
    time: '9:20 AM',
    title: 'Tournament Lobby Opens',
    description: 'Daily tournament activated, players can join and set predictions',
    icon: Users,
    automation: 'autonomous',
    category: 'system'
  }
];

const marketHoursOperations: Operation[] = [
  {
    id: 'mh-1',
    time: '9:30 AM',
    title: 'Market Open Coverage',
    description: 'AI commentary switches to live market action, real-time price movements',
    icon: Radio,
    automation: 'autonomous',
    category: 'content',
    duration: '6.5 hours'
  },
  {
    id: 'mh-2',
    time: '9:30 AM',
    title: 'Tournament Goes Live',
    description: 'Predictions locked, live leaderboard updates, in-game events triggered',
    icon: Activity,
    automation: 'autonomous',
    category: 'system',
    duration: '6.5 hours'
  },
  {
    id: 'mh-3',
    time: 'Continuous',
    title: 'Auto-Clipping Engine',
    description: 'AI identifies highlight moments, edits clips, adds captions (~25 clips/day)',
    icon: Scissors,
    automation: 'autonomous',
    category: 'content',
    duration: 'Ongoing'
  },
  {
    id: 'mh-4',
    time: 'Continuous',
    title: 'Social Distribution',
    description: 'Clips auto-posted to 8+ platforms with platform-specific formatting (~40 posts/day)',
    icon: Share2,
    automation: 'autonomous',
    category: 'distribution',
    duration: 'Ongoing'
  },
  {
    id: 'mh-5',
    time: 'Continuous',
    title: 'Community Moderation',
    description: 'AI moderates chat, filters spam, flags policy violations for review',
    icon: Shield,
    automation: 'human-optional',
    category: 'moderation',
    duration: 'Ongoing'
  },
  {
    id: 'mh-6',
    time: 'Continuous',
    title: 'Engagement Tracking',
    description: 'Views, clicks, shares, tournament participation logged in real-time',
    icon: Eye,
    automation: 'autonomous',
    category: 'analytics',
    duration: 'Ongoing'
  },
  {
    id: 'mh-7',
    time: 'Continuous',
    title: 'Player Support Bot',
    description: 'AI handles common questions, escalates complex issues to partner',
    icon: MessageSquare,
    automation: 'human-optional',
    category: 'system',
    duration: 'Ongoing'
  },
  {
    id: 'mh-8',
    time: 'Every 30 min',
    title: 'Market Update Segments',
    description: 'AI generates fresh commentary on sector rotations, movers, news breaks',
    icon: Sparkles,
    automation: 'autonomous',
    category: 'content',
    duration: '2-3 min each'
  }
];

const postMarketOperations: Operation[] = [
  {
    id: 'pm-1',
    time: '4:00 PM',
    title: 'Market Close & Tournament Settlement',
    description: 'Final prices locked, winners calculated, leaderboard finalized, rewards distributed',
    icon: CheckCircle2,
    automation: 'autonomous',
    category: 'system',
    duration: '5 min'
  },
  {
    id: 'pm-2',
    time: '4:05 PM',
    title: 'Post-Market Show Generation',
    description: 'AI analyzes full day, generates recap script with top movers and tournament highlights',
    icon: FileText,
    automation: 'autonomous',
    category: 'content',
    duration: '15 min'
  },
  {
    id: 'pm-3',
    time: '4:20 PM',
    title: 'Post-Market Broadcast',
    description: '25-minute recap show with daily winners, market review, tomorrow preview',
    icon: Video,
    automation: 'autonomous',
    category: 'distribution',
    duration: '25 min'
  },
  {
    id: 'pm-4',
    time: '4:45 PM',
    title: 'Daily Analytics Package',
    description: 'Engagement metrics, tournament stats, viral performance compiled',
    icon: BarChart3,
    automation: 'autonomous',
    category: 'analytics',
    duration: '15 min'
  },
  {
    id: 'pm-5',
    time: '5:00 PM',
    title: 'Partner Dashboard Update',
    description: 'Executive summary sent with key metrics, flagged issues, optimization recommendations',
    icon: Bell,
    automation: 'autonomous',
    category: 'analytics'
  },
  {
    id: 'pm-6',
    time: '5:00 PM',
    title: 'Brand Safety Review',
    description: 'Daily content audit report generated for partner review (optional check)',
    icon: AlertTriangle,
    automation: 'human-optional',
    category: 'moderation'
  }
];

const overnightOperations: Operation[] = [
  {
    id: 'on-1',
    time: '6:00 PM - 6:00 AM',
    title: 'Content Indexing & SEO',
    description: 'All clips and episodes indexed, transcriptions generated, metadata optimized',
    icon: Database,
    automation: 'autonomous',
    category: 'system'
  },
  {
    id: 'on-2',
    time: 'Overnight',
    title: 'Global Market Monitoring',
    description: 'Asian/European markets tracked, breaking news flagged for pre-market analysis',
    icon: Radio,
    automation: 'autonomous',
    category: 'content'
  },
  {
    id: 'on-3',
    time: 'Overnight',
    title: 'Social Engagement',
    description: 'Auto-responses to comments, viral clip detection, community activity monitoring',
    icon: MessageSquare,
    automation: 'autonomous',
    category: 'distribution'
  },
  {
    id: 'on-4',
    time: 'Overnight',
    title: 'System Health Checks',
    description: 'Infrastructure monitoring, API health, database optimization, backup verification',
    icon: Settings,
    automation: 'autonomous',
    category: 'system'
  },
  {
    id: 'on-5',
    time: 'Overnight',
    title: 'ML Model Updates',
    description: 'Commentary models refined based on engagement data, A/B test results analyzed',
    icon: Cpu,
    automation: 'autonomous',
    category: 'system'
  }
];

const automationStats = [
  {
    label: 'Fully Autonomous',
    count: preMarketOperations.filter(op => op.automation === 'autonomous').length +
           marketHoursOperations.filter(op => op.automation === 'autonomous').length +
           postMarketOperations.filter(op => op.automation === 'autonomous').length +
           overnightOperations.filter(op => op.automation === 'autonomous').length,
    color: 'green',
    icon: Zap
  },
  {
    label: 'Human Optional',
    count: preMarketOperations.filter(op => op.automation === 'human-optional').length +
           marketHoursOperations.filter(op => op.automation === 'human-optional').length +
           postMarketOperations.filter(op => op.automation === 'human-optional').length +
           overnightOperations.filter(op => op.automation === 'human-optional').length,
    color: 'amber',
    icon: Eye
  }
];

function OperationCard({ operation, index }: { operation: Operation; index: number }) {
  const Icon = operation.icon;
  const isAutonomous = operation.automation === 'autonomous';

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`bg-white/5 border rounded-xl p-4 hover:border-cyan-500/30 transition-colors ${
        isAutonomous ? 'border-green-500/20' : 'border-amber-500/20'
      }`}
    >
      <div className="flex items-start gap-4">
        {/* Time */}
        <div className="flex-shrink-0 text-right min-w-[70px]">
          <div className="text-cyan-400 text-sm">{operation.time}</div>
          {operation.duration && (
            <div className="text-white/40 text-xs mt-1">{operation.duration}</div>
          )}
        </div>

        {/* Icon */}
        <div className={`p-2 rounded-lg border flex-shrink-0 ${
          isAutonomous 
            ? 'bg-green-500/10 border-green-500/20' 
            : 'bg-amber-500/10 border-amber-500/20'
        }`}>
          <Icon size={18} className={isAutonomous ? 'text-green-400' : 'text-amber-400'} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h4 className="text-white text-sm">{operation.title}</h4>
            <div className={`px-2 py-0.5 rounded-full text-xs whitespace-nowrap flex-shrink-0 ${
              isAutonomous
                ? 'bg-green-500/20 text-green-400'
                : 'bg-amber-500/20 text-amber-400'
            }`}>
              {isAutonomous ? 'Autonomous' : 'Human Optional'}
            </div>
          </div>
          <p className="text-white/60 text-xs leading-relaxed">{operation.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

function TimelineSection({ 
  title, 
  subtitle, 
  operations, 
  color,
  delay 
}: { 
  title: string; 
  subtitle: string; 
  operations: Operation[]; 
  color: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      className="space-y-4"
    >
      <div className={`border-l-4 border-${color}-500 pl-6`}>
        <div className={`text-${color}-400 text-xs tracking-wider mb-1`}>{title}</div>
        <h2 className="text-white mb-1">{subtitle}</h2>
        <p className="text-white/60 text-sm">
          {operations.filter(op => op.automation === 'autonomous').length} autonomous operations, {' '}
          {operations.filter(op => op.automation === 'human-optional').length} human-optional checkpoints
        </p>
      </div>

      <div className="space-y-3">
        {operations.map((operation, index) => (
          <OperationCard key={operation.id} operation={operation} index={index} />
        ))}
      </div>
    </motion.div>
  );
}

export function VaultOperationsPage() {
  const totalOperations = preMarketOperations.length + marketHoursOperations.length + 
                          postMarketOperations.length + overnightOperations.length;
  const autonomousCount = automationStats.find(s => s.label === 'Fully Autonomous')?.count || 0;
  const autonomousPercent = Math.round((autonomousCount / totalOperations) * 100);

  return (
    <div className="min-h-screen pt-32 pb-20">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
          <Clock size={14} />
          <span>OPERATIONS RUNBOOK</span>
        </div>
        <h1 className="text-white mb-4">Daily Operations</h1>
        <p className="text-white/60 text-lg max-w-3xl">
          Complete market-day runbook showing autonomous operations and optional human touchpoints
        </p>
      </motion.div>

      {/* Automation Overview */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/20 rounded-2xl p-8"
      >
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="text-center">
            <div className="text-green-400 text-4xl mb-2">{autonomousPercent}%</div>
            <div className="text-white/60 text-sm">Fully Autonomous</div>
            <div className="text-white/40 text-xs mt-1">{autonomousCount} operations</div>
          </div>
          <div className="text-center">
            <div className="text-cyan-400 text-4xl mb-2">{totalOperations}</div>
            <div className="text-white/60 text-sm">Daily Operations</div>
            <div className="text-white/40 text-xs mt-1">Across all time periods</div>
          </div>
          <div className="text-center">
            <div className="text-amber-400 text-4xl mb-2">{totalOperations - autonomousCount}</div>
            <div className="text-white/60 text-sm">Human Optional</div>
            <div className="text-white/40 text-xs mt-1">Brand safety & escalations</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {automationStats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className={`bg-${stat.color}-500/10 border border-${stat.color}-500/20 rounded-xl p-4`}>
                <div className="flex items-center gap-3">
                  <div className={`p-2 bg-${stat.color}-500/20 border border-${stat.color}-500/30 rounded-lg`}>
                    <Icon size={20} className={`text-${stat.color}-400`} />
                  </div>
                  <div className="flex-1">
                    <div className={`text-${stat.color}-400 text-sm mb-1`}>{stat.label}</div>
                    <div className="text-white/60 text-xs">
                      {stat.label === 'Fully Autonomous' 
                        ? 'Zero human intervention required'
                        : 'Partner can review/override if desired'}
                    </div>
                  </div>
                  <div className={`text-${stat.color}-400 text-2xl`}>{stat.count}</div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Legend */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="bg-white/5 border border-white/10 rounded-xl p-6"
      >
        <div className="text-white/60 text-xs tracking-wider mb-4">AUTOMATION LEGEND</div>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-green-500/10 border border-green-500/20 rounded-lg flex-shrink-0">
              <Zap size={16} className="text-green-400" />
            </div>
            <div>
              <div className="text-green-400 text-sm mb-1">Fully Autonomous</div>
              <div className="text-white/60 text-xs leading-relaxed">
                Runs automatically with zero human involvement. AI makes all decisions, executes all actions.
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-lg flex-shrink-0">
              <Eye size={16} className="text-amber-400" />
            </div>
            <div>
              <div className="text-amber-400 text-sm mb-1">Human Optional</div>
              <div className="text-white/60 text-xs leading-relaxed">
                AI handles by default, but partner can review, approve, or override. Typically brand safety or escalation scenarios.
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Pre-Market Timeline */}
      <TimelineSection
        title="PRE-MARKET"
        subtitle="6:00 AM - 9:30 AM"
        operations={preMarketOperations}
        color="purple"
        delay={0.4}
      />

      {/* Market Hours Timeline */}
      <TimelineSection
        title="MARKET HOURS"
        subtitle="9:30 AM - 4:00 PM"
        operations={marketHoursOperations}
        color="red"
        delay={0.5}
      />

      {/* Post-Market Timeline */}
      <TimelineSection
        title="POST-MARKET"
        subtitle="4:00 PM - 6:00 PM"
        operations={postMarketOperations}
        color="blue"
        delay={0.6}
      />

      {/* Overnight Timeline */}
      <TimelineSection
        title="OVERNIGHT"
        subtitle="6:00 PM - 6:00 AM"
        operations={overnightOperations}
        color="indigo"
        delay={0.7}
      />

      {/* Human Touchpoint Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="bg-gradient-to-br from-amber-500/10 to-orange-500/10 border border-amber-500/20 rounded-2xl p-8"
      >
        <div className="mb-6">
          <div className="text-amber-400 text-xs tracking-wider mb-2">HUMAN TOUCHPOINTS</div>
          <h2 className="text-white mb-2">Where Humans Are Optional</h2>
          <p className="text-white/60 text-sm">
            These operations run autonomously by default, but partners can choose to review or intervene
          </p>
        </div>

        <div className="space-y-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-amber-500/20 border border-amber-500/30 rounded-lg">
                <Shield size={20} className="text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="text-white mb-2">Brand Safety Review</div>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  AI moderation scans all content pre-broadcast. Partner receives daily audit report. 
                  Can set custom sensitivity thresholds or approve high-risk content manually.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Default Behavior</div>
                    <div className="text-green-400">AI auto-moderates</div>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Partner Override</div>
                    <div className="text-amber-400">Manual review mode</div>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Frequency</div>
                    <div className="text-white">3x/day + overnight</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-amber-500/20 border border-amber-500/30 rounded-lg">
                <MessageSquare size={20} className="text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="text-white mb-2">Community Moderation</div>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  AI handles spam filtering, policy violations, and common questions. Complex issues or 
                  VIP players escalated to partner support queue with context.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">AI Handles</div>
                    <div className="text-green-400">95% of volume</div>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Escalated</div>
                    <div className="text-amber-400">5% edge cases</div>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Response Time</div>
                    <div className="text-white">&lt;30 sec (AI)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6">
            <div className="flex items-start gap-4 mb-4">
              <div className="p-2 bg-amber-500/20 border border-amber-500/30 rounded-lg">
                <AlertTriangle size={20} className="text-amber-400" />
              </div>
              <div className="flex-1">
                <div className="text-white mb-2">Partner Approvals</div>
                <p className="text-white/60 text-sm leading-relaxed mb-4">
                  Major events (regulatory changes, market halts, breaking news) can be set to require 
                  partner approval before AI adjusts commentary or tournament rules.
                </p>
                <div className="grid md:grid-cols-3 gap-4 text-xs">
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Default Behavior</div>
                    <div className="text-green-400">AI adapts automatically</div>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Optional Override</div>
                    <div className="text-amber-400">Approval workflow</div>
                  </div>
                  <div className="bg-black/40 border border-white/10 rounded-lg p-3">
                    <div className="text-white/60 mb-1">Trigger Events</div>
                    <div className="text-white">~2-3/month</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Daily Output Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.9 }}
        className="bg-gradient-to-br from-green-500/10 to-cyan-500/10 border border-green-500/20 rounded-2xl p-8"
      >
        <div className="mb-6">
          <div className="text-green-400 text-xs tracking-wider mb-2">DAILY OUTPUT</div>
          <h2 className="text-white mb-2">What Gets Produced</h2>
          <p className="text-white/60 text-sm">
            Complete content inventory generated autonomously every market day
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
            <div className="p-3 bg-purple-500/20 border border-purple-500/30 rounded-lg inline-flex mb-3">
              <Video size={24} className="text-purple-400" />
            </div>
            <div className="text-white text-3xl mb-1">2</div>
            <div className="text-white/60 text-sm mb-2">Long-Form Shows</div>
            <div className="text-white/40 text-xs">Pre-market + Post-market</div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
            <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg inline-flex mb-3">
              <Radio size={24} className="text-red-400" />
            </div>
            <div className="text-white text-3xl mb-1">6.5</div>
            <div className="text-white/60 text-sm mb-2">Live Hours</div>
            <div className="text-white/40 text-xs">Market hours coverage</div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
            <div className="p-3 bg-cyan-500/20 border border-cyan-500/30 rounded-lg inline-flex mb-3">
              <Scissors size={24} className="text-cyan-400" />
            </div>
            <div className="text-white text-3xl mb-1">~25</div>
            <div className="text-white/60 text-sm mb-2">Viral Clips</div>
            <div className="text-white/40 text-xs">Auto-edited moments</div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-xl p-6 text-center">
            <div className="p-3 bg-green-500/20 border border-green-500/30 rounded-lg inline-flex mb-3">
              <Share2 size={24} className="text-green-400" />
            </div>
            <div className="text-white text-3xl mb-1">~40</div>
            <div className="text-white/60 text-sm mb-2">Social Posts</div>
            <div className="text-white/40 text-xs">8+ platforms</div>
          </div>
        </div>

        <div className="mt-6 bg-black/40 border border-white/10 rounded-xl p-6">
          <div className="text-center">
            <div className="text-white/60 text-xs tracking-wider mb-2">TOTAL CONTENT VOLUME</div>
            <div className="text-green-400 text-2xl mb-1">~67 pieces per market day</div>
            <div className="text-white/40 text-sm">All produced, edited, and distributed autonomously</div>
          </div>
        </div>
      </motion.div>

      {/* Zero Staff Callout */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="bg-gradient-to-r from-green-500/10 via-cyan-500/10 to-purple-500/10 border border-green-500/20 rounded-2xl p-8"
      >
        <div className="flex items-start gap-6">
          <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-xl">
            <Zap size={32} className="text-green-400" />
          </div>
          <div className="flex-1">
            <h2 className="text-white mb-3">Zero Staff Required</h2>
            <p className="text-white/60 leading-relaxed mb-6">
              This entire runbook executes with zero full-time employees. The platform operates autonomously 
              across all time zones, producing broadcast-quality content, managing tournaments, and engaging 
              communities without human intervention. Partners can choose to add human oversight for brand 
              safety or strategic decisions, but it's optional, not required.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="text-green-400 mb-2">Content Team</div>
                <div className="text-white/60 text-sm">Writers, editors, producers</div>
                <div className="text-green-400 text-xs mt-2">→ AI generates all content</div>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="text-green-400 mb-2">Social Team</div>
                <div className="text-white/60 text-sm">Posting, engagement, analytics</div>
                <div className="text-green-400 text-xs mt-2">→ Auto-distributed 8+ platforms</div>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="text-green-400 mb-2">Moderators</div>
                <div className="text-white/60 text-sm">Community management</div>
                <div className="text-green-400 text-xs mt-2">→ AI moderation + escalations</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
export default VaultOperationsPage;
