import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Eye,
  MessageCircle,
  Trophy,
  Share2,
  UserPlus,
  TrendingUp,
  Repeat,
  Gift,
  BadgeCheck,
  Ticket,
  User,
  Palette,
  Sparkles,
  X,
  Check,
  Copy,
  ExternalLink
} from 'lucide-react';

interface FeatureTile {
  id: string;
  title: string;
  icon: any;
  color: string;
  description: string;
  details: string;
}

const featureTiles: FeatureTile[] = [
  {
    id: 'player-card-referrals',
    title: 'Player Card Referrals',
    icon: User,
    color: 'from-purple-500/20 to-purple-600/20',
    description: 'Shareable profile links with attribution',
    details: 'Every user gets a unique referral link embedded in their player card. When shared, all signups and activity are tracked back to the referrer for point rewards.'
  },
  {
    id: 'share-prompts',
    title: 'Share Prompt Notifications',
    icon: Share2,
    color: 'from-blue-500/20 to-blue-600/20',
    description: 'AI-generated social posts with bonus points',
    details: 'Bell notifications suggest shareable moments with pre-written copy. Users earn +5 points per share, up to 3x daily. Drives organic reach through user advocacy.'
  },
  {
    id: 'verified-multipliers',
    title: 'Verified Multipliers',
    icon: BadgeCheck,
    color: 'from-cyan-500/20 to-cyan-600/20',
    description: 'Tier-based point acceleration',
    details: 'Verified users earn 1.5x points on all actions. Higher tiers unlock 2x and 2.5x multipliers. Creates incentive for identity verification and long-term engagement.'
  },
  {
    id: 'entry-redemption',
    title: 'Tournament Entry Redemption',
    icon: Ticket,
    color: 'from-green-500/20 to-green-600/20',
    description: 'Points convert to free tournament access',
    details: 'Users redeem 500 points for tournament entry (normally $5). Lowers barrier to participation while incentivizing point accumulation through engagement.'
  },
  {
    id: 'avatar-upgrades',
    title: 'Avatar Upgrades',
    icon: Palette,
    color: 'from-yellow-500/20 to-yellow-600/20',
    description: 'Cosmetic customization rewards',
    details: 'Unlock premium avatars, badges, and profile themes with points. Visual status symbols that showcase achievement and encourage continued engagement.'
  },
  {
    id: 'future-cosmetics',
    title: 'Future Cosmetics',
    icon: Sparkles,
    color: 'from-pink-500/20 to-pink-600/20',
    description: 'Roadmap for expanded rewards catalog',
    details: 'Planning exclusive skins, emotes, victory animations, and limited-edition items. Creates aspirational goals and ongoing engagement hooks beyond tournaments.'
  }
];

const flywheelNodes = [
  { id: 'watch', label: 'Watch', icon: Eye, points: 0, color: '#8b5cf6' },
  { id: 'engage', label: 'Engage', icon: MessageCircle, points: 10, color: '#3b82f6' },
  { id: 'earn', label: 'Earn', icon: Trophy, points: 50, color: '#06b6d4' },
  { id: 'share', label: 'Share', icon: Share2, points: 100, color: '#10b981' },
  { id: 'invite', label: 'Invite', icon: UserPlus, points: 200, color: '#f59e0b' },
  { id: 'grow', label: 'Grow', icon: TrendingUp, points: 500, color: '#ef4444' }
];

const mockActions = [
  { id: 1, action: 'Watch episode', points: 5, type: 'consume' },
  { id: 2, action: 'Comment on content', points: 10, type: 'engage' },
  { id: 3, action: 'Share to social', points: 15, type: 'share' },
  { id: 4, action: 'Invite friend (they signup)', points: 100, type: 'invite' },
  { id: 5, action: 'Referred user joins tournament', points: 50, type: 'invite' }
];

