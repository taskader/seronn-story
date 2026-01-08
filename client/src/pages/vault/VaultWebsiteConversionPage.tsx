import { motion } from 'framer-motion';
import { Eye, Lock, UserPlus, BadgeCheck, Trophy, Bell, Share2, Award, TrendingUp, MessageSquare, Zap, User, ImageIcon, CheckCircle2, Sparkles } from 'lucide-react';
import { NarrativeTimeline, TimelineNode } from '@/components/narrative/NarrativeTimeline';
import { ConversionStates } from '@/components/narrative/ConversionStates';
import { ConversionLadder } from '@/components/narrative/ConversionLadder';
import { DashboardThumbnail, VerificationBadgeThumbnail } from '@/components/narrative';
import { useState } from 'react';

export function VaultWebsiteConversionPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
          <Sparkles size={14} />
          <span>CONVERSION FUNNEL</span>
        </div>
        <h1 className="text-white mb-4">Website Conversion</h1>
        <p className="text-white/60 text-lg max-w-3xl">
          The zero-friction journey from first visit to active player. Progressive unlocks, 
          instant gratification, and viral sharing mechanics drive conversion and retention.
        </p>
      </motion.div>

      {/* The Conversion Timeline */}
      <div className="mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="text-cyan-400 text-xs tracking-wider mb-4">CONVERSION JOURNEY</div>
          <h2 className="text-white mb-4">6 Progressive Stages</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            From anonymous viewer to verified player with built-in viral sharing. 
            Each unlock feels like progress, each share earns rewards.
          </p>
        </motion.div>

        <NarrativeTimeline 
          nodes={createConversionNodes()} 
          theme="cyan"
        />
      </div>

      {/* Conversion Metrics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20"
      >
        <div className="text-center mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-2">FUNNEL PERFORMANCE</div>
          <h2 className="text-white mb-2">Conversion metrics</h2>
          <p className="text-white/60 text-sm">Real conversion rates at each stage</p>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {[
            { stage: 'Land', rate: '100%', count: '1,000', color: 'purple' },
            { stage: 'Browse', rate: '85%', count: '850', color: 'blue' },
            { stage: 'Signup', rate: '32%', count: '320', color: 'cyan' },
            { stage: 'Verify', rate: '18%', count: '180', color: 'green' },
            { stage: 'Join', rate: '12%', count: '120', color: 'yellow' }
          ].map((stat, i) => (
            <motion.div
              key={stat.stage}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-gradient-to-br from-${stat.color}-500/10 to-${stat.color}-600/10 border border-${stat.color}-500/20 rounded-xl p-4 text-center relative overflow-hidden`}
            >
              <div className="text-white/60 text-xs mb-2">{stat.stage}</div>
              <div className={`text-${stat.color}-400 text-2xl mb-1`}>{stat.rate}</div>
              <div className="text-white/40 text-xs">{stat.count} visitors</div>
              
              {/* Flow arrow */}
              {i < 4 && (
                <div className="absolute -right-2 top-1/2 -translate-y-1/2 text-white/20">
                  →
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <div className="inline-block px-6 py-3 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30 rounded-xl">
            <div className="text-white/60 text-xs mb-1">Overall Conversion</div>
            <div className="text-cyan-400 text-3xl">12%</div>
            <div className="text-white/40 text-xs">Visitor to Active Player</div>
          </div>
        </div>
      </motion.div>

      {/* Viral Multiplier */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-purple-400 text-xs tracking-wider mb-2">VIRAL MECHANICS</div>
          <h2 className="text-white mb-2">Share-to-earn amplification</h2>
          <p className="text-white/60 text-sm">Every share brings new potential players</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-purple-900/20 to-purple-800/20 border border-purple-500/30 rounded-xl p-6 text-center">
            <Bell size={32} className="text-purple-400 mx-auto mb-3" />
            <div className="text-white mb-2">Notification Prompts</div>
            <div className="text-white/60 text-sm mb-4">
              AI detects shareable moments and prompts users in real-time
            </div>
            <div className="text-purple-400 text-xl">~15/day</div>
            <div className="text-white/40 text-xs">per active user</div>
          </div>

          <div className="bg-gradient-to-br from-cyan-900/20 to-cyan-800/20 border border-cyan-500/30 rounded-xl p-6 text-center">
            <Share2 size={32} className="text-cyan-400 mx-auto mb-3" />
            <div className="text-white mb-2">Approved Shares</div>
            <div className="text-white/60 text-sm mb-4">
              Users approve and post 1-click shares to connected socials
            </div>
            <div className="text-cyan-400 text-xl">3 max/day</div>
            <div className="text-white/40 text-xs">for points</div>
          </div>

          <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-500/30 rounded-xl p-6 text-center">
            <Award size={32} className="text-green-400 mx-auto mb-3" />
            <div className="text-white mb-2">Points Earned</div>
            <div className="text-white/60 text-sm mb-4">
              Every approved share awards points, creating viral incentive
            </div>
            <div className="text-green-400 text-xl">+5 pts</div>
            <div className="text-white/40 text-xs">per share</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function createConversionNodes(): TimelineNode[] {
  return [
    // STAGE 1: Viewer Lands on Dashboard
    {
      id: 'viewer-lands',
      label: 'Viewer Lands on Dashboard',
      description: 'User arrives from social media click, sees full tournament dashboard with live leaderboards and ongoing matches',
      icon: Eye,
      metadata: 'STAGE 1 • FIRST IMPRESSION',
      visual: (
        <div className="space-y-3">
          {/* Dashboard preview */}
          <DashboardThumbnail />
        </div>
      )
    },

    // STAGE 8: 4-Step Conversion Ladder (NEW - REPLACES CLUTTERED STAGES)
    {
      id: 'conversion-ladder',
      label: 'Conversion Ladder',
      description: 'Clean 4-step progression from locked browsing to verified tournament player. Each unlock feels like progress.',
      icon: TrendingUp,
      metadata: 'STAGE 8 • FULL LADDER',
      visual: <ConversionLadder theme="cyan" />
    },

    // STAGE 2: Browse Locked
    {
      id: 'browse-locked',
      label: 'Browse Locked',
      description: 'Content is visible but interaction is locked. Users can preview everything but must sign up to engage.',
      icon: Lock,
      metadata: 'STAGE 2 • VELVET ROPE',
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
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-12 h-12 mx-auto mb-3 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center"
              >
                <Lock size={24} className="text-white" />
              </motion.div>
              <div className="text-white text-sm mb-1">Sign Up to Unlock</div>
              <div className="text-white/60 text-xs mb-3">Join to compete and engage</div>
              <button className="px-6 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg text-xs shadow-lg shadow-cyan-500/20">
                Create Account
              </button>
            </div>
          </motion.div>
        </div>
      )
    },

    // STAGE 3: Signup Unlocks
    {
      id: 'signup-unlocks',
      label: 'Signup Unlocks',
      description: '5 capabilities unlock instantly: comments, follows, points, username, avatar. Zero friction onboarding.',
      icon: UserPlus,
      metadata: 'STAGE 3 • INSTANT GRATIFICATION',
      visual: (
        <div className="space-y-3">
          <div className="grid grid-cols-5 gap-2">
            {[
              { icon: MessageSquare, label: 'Comment', delay: 0 },
              { icon: UserPlus, label: 'Follow', delay: 0.1 },
              { icon: Zap, label: 'Points', delay: 0.2 },
              { icon: User, label: 'Username', delay: 0.3 },
              { icon: ImageIcon, label: 'Avatar', delay: 0.4 }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ scale: 0, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: item.delay, type: "spring" }}
                  className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 rounded-lg p-3 text-center relative"
                >
                  {/* Pop effect */}
                  <motion.div
                    initial={{ scale: 0, opacity: 0.5 }}
                    whileInView={{ scale: 2, opacity: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: item.delay }}
                    className="absolute inset-0 bg-cyan-500/40 rounded-lg"
                  />

                  <div className="w-8 h-8 mx-auto mb-1 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40 flex items-center justify-center">
                    <Icon size={14} className="text-cyan-400" />
                  </div>
                  <div className="text-white/80 text-[10px]">{item.label}</div>
                  
                  {/* Checkmark */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: item.delay + 0.2 }}
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center"
                  >
                    <CheckCircle2 size={10} className="text-white" />
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30 rounded-lg p-3 text-center"
          >
            <CheckCircle2 size={20} className="text-cyan-400 mx-auto mb-2" />
            <div className="text-cyan-400 text-sm mb-1">All features unlocked!</div>
            <div className="text-white/60 text-xs">You can now fully engage with the platform</div>
          </motion.div>
        </div>
      )
    },

    // STAGE 4: Verified Unlocks
    {
      id: 'verified-unlocks',
      label: 'Verified Unlocks',
      description: 'Verified badge, 10x higher limits, 2.5x point multipliers. Premium tier through identity verification.',
      icon: BadgeCheck,
      metadata: 'STAGE 4 • PREMIUM',
      visual: (
        <div className="space-y-3">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring" }}
            className="flex items-center justify-center"
          >
            {/* Impact rings */}
            <motion.div
              initial={{ scale: 0, opacity: 0.8 }}
              whileInView={{ scale: 3, opacity: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="absolute w-24 h-24 rounded-full border-4 border-cyan-400"
            />

            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500 to-cyan-600 flex items-center justify-center border-4 border-white/20 shadow-2xl shadow-cyan-500/50">
              <BadgeCheck size={36} className="text-white" strokeWidth={2.5} />
            </div>
          </motion.div>
          
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Verified Badge', value: '✓', delay: 0 },
              { label: 'Higher Limits', value: '10x', delay: 0.1 },
              { label: 'Multiplier', value: '2.5x', delay: 0.2 }
            ].map((item) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: item.delay }}
                className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-lg p-3 text-center relative overflow-hidden"
              >
                {/* Shine effect */}
                <motion.div
                  initial={{ x: '-100%' }}
                  whileInView={{ x: '200%' }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: item.delay + 0.3 }}
                  className="absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-cyan-400/20 to-transparent blur-sm"
                />

                <div className="text-cyan-400 text-lg mb-1">{item.value}</div>
                <div className="text-white/60 text-[10px]">{item.label}</div>

                {/* Progress bar */}
                <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: item.delay + 0.2 }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },

    // STAGE 5: One-Click Join
    {
      id: 'one-click-join',
      label: 'One-Click Join',
      description: 'Zero friction tournament entry. Single click from verified user to active competitive player.',
      icon: Trophy,
      metadata: 'STAGE 5 • CONVERSION',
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

          <div className="text-white/60 text-xs">847 players competing • $10,000 prize pool</div>

          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-xl shadow-2xl shadow-cyan-500/50 relative overflow-hidden"
          >
            {/* Animated shimmer */}
            <motion.div
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              style={{ width: '50%' }}
            />

            <div className="relative flex items-center gap-2">
              <Zap size={20} className="text-white" />
              <span className="text-lg">Join Tournament</span>
            </div>

            {/* Glow pulse */}
            <motion.div
              animate={{ 
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-cyan-500 blur-2xl -z-10"
            />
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

    // STAGE 6: Notification Bell Share Prompt (THE BIG MICRO DEMO)
    {
      id: 'bell-share-prompt',
      label: 'Share-to-Earn Notification',
      description: 'AI detects shareable moments and prompts users with 1-click share. Each approved share posts to social and awards +5 points, up to 3 times per day.',
      icon: Bell,
      metadata: 'STAGE 6 • VIRAL LOOP',
      visual: <BellShareMicroDemo />
    }
  ];
}

// Dedicated micro demo component for the bell share feature
function BellShareMicroDemo() {
  const [step, setStep] = useState<'prompt' | 'preview' | 'posting' | 'success'>('prompt');
  const [sharesUsed, setSharesUsed] = useState(0);

  const handleApprove = () => {
    setStep('posting');
    setTimeout(() => {
      setStep('success');
      setSharesUsed(prev => prev + 1);
      setTimeout(() => {
        setStep('prompt');
      }, 2000);
    }, 1500);
  };

  return (
    <div className="space-y-4">
      {/* Step indicator */}
      <div className="flex items-center justify-between mb-2">
        <div className="text-white/60 text-xs">Share-to-Earn Demo</div>
        <div className="flex items-center gap-1">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full ${
                i <= sharesUsed + 1 ? 'bg-cyan-400' : 'bg-white/20'
              }`}
            />
          ))}
          <span className="text-white/40 text-[10px] ml-1">{sharesUsed}/3 today</span>
        </div>
      </div>

      {/* STEP 1: Notification Prompt */}
      {step === 'prompt' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border-2 border-purple-500/50 rounded-xl p-4 relative overflow-hidden"
        >
          {/* Bell animation */}
          <motion.div
            animate={{ rotate: [0, -15, 15, -15, 15, 0] }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="absolute top-3 right-3"
          >
            <div className="relative">
              <Bell size={24} className="text-purple-400" />
              <motion.div
                animate={{ scale: [1, 1.3, 1], opacity: [1, 0, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-purple-400"
              />
            </div>
          </motion.div>

          <div className="pr-10">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-purple-400" />
              <span className="text-purple-400 text-xs tracking-wider">SHAREABLE MOMENT</span>
            </div>
            
            <div className="text-white mb-2">Share this prediction!</div>
            <div className="text-white/60 text-sm mb-4">
              You just nailed a +12% call on TSLA. Share your win with your followers!
            </div>

            <button
              onClick={handleApprove}
              className="w-full px-4 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all flex items-center justify-center gap-2"
            >
              <Share2 size={16} />
              <span>Review & Share</span>
            </button>
          </div>
        </motion.div>
      )}

      {/* STEP 2: Post Preview */}
      {step === 'preview' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-3"
        >
          <div className="bg-black/40 border border-white/10 rounded-xl p-4">
            <div className="text-white/60 text-xs mb-3">Preview Post</div>
            
            {/* Generated post */}
            <div className="bg-white/5 border border-white/10 rounded-lg p-3 mb-3">
              <div className="text-white/80 text-sm mb-2">
                🎯 Just called TSLA at $242 → $271 (+12%) on @Dayrade!
                <br />
                <br />
                My prediction accuracy is at 94% this week. Join the daily tournament and compete! 🏆
              </div>
              <div className="text-cyan-400 text-xs">#trading #TSLA #predictions</div>
            </div>

            {/* Connected platforms */}
            <div className="flex items-center gap-2 mb-4">
              <div className="text-white/60 text-xs">Post to:</div>
              {['X', 'Instagram'].map((platform) => (
                <div
                  key={platform}
                  className="px-2 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded text-cyan-400 text-xs flex items-center gap-1"
                >
                  <CheckCircle2 size={10} />
                  {platform}
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => setStep('prompt')}
                className="px-4 py-2 bg-white/5 border border-white/10 text-white/60 rounded-lg text-sm hover:bg-white/10 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 text-white rounded-lg text-sm shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all"
              >
                Approve & Post
              </button>
            </div>
          </div>
        </motion.div>
      )}

      {/* STEP 3: Posting */}
      {step === 'posting' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-cyan-900/30 to-blue-900/30 border border-cyan-500/30 rounded-xl p-6 text-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
            className="w-12 h-12 mx-auto mb-3 border-4 border-cyan-400 border-t-transparent rounded-full"
          />
          <div className="text-cyan-400 mb-1">Posting to social media...</div>
          <div className="text-white/60 text-xs">Sharing your prediction</div>
        </motion.div>
      )}

      {/* STEP 4: Success */}
      {step === 'success' && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-gradient-to-br from-green-900/30 to-green-800/30 border-2 border-green-500/50 rounded-xl p-6 text-center relative overflow-hidden"
        >
          {/* Success burst */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ scale: 0, opacity: 0, x: 0, y: 0 }}
              animate={{ 
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
                x: Math.cos((i / 8) * Math.PI * 2) * 60,
                y: Math.sin((i / 8) * Math.PI * 2) * 60,
              }}
              transition={{ duration: 0.8 }}
              className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-green-400"
            />
          ))}

          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-16 h-16 mx-auto mb-3 rounded-full bg-green-500 flex items-center justify-center"
          >
            <CheckCircle2 size={32} className="text-white" />
          </motion.div>

          <div className="text-green-400 text-lg mb-1">Posted Successfully!</div>
          <div className="text-white/60 text-sm mb-4">Shared to X and Instagram</div>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/20 border border-green-500/30 rounded-full">
            <Award size={16} className="text-green-400" />
            <span className="text-green-400">+5 Points Awarded</span>
          </div>

          <div className="mt-3 text-white/40 text-xs">
            {3 - sharesUsed} shares remaining today
          </div>
        </motion.div>
      )}

      {/* Info footer */}
      <div className="bg-white/5 border border-white/10 rounded-lg p-3">
        <div className="text-white/60 text-xs mb-2">How Share-to-Earn Works:</div>
        <div className="space-y-1 text-white/40 text-xs">
          <div className="flex items-start gap-2">
            <span className="text-purple-400">1.</span>
            <span>AI detects shareable moments (wins, streaks, achievements)</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-cyan-400">2.</span>
            <span>Notification prompts 1-click share with auto-generated post</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-green-400">3.</span>
            <span>User approves → posts to connected socials → earns +5 points</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-orange-400">4.</span>
            <span>Limited to 3 rewarded shares per day (prevents spam)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
export default VaultWebsiteConversionPage;
