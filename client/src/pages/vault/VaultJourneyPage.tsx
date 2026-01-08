import { NarrativeTimeline, TimelineNode } from '@/components/narrative/NarrativeTimeline';
import { FilmStrip, FilmFrame } from '@/components/narrative/FilmStrip';
import { DistributionFanOut, ClipDistribution } from '@/components/narrative/DistributionFanOut';
import { TrafficGravity } from '@/components/narrative/TrafficGravity';
import { ConversionStates } from '@/components/narrative/ConversionStates';
import { 
  EpisodeTimelineThumbnail,
  ClipPreviewThumbnail,
  SocialPostThumbnail,
  DashboardThumbnail,
  VerificationBadgeThumbnail
} from '@/components/narrative';
import { motion } from 'framer-motion';
import {
  Search,
  Cpu,
  Video,
  Eye,
  Scissors,
  Share2,
  Users,
  MessageCircle,
  Reply,
  Lock,
  UserPlus,
  BadgeCheck,
  Trophy,
  Zap,
  TrendingUp,
  Radio,
  Repeat,
  CheckCircle2,
  User,
  Image as ImageIcon,
  Award
} from 'lucide-react';

export interface VaultJourneyPageProps {
  onNavigate: (id: string) => void;
}

export function VaultJourneyPage({ onNavigate }: VaultJourneyPageProps) {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="inline-block px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
            COMPLETE USER JOURNEY
          </div>
          <h1 className="text-white mb-4">Signal to advocate in 15 autonomous stages</h1>
          <p className="text-white/60 text-lg max-w-3xl mx-auto">
            Watch the complete loop: market signals transform into broadcasts, broadcasts become viral content, 
            content converts to players, players become advocates who drive the next cycle. Zero staff, fully autonomous.
          </p>
        </motion.div>

        {/* The Timeline */}
        <NarrativeTimeline 
          nodes={createExpandedJourneyNodes()} 
          theme="cyan"
        />

        {/* CTA at bottom */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-32 text-center"
        >
          <div className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-3xl p-12">
            <Repeat size={48} className="text-cyan-400 mx-auto mb-6" />
            <h2 className="text-white mb-4">The loop completes itself</h2>
            <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
              Every new advocate shares their player card. Every share brings new viewers. 
              Every viewer can become the next advocate. Autonomous growth, compounding daily.
            </p>
            <button
              onClick={() => onNavigate('vault-operations')}
              className="px-8 py-4 bg-white text-black rounded-lg hover:bg-white/90 transition-colors inline-flex items-center gap-2"
            >
              <span>See Operations Breakdown</span>
              <CheckCircle2 size={18} />
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function createExpandedJourneyNodes(): TimelineNode[] {
  // Sample data for visuals
  const filmFrames: FilmFrame[] = [
    {
      id: 'frame-1',
      timestamp: '09:30',
      label: 'Market Open',
      thumbnailGradient: 'bg-gradient-to-br from-green-900/40 to-cyan-900/40'
    },
    {
      id: 'frame-2',
      timestamp: '10:15',
      label: 'TSLA Breakout',
      isHighlight: true,
      thumbnailGradient: 'bg-gradient-to-br from-purple-900/40 to-pink-900/40',
      metadata: { viewers: '2.4K', sentiment: 'bullish', engagement: '45K views' }
    },
    {
      id: 'frame-3',
      timestamp: '11:42',
      label: 'Fed Announcement',
      isHighlight: true,
      thumbnailGradient: 'bg-gradient-to-br from-red-900/40 to-orange-900/40',
      metadata: { viewers: '5.1K', sentiment: 'bearish', engagement: '78K views' }
    },
    {
      id: 'frame-4',
      timestamp: '14:55',
      label: 'NVDA Earnings',
      isHighlight: true,
      thumbnailGradient: 'bg-gradient-to-br from-green-900/40 to-emerald-900/40',
      metadata: { viewers: '3.8K', sentiment: 'bullish', engagement: '52K views' }
    }
  ];

  const distributionClips: ClipDistribution[] = [
    {
      id: 'clip-1',
      label: 'TSLA Breakout',
      thumbnailGradient: 'bg-gradient-to-br from-purple-900/40 to-pink-900/40',
      platforms: ['X', 'YouTube', 'TikTok']
    },
    {
      id: 'clip-2',
      label: 'Fed Reaction',
      thumbnailGradient: 'bg-gradient-to-br from-red-900/40 to-orange-900/40',
      platforms: ['X', 'YouTube', 'Reddit']
    },
    {
      id: 'clip-3',
      label: 'NVDA Beat',
      thumbnailGradient: 'bg-gradient-to-br from-green-900/40 to-emerald-900/40',
      platforms: ['X', 'TikTok', 'Instagram']
    }
  ];

  return [
    // STAGE 1: Scrape Sources
    {
      id: 'scrape',
      label: 'Scrape Sources',
      description: 'AI continuously monitors 50+ sources for market signals, trending topics, and viral opportunities in real-time',
      icon: Search,
      metadata: 'STAGE 1 • REAL-TIME',
      visual: (
        <div className="space-y-3">
          {[
            { source: 'Reddit WSB', count: '12K posts/day', status: 'active' },
            { source: 'Twitter Finance', count: '50K tweets/hr', status: 'active' },
            { source: 'News APIs', count: '200 events/hr', status: 'active' },
            { source: 'Discord Servers', count: '8K messages/hr', status: 'active' }
          ].map((item, i) => (
            <motion.div
              key={item.source}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between bg-black/40 border border-white/10 rounded-lg p-3"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-white/80 text-sm">{item.source}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-cyan-400 text-xs">{item.count}</span>
                <CheckCircle2 size={14} className="text-green-400" />
              </div>
            </motion.div>
          ))}
        </div>
      )
    },

    // STAGE 2: AI Processing
    {
      id: 'ai-brain',
      label: 'AI Processing',
      description: 'GPT-4 analyzes signals, generates commentary, and creates market narratives with brand personality',
      icon: Cpu,
      metadata: 'STAGE 2 • <5 MIN',
      visual: (
        <div className="space-y-4">
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40 flex items-center justify-center">
                <Cpu size={16} className="text-cyan-400" />
              </div>
              <span className="text-white/60 text-xs">GPT-4 Analysis</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400"
                  />
                </div>
                <span className="text-cyan-400 text-xs">100%</span>
              </div>
              <p className="text-white/60 text-xs italic mt-2">
                "TSLA breaking key resistance on heavy volume. Momentum building into afternoon session..."
              </p>
            </div>
          </div>
          
          {/* 4 Avatar Commentators */}
          <div className="grid grid-cols-4 gap-2">
            {['Bull', 'Bear', 'Tech', 'Macro'].map((role, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="bg-black/40 border border-cyan-500/20 rounded-lg p-2 text-center"
              >
                <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40" />
                <div className="text-white/60 text-[10px]">{role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },

    // STAGE 3: Full Episode
    {
      id: 'full-episode',
      label: 'Full Episode Production',
      description: '6.5-hour market day broadcast with AI commentary, real-time graphics, and seamless transitions',
      icon: Video,
      metadata: 'STAGE 3 • MARKET HOURS',
      visual: (
        <FilmStrip
          variant="full"
          frames={filmFrames}
          episodeTitle="Market Day Broadcast"
          duration="6.5 hours"
          theme="cyan"
          showScanLine={true}
        />
      )
    },

    // STAGE 4: Highlight Detection
    {
      id: 'highlight-windows',
      label: 'Highlight Detection',
      description: 'AI identifies key moments with high engagement potential based on market volatility and social signals',
      icon: Eye,
      metadata: 'STAGE 4 • CONTINUOUS',
      visual: (
        <FilmStrip
          variant="highlights"
          frames={filmFrames}
          episodeTitle="Key Moments"
          duration="3 highlights detected"
          theme="purple"
          showPulse={true}
        />
      )
    },

    // STAGE 5: Clip Extraction
    {
      id: 'clips-extracted',
      label: 'Clip Extraction',
      description: '~25 clips per day, auto-edited with captions, thumbnails, and platform-specific formatting',
      icon: Scissors,
      metadata: 'STAGE 5 • <10 MIN',
      visual: (
        <FilmStrip
          variant="clips"
          frames={filmFrames.filter(f => f.isHighlight)}
          episodeTitle="Extracted Clips"
          duration="Ready for distribution"
          theme="cyan"
          showPopOut={true}
        />
      )
    },

    // STAGE 6: Multi-Platform Distribution
    {
      id: 'fan-out',
      label: 'Multi-Platform Distribution',
      description: 'Clips auto-posted to 8+ platforms with optimized timing, captions, and hashtags',
      icon: Share2,
      metadata: 'STAGE 6 • ~40 POSTS/DAY',
      visual: (
        <DistributionFanOut
          clips={distributionClips}
          theme="purple"
          title="Auto-Distribution"
          subtitle="Clips spread to 8+ platforms simultaneously"
        />
      )
    },

    // STAGE 7: Traffic Aggregation
    {
      id: 'eyeballs-gather',
      label: 'Traffic Aggregation',
      description: 'Content views compound across platforms, driving organic traffic to tournament dashboard',
      icon: Eye,
      metadata: 'STAGE 7 • COMPOUNDING',
      visual: (
        <div className="max-w-[920px] mx-auto min-h-[280px] md:min-h-[320px] p-4 md:p-5 lg:p-6">
          <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4 mb-12">
            {[
              { platform: 'YouTube', views: '45K' },
              { platform: 'TikTok', views: '78K' },
              { platform: 'X', views: '32K' },
              { platform: 'Instagram', views: '28K' }
            ].map((item, i) => (
              <motion.div
                key={item.platform}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-cyan-500/5 to-cyan-600/5 border border-cyan-500/20 rounded-xl p-4 md:p-5 text-center min-w-0"
              >
                <div className="text-white/60 text-xs mb-2 leading-snug tracking-tight">{item.platform}</div>
                <div className="text-cyan-400 text-xl md:text-2xl mb-1">{item.views}</div>
                <div className="text-white/40 text-[10px] leading-snug">views/day</div>
              </motion.div>
            ))}
          </div>
          
          <div className="bg-black/40 border border-cyan-500/30 rounded-lg p-4 text-center">
            <div className="text-cyan-400 text-2xl md:text-3xl mb-1">183K+</div>
            <div className="text-white/60 text-xs leading-snug tracking-tight">Total Daily Views</div>
          </div>
        </div>
      )
    },

    // STAGE 8: Traffic Flows to Website
    {
      id: 'traffic-flows',
      label: 'Viewers → Website',
      description: 'Viewers magnetically pulled to tournament dashboard through CTAs in every piece of content',
      icon: Users,
      metadata: 'STAGE 8 • GRAVITY EFFECT',
      visual: (
        <TrafficGravity
          theme="cyan"
          dashboardTitle="Daily Tournament"
          title="Traffic Gravity Effect"
          subtitle="Content views convert to active tournament players"
        />
      )
    },

    // STAGE 9: Comment Scraping
    {
      id: 'comments-in',
      label: 'Comment Scraping',
      description: 'AI monitors all comments across platforms, extracting questions, sentiment, and engagement opportunities',
      icon: MessageCircle,
      metadata: 'STAGE 9 • REAL-TIME',
      visual: (
        <div className="space-y-3">
          {[
            { user: '@trader_mike', comment: 'What do you think about NVDA earnings?', platform: 'X', sentiment: 'question' },
            { user: 'u/stockwatcher', comment: 'Love this analysis! 🔥', platform: 'Reddit', sentiment: 'positive' },
            { user: '@market_bull', comment: 'Can you cover SPY tomorrow?', platform: 'TikTok', sentiment: 'question' },
            { user: 'trader_jenny', comment: 'This is so helpful, thanks!', platform: 'YouTube', sentiment: 'positive' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/40 border border-white/10 rounded-lg p-3"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40" />
                  <span className="text-white/80 text-xs">{item.user}</span>
                </div>
                <div className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 rounded text-cyan-400 text-[10px]">
                  {item.platform}
                </div>
              </div>
              <p className="text-white/60 text-xs">{item.comment}</p>
              <div className={`mt-2 inline-block px-2 py-0.5 rounded text-[10px] ${
                item.sentiment === 'question' 
                  ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
                  : 'bg-green-500/10 border border-green-500/20 text-green-400'
              }`}>
                {item.sentiment}
              </div>
            </motion.div>
          ))}
        </div>
      )
    },

    // STAGE 10: Auto Replies
    {
      id: 'replies-out',
      label: 'AI Auto-Replies',
      description: 'GPT-4 generates contextual, brand-aligned responses to questions and engagement opportunities',
      icon: Reply,
      metadata: 'STAGE 10 • <30 SEC',
      visual: (
        <div className="space-y-3">
          {[
            { 
              original: 'What do you think about NVDA earnings?',
              reply: 'Great question! We\'ll cover NVDA earnings in tomorrow\'s episode. In the meantime, check out our analysis dashboard for real-time insights.',
              type: 'question-answer'
            },
            {
              original: 'Can you cover SPY tomorrow?',
              reply: 'Absolutely! SPY is on our radar for tomorrow\'s market open. Follow us to catch the live analysis at 9:30 AM ET.',
              type: 'request-fulfillment'
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="space-y-2"
            >
              <div className="bg-white/5 border border-white/10 rounded-lg p-2">
                <div className="text-white/40 text-[10px] mb-1">Original</div>
                <p className="text-white/60 text-xs italic">"{item.original}"</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Reply size={12} className="text-cyan-400" />
                  <div className="text-cyan-400 text-[10px]">AI Reply • 12s</div>
                </div>
                <p className="text-white/80 text-xs">{item.reply}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )
    },

    // STAGE 11: Browse Locked
    {
      id: 'browse-locked',
      label: 'Browse Locked',
      description: 'Users can preview tournament dashboard, leaderboards, and content but interaction requires signup',
      icon: Lock,
      metadata: 'STAGE 11 • VELVET ROPE',
      visual: (
        <div className="relative">
          <div className="bg-black/60 backdrop-blur-sm border border-white/10 rounded-xl p-4 opacity-60 blur-[1px]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Trophy size={20} className="text-purple-400/60" />
                <span className="text-white/60 text-sm">Daily Tournament</span>
              </div>
              <div className="px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs">
                LIVE
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2 mb-3">
              {['Comments', 'Join', 'Follow'].map((label) => (
                <div key={label} className="bg-white/5 border border-white/10 rounded p-2 text-center text-white/40 text-xs">
                  {label}
                </div>
              ))}
            </div>
          </div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm rounded-xl"
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center">
                <Lock size={24} className="text-white" />
              </div>
              <div className="text-white text-sm mb-1">Sign Up to Unlock</div>
              <div className="text-white/60 text-xs">Join to compete and engage</div>
            </div>
          </motion.div>
        </div>
      )
    },

    // STAGE 12: Signup Unlocks
    {
      id: 'signup-unlocks',
      label: 'Signup Unlocks',
      description: '5 capabilities unlock instantly: comments, follows, points, username, avatar. Zero friction onboarding.',
      icon: UserPlus,
      metadata: 'STAGE 12 • INSTANT',
      visual: (
        <div className="grid grid-cols-5 gap-2">
          {[
            { icon: MessageCircle, label: 'Comment' },
            { icon: UserPlus, label: 'Follow' },
            { icon: Zap, label: 'Points' },
            { icon: User, label: 'Username' },
            { icon: ImageIcon, label: 'Avatar' }
          ].map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 rounded-lg p-3 text-center relative"
              >
                <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40 flex items-center justify-center">
                  <Icon size={14} className="text-cyan-400" />
                </div>
                <div className="text-white/80 text-[10px]">{item.label}</div>
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 0.2 }}
                  className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center"
                >
                  <CheckCircle2 size={10} className="text-white" />
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      )
    },

    // STAGE 13: Verified Unlocks
    {
      id: 'verified-unlocks',
      label: 'Verified Unlocks',
      description: 'Verified badge, 10x higher limits, 2.5x point multipliers. Premium tier unlocked through identity verification.',
      icon: BadgeCheck,
      metadata: 'STAGE 13 • PREMIUM',
      visual: (
        <div className="space-y-3">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
            className="flex items-center justify-center"
          >
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center border-4 border-white/20 shadow-2xl shadow-cyan-500/50">
              <BadgeCheck size={36} className="text-white" strokeWidth={2.5} />
            </div>
          </motion.div>
          
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Verified Badge', value: '✓' },
              { label: 'Higher Limits', value: '10x' },
              { label: 'Multiplier', value: '2.5x' }
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-lg p-2 text-center"
              >
                <div className="text-cyan-400 text-lg mb-1">{item.value}</div>
                <div className="text-white/60 text-[10px]">{item.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },

    // STAGE 14: One-Click Join
    {
      id: 'join-tournament',
      label: 'One-Click Join',
      description: 'Zero friction tournament entry. Single click from content viewer to active competitive player.',
      icon: Trophy,
      metadata: 'STAGE 14 • INSTANT',
      visual: (
        <div className="text-center space-y-4">
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-sm"
          >
            <Trophy size={16} />
            <span>Daily Tournament Starting</span>
          </motion.div>

          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl shadow-2xl shadow-cyan-500/50 relative overflow-hidden"
          >
            <div className="relative flex items-center gap-2">
              <Zap size={20} className="text-white" />
              <span className="text-lg">Join Tournament</span>
            </div>
          </motion.button>

          <div className="grid grid-cols-3 gap-2 pt-2">
            {[
              { icon: Zap, label: 'Instant' },
              { icon: Trophy, label: 'Compete' },
              { icon: TrendingUp, label: 'Win' }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className="text-center"
                >
                  <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30 flex items-center justify-center">
                    <Icon size={14} className="text-cyan-400" />
                  </div>
                  <div className="text-white/60 text-[10px]">{item.label}</div>
                </motion.div>
              );
            })}
          </div>
        </div>
      )
    },

    // STAGE 15: Live Tournament + Celebrity Loop
    {
      id: 'live-tournaments',
      label: 'Live Tournaments',
      description: 'Daily tournaments with AI avatar commentary, auto-director switching between top players, real-time highlights',
      icon: Radio,
      metadata: 'STAGE 15 • DAILY',
      visual: (
        <div className="space-y-3">
          {/* Live indicator */}
          <div className="flex items-center justify-between bg-gradient-to-br from-red-900/20 to-red-800/20 border border-red-500/30 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3 h-3 rounded-full bg-red-500"
              />
              <span className="text-red-400 text-sm">LIVE TOURNAMENT</span>
            </div>
            <div className="text-white/60 text-xs">847 players</div>
          </div>

          {/* Avatar commentators */}
          <div className="bg-black/40 border border-white/10 rounded-lg p-3">
            <div className="text-white/60 text-xs mb-2">AI Commentators</div>
            <div className="flex items-center gap-2">
              {['Bull', 'Bear', 'Tech', 'Macro'].map((role, i) => (
                <motion.div
                  key={role}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="flex-1 bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 rounded-lg p-2 text-center"
                >
                  <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40" />
                  <div className="text-white/60 text-[10px]">{role}</div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Leaderboard preview */}
          <div className="bg-black/40 border border-white/10 rounded-lg p-3">
            <div className="text-white/60 text-xs mb-2">Live Leaderboard</div>
            {[
              { rank: 1, username: 'ProTrader_X', score: '2,845', badge: '🏆' },
              { rank: 2, username: 'MarketMaven', score: '2,721', badge: '🥈' },
              { rank: 3, username: 'BullRunner', score: '2,698', badge: '🥉' }
            ].map((player, i) => (
              <motion.div
                key={player.rank}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{player.badge}</span>
                  <span className="text-white/80 text-xs">{player.username}</span>
                </div>
                <span className="text-cyan-400 text-xs">{player.score}</span>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },

    // STAGE 16: Celebrity/Rewards Loop
    {
      id: 'rewards-loop',
      label: 'Self Sustaining Growth Loop',
      description: 'Users recruit the next users via rewards and player cards',
      icon: Repeat,
      metadata: 'STAGE 16 • AUTONOMOUS',
      visual: (() => {
        const onNavigate = (page: string) => {
          window.dispatchEvent(new CustomEvent('navigate', { detail: { page } }));
        };
        
        return (
          <div className="space-y-6 max-w-[600px] mx-auto">
            {/* Compact Loop Graphic */}
            <div className="relative h-48 flex items-center justify-center">
              {/* Circular path */}
              <svg 
                viewBox="0 0 200 200" 
                className="w-full h-full max-w-[300px]"
              >
                <defs>
                  <linearGradient id="loopGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#10b981" stopOpacity="0.6" />
                    <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
                
                {/* Circle path */}
                <circle
                  cx="100"
                  cy="100"
                  r="70"
                  fill="none"
                  stroke="url(#loopGradient)"
                  strokeWidth="3"
                  strokeDasharray="8 4"
                />
                
                {/* Animated flow particles */}
                <motion.circle
                  cx="100"
                  cy="30"
                  r="3"
                  fill="#06b6d4"
                  animate={{
                    offsetDistance: ['0%', '100%']
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                  style={{
                    offsetPath: 'path("M 100 30 A 70 70 0 1 1 99.9 30")',
                    offsetRotate: '0deg'
                  }}
                />
                <motion.circle
                  cx="100"
                  cy="30"
                  r="3"
                  fill="#10b981"
                  animate={{
                    offsetDistance: ['0%', '100%']
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: 1.3
                  }}
                  style={{
                    offsetPath: 'path("M 100 30 A 70 70 0 1 1 99.9 30")',
                    offsetRotate: '0deg'
                  }}
                />
                <motion.circle
                  cx="100"
                  cy="30"
                  r="3"
                  fill="#8b5cf6"
                  animate={{
                    offsetDistance: ['0%', '100%']
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear',
                    delay: 2.6
                  }}
                  style={{
                    offsetPath: 'path("M 100 30 A 70 70 0 1 1 99.9 30")',
                    offsetRotate: '0deg'
                  }}
                />
              </svg>
              
              {/* Center icon */}
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", delay: 0.2 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-2xl shadow-cyan-500/50">
                  <Repeat size={32} className="text-white" strokeWidth={2.5} />
                </div>
              </motion.div>
              
              {/* Loop labels at cardinal points */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2"
              >
                <div className="px-2 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded text-cyan-400 text-[10px] whitespace-nowrap">
                  Watch
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-2"
              >
                <div className="px-2 py-1 bg-green-500/20 border border-green-500/30 rounded text-green-400 text-[10px] whitespace-nowrap">
                  Join
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2"
              >
                <div className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-purple-400 text-[10px] whitespace-nowrap">
                  Share
                </div>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.7 }}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-2"
              >
                <div className="px-2 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded text-yellow-400 text-[10px] whitespace-nowrap">
                  Recruit
                </div>
              </motion.div>
            </div>

            {/* Single outcome line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="text-center"
            >
              <p className="text-white/80 text-sm leading-relaxed">
                Users recruit the next users via rewards and player cards
              </p>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="flex justify-center"
            >
              <button
                onClick={() => onNavigate('vault-operations')}
                className="px-8 py-4 bg-white text-black rounded-lg hover:bg-white/90 transition-colors inline-flex items-center gap-2 shadow-xl"
              >
                <span>See Operations Breakdown</span>
                <CheckCircle2 size={18} />
              </button>
            </motion.div>
          </div>
        );
      })()
    }
  ];
}
export default VaultJourneyPage;