export function VaultRewardsGrowthPage() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [currentPoints, setCurrentPoints] = useState(340);
  const [showReferralDemo, setShowReferralDemo] = useState(false);
  const [referralStep, setReferralStep] = useState<'share' | 'signup' | 'success'>('share');
  const [copied, setCopied] = useState(false);

  const selectedTile = featureTiles.find(tile => tile.id === selectedFeature);
  const targetPoints = 500; // Points needed for free entry
  const progressPercent = Math.min((currentPoints / targetPoints) * 100, 100);
  const pointsRemaining = Math.max(targetPoints - currentPoints, 0);

  const handleCopyLink = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mockReferralLink = 'dayrade.gg/r/DramaKing';

  // Determine suggested actions based on progress
  const suggestedActions = currentPoints < 200 
    ? mockActions.filter(a => a.type !== 'invite')
    : mockActions.filter(a => a.type === 'invite' || a.type === 'share');

  return (
    <div id="growth-loops" className="min-h-screen pt-32 pb-20">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs tracking-wider mb-6">
          <Repeat size={14} />
          <span>VIRAL GROWTH ENGINE</span>
        </div>
        <h1 className="text-white mb-4">Rewards & Growth Loops</h1>
        <p className="text-white/60 text-lg">
          Self-sustaining flywheel that turns users into advocates and advocates into growth.
        </p>
      </motion.div>

      {/* Flywheel Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gradient-to-br from-green-500/10 to-cyan-600/10 border border-green-500/20 rounded-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-green-400 text-xs tracking-wider mb-2">ENGAGEMENT FLYWHEEL</div>
          <h2 className="text-white mb-2">6-Stage Growth Loop</h2>
          <p className="text-white/60 text-sm">Each action feeds the next, creating exponential growth</p>
        </div>

        {/* Flywheel Circular Layout - Outer card: relative overflow-hidden */}
        <div className="relative overflow-hidden rounded-2xl max-w-2xl mx-auto">
          {/* Inner stage: absolute inset-0 flex items-center justify-center */}
          <div className="absolute inset-0 flex items-center justify-center">
            {/* Center circle */}
            <div className="absolute w-32 h-32 bg-gradient-to-br from-green-500/20 to-cyan-500/20 border border-green-500/30 rounded-full flex flex-col items-center justify-center z-10">
              <Repeat size={32} className="text-green-400 mb-2" />
              <span className="text-white text-xs text-center">Growth<br/>Flywheel</span>
            </div>

            {/* Circular path */}
            <svg 
              viewBox="0 0 400 400"
              preserveAspectRatio="xMidYMid meet"
              className="w-full h-full max-w-[720px] max-h-[520px]"
              style={{ objectFit: 'contain' }}
            >
              <defs>
                <linearGradient id="flywheelGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.3" />
                  <stop offset="50%" stopColor="#06b6d4" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.3" />
                </linearGradient>
              </defs>
              <circle
                cx="200"
                cy="200"
                r="140"
                fill="none"
                stroke="url(#flywheelGradient)"
                strokeWidth="2"
                strokeDasharray="8 4"
              />
              {/* Animated flow indicator */}
              <motion.circle
                cx="200"
                cy="60"
                r="4"
                fill="#06b6d4"
                animate={{
                  offsetDistance: ['0%', '100%']
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: 'linear'
                }}
                style={{
                  offsetPath: 'path("M 200 60 A 140 140 0 1 1 199.9 60")',
                  offsetRotate: '0deg'
                }}
              />
            </svg>

            {/* Flywheel Nodes */}
            {flywheelNodes.map((node, index) => {
              const Icon = node.icon;
              const angle = (index * 60 - 90) * (Math.PI / 180); // Start at top
              const x = 200 + 140 * Math.cos(angle);
              const y = 200 + 140 * Math.sin(angle);

              return (
                <motion.div
                  key={node.id}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="absolute"
                  style={{
                    left: `${(x / 400) * 100}%`,
                    top: `${(y / 400) * 100}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className="flex flex-col items-center">
                    {/* Node */}
                    <div 
                      className="w-20 h-20 rounded-full border-2 flex flex-col items-center justify-center backdrop-blur-sm cursor-pointer hover:scale-110 transition-transform"
                      style={{
                        backgroundColor: `${node.color}20`,
                        borderColor: node.color
                      }}
                    >
                      <Icon size={24} className="mb-1" style={{ color: node.color }} strokeWidth={1.5} />
                      <span className="text-white text-xs">{node.label}</span>
                    </div>
                    {/* Points badge */}
                    {node.points > 0 && (
                      <div className="mt-2 px-2 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-xs">
                        +{node.points}
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Aspect ratio container - sets the height */}
          <div className="w-full" style={{ paddingTop: '100%' }} />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/10">
          <div className="text-center">
            <div className="text-green-400 text-2xl mb-1">6x</div>
            <div className="text-white/60 text-xs">Viral coefficient potential</div>
          </div>
          <div className="text-center">
            <div className="text-green-400 text-2xl mb-1">$0</div>
            <div className="text-white/60 text-xs">Customer acquisition cost</div>
          </div>
          <div className="text-center">
            <div className="text-green-400 text-2xl mb-1">100%</div>
            <div className="text-white/60 text-xs">Organic growth driven</div>
          </div>
        </div>
      </motion.div>

      {/* Progress to Free Entry */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-6"
      >
        <div>
          <div className="text-green-400 text-xs tracking-wider mb-2">REWARD PROGRESS</div>
          <h2 className="text-white mb-2">Path to Free Tournament Entry</h2>
          <p className="text-white/60 text-sm">Earn points through engagement, redeem for tournament access</p>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-blue-600/10 border border-green-500/20 rounded-2xl p-8">
          {/* Current Progress */}
          <div className="mb-8">
            <div className="flex items-end justify-between mb-3">
              <div>
                <div className="text-white/40 text-xs mb-1">YOUR POINTS</div>
                <div className="text-white text-3xl">{currentPoints.toLocaleString()}</div>
              </div>
              <div className="text-right">
                <div className="text-white/40 text-xs mb-1">NEEDED FOR FREE ENTRY</div>
                <div className="text-cyan-400 text-3xl">{targetPoints.toLocaleString()}</div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="relative h-8 bg-black/40 border border-white/10 rounded-full overflow-hidden">
              <motion.div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-green-500 to-cyan-500"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              <div className="absolute inset-0 flex items-center justify-center text-white text-sm z-10">
                {pointsRemaining > 0 ? (
                  <span>{pointsRemaining} points to go</span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Check size={16} />
                    Ready to redeem!
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Suggested Actions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <div className="text-white">
                {currentPoints < 200 ? 'Suggested Actions' : 'Amplify Your Impact'}
              </div>
              {currentPoints >= 200 && (
                <div className="px-3 py-1 bg-yellow-500/20 border border-yellow-500/30 rounded-full text-yellow-400 text-xs">
                  Focus on growth actions
                </div>
              )}
            </div>
            <div className="space-y-3">
              {suggestedActions.map((action) => (
                <motion.div
                  key={action.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + action.id * 0.1 }}
                  className={`flex items-center justify-between p-4 rounded-lg border ${
                    action.type === 'invite' || action.type === 'share'
                      ? 'bg-green-500/10 border-green-500/30'
                      : 'bg-white/5 border-white/10'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {action.type === 'consume' && <Eye size={18} className="text-white/60" />}
                    {action.type === 'engage' && <MessageCircle size={18} className="text-white/60" />}
                    {action.type === 'share' && <Share2 size={18} className="text-green-400" />}
                    {action.type === 'invite' && <UserPlus size={18} className="text-green-400" />}
                    <span className="text-white text-sm">{action.action}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-sm ${
                      action.type === 'invite' || action.type === 'share'
                        ? 'text-green-400'
                        : 'text-white/60'
                    }`}>
                      +{action.points} pts
                    </span>
                    {(action.type === 'invite' || action.type === 'share') && (
                      <div className="px-2 py-0.5 bg-green-500/20 rounded text-green-400 text-xs">
                        High impact
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <button
              onClick={() => setShowReferralDemo(true)}
              className="w-full px-6 py-3 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors"
            >
              View Referral System Demo
            </button>
          </div>
        </div>
      </motion.div>

      {/* Feature Tiles */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="space-y-6"
      >
        <div>
          <div className="text-green-400 text-xs tracking-wider mb-2">REWARD MECHANISMS</div>
          <h2 className="text-white mb-2">Incentive Systems</h2>
          <p className="text-white/60 text-sm">Multiple paths to earn and redeem value</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {featureTiles.map((tile, index) => {
            const Icon = tile.icon;

            return (
              <motion.button
                key={tile.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                onClick={() => setSelectedFeature(tile.id)}
                className={`group relative bg-gradient-to-br ${tile.color} backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all text-left overflow-hidden`}
              >
                <div className="bg-cyan-500/20 border border-cyan-500/30 rounded-lg p-3 inline-flex mb-4">
                  <Icon size={24} className="text-cyan-400" strokeWidth={1.5} />
                </div>

                <h3 className="text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {tile.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {tile.description}
                </p>

                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Referral Demo Modal */}
      <AnimatePresence>
        {showReferralDemo && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowReferralDemo(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-2xl bg-black border border-white/10 rounded-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500/20 border border-green-500/30 rounded-lg">
                    <UserPlus size={20} className="text-green-400" />
                  </div>
                  <div>
                    <div className="text-white">Referral System Demo</div>
                    <div className="text-white/40 text-xs">Link attribution and point rewards</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowReferralDemo(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={20} className="text-white/60" />
                </button>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {/* Step 1: Share Link */}
                  {referralStep === 'share' && (
                    <motion.div
                      key="share"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="mb-6">
                        <h3 className="text-white mb-2">Your Player Card</h3>
                        <p className="text-white/60 text-sm">
                          Share your unique referral link to earn points from friend signups
                        </p>
                      </div>

                      {/* Player Card */}
                      <div className="bg-gradient-to-br from-purple-500/10 to-cyan-500/10 border border-purple-500/20 rounded-xl p-6 mb-6">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center text-2xl">
                            👑
                          </div>
                          <div>
                            <div className="text-white mb-1">DramaKing</div>
                            <div className="flex items-center gap-2 text-sm">
                              <Trophy size={14} className="text-yellow-400" />
                              <span className="text-yellow-400">Raider Division</span>
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-3 gap-3 mb-4 text-center">
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className="text-cyan-400 text-xl mb-1">2,847</div>
                            <div className="text-white/40 text-xs">Points</div>
                          </div>
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className="text-cyan-400 text-xl mb-1">12</div>
                            <div className="text-white/40 text-xs">Wins</div>
                          </div>
                          <div className="bg-black/30 rounded-lg p-3">
                            <div className="text-cyan-400 text-xl mb-1">8</div>
                            <div className="text-white/40 text-xs">Referrals</div>
                          </div>
                        </div>

                        <div className="border-t border-white/10 pt-4">
                          <div className="text-white/60 text-xs mb-2">YOUR REFERRAL LINK</div>
                          <div className="flex gap-2">
                            <div className="flex-1 px-4 py-2 bg-black/40 border border-white/10 rounded-lg text-cyan-400 text-sm truncate">
                              {mockReferralLink}
                            </div>
                            <button
                              onClick={handleCopyLink}
                              className="px-4 py-2 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors"
                            >
                              {copied ? <Check size={16} /> : <Copy size={16} />}
                            </button>
                          </div>
                        </div>
                      </div>

                      <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-4 mb-6">
                        <div className="flex items-start gap-3">
                          <Gift size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                          <div className="flex-1">
                            <div className="text-white text-sm mb-1">Referral Rewards</div>
                            <div className="text-white/60 text-xs space-y-1">
                              <div>• Friend signs up: <span className="text-green-400">+100 pts</span></div>
                              <div>• Friend joins tournament: <span className="text-green-400">+50 pts</span></div>
                              <div>• Friend gets verified: <span className="text-green-400">+200 pts</span></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <button
                        onClick={() => setReferralStep('signup')}
                        className="w-full px-6 py-3 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors"
                      >
                        Simulate Friend Signup
                      </button>
                    </motion.div>
                  )}

                  {/* Step 2: Friend Signup */}
                  {referralStep === 'signup' && (
                    <motion.div
                      key="signup"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                    >
                      <div className="mb-6 text-center">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-full flex items-center justify-center mx-auto mb-4">
                          <UserPlus size={32} className="text-green-400" />
                        </div>
                        <h3 className="text-white mb-2">Friend Clicks Your Link</h3>
                        <p className="text-white/60 text-sm">
                          Attribution is tracked and points are awarded automatically
                        </p>
                      </div>

                      {/* Attribution Flow */}
                      <div className="space-y-4 mb-6">
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-10 h-10 bg-cyan-500/20 border border-cyan-500/30 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-cyan-400 text-sm">1</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-white text-sm">Friend visits: {mockReferralLink}</div>
                            <div className="text-white/40 text-xs">Referral code captured</div>
                          </div>
                          <Check size={16} className="text-green-400" />
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-10 h-10 bg-cyan-500/20 border border-cyan-500/30 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-cyan-400 text-sm">2</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-white text-sm">Friend creates account</div>
                            <div className="text-white/40 text-xs">Linked to referrer: DramaKing</div>
                          </div>
                          <Check size={16} className="text-green-400" />
                        </motion.div>

                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.6 }}
                          className="flex items-center gap-3"
                        >
                          <div className="w-10 h-10 bg-cyan-500/20 border border-cyan-500/30 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-cyan-400 text-sm">3</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-white text-sm">Points awarded to DramaKing</div>
                            <div className="text-green-400 text-xs">+100 referral bonus</div>
                          </div>
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.8, type: 'spring' }}
                          >
                            <Trophy size={16} className="text-green-400" />
                          </motion.div>
                        </motion.div>
                      </div>

                      <button
                        onClick={() => setReferralStep('success')}
                        className="w-full px-6 py-3 bg-green-500/20 border border-green-500/30 text-green-400 rounded-lg hover:bg-green-500/30 transition-colors"
                      >
                        View Reward
                      </button>
                    </motion.div>
                  )}

                  {/* Step 3: Success */}
                  {referralStep === 'success' && (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="text-center py-8"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.2 }}
                        className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-4"
                      >
                        <Trophy size={40} className="text-black" strokeWidth={2} />
                      </motion.div>
                      <h3 className="text-white mb-2">Points Awarded!</h3>
                      <p className="text-white/60 text-sm mb-6">
                        Your referral has been tracked and rewarded
                      </p>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                          <div className="text-white/40 text-xs mb-2">Previous Balance</div>
                          <div className="text-white text-2xl">340 pts</div>
                        </div>
                        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
                          <div className="text-green-400 text-xs mb-2">New Balance</div>
                          <div className="text-green-400 text-2xl">440 pts</div>
                        </div>
                      </div>

                      <div className="bg-gradient-to-r from-green-500/20 to-cyan-500/20 border border-green-500/30 rounded-lg p-4 mb-6">
                        <div className="flex items-center justify-center gap-2 text-green-400">
                          <span className="text-2xl">+100</span>
                          <span className="text-sm">referral bonus</span>
                        </div>
                      </div>

                      <button
                        onClick={() => {
                          setShowReferralDemo(false);
                          setReferralStep('share');
                        }}
                        className="w-full px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors"
                      >
                        Close Demo
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Side Panel for Feature Details */}
      <AnimatePresence>
        {selectedTile && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFeature(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-black border-l border-white/10 z-50 overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`bg-gradient-to-br ${selectedTile.color} border border-cyan-500/30 rounded-lg p-4`}>
                      {(() => {
                        const Icon = selectedTile.icon;
                        return <Icon size={32} className="text-cyan-400" strokeWidth={1.5} />;
                      })()}
                    </div>
                    <div>
                      <h2 className="text-white mb-2">{selectedTile.title}</h2>
                      <p className="text-cyan-400">{selectedTile.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X size={24} className="text-white/60" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="text-white/60 text-xs tracking-wider mb-3">HOW IT WORKS</div>
                    <p className="text-white/80 leading-relaxed">
                      {selectedTile.details}
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <div className="text-white/60 text-xs tracking-wider mb-3">IMPACT METRICS</div>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-white/60">User Engagement:</span>
                        <span className="text-cyan-400">+45%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Referral Rate:</span>
                        <span className="text-cyan-400">18%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Retention Lift:</span>
                        <span className="text-cyan-400">+32%</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-white/60">Viral Coefficient:</span>
                        <span className="text-cyan-400">1.8x</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="w-full px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
export default VaultRewardsGrowthPage;
