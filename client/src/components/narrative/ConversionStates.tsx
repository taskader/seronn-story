import { motion, AnimatePresence } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import {
  Lock,
  Unlock,
  MessageSquare,
  UserPlus,
  Zap,
  User,
  Image as ImageIcon,
  ShieldCheck,
  TrendingUp,
  Trophy,
  Crown,
  Check
} from 'lucide-react';

export type ConversionState = 'browse' | 'signup' | 'verified' | 'join';

interface ConversionStatesProps {
  state?: ConversionState;
  autoProgress?: boolean;
  progressInterval?: number;
  theme?: 'cyan' | 'purple' | 'green' | 'amber';
  showAllStates?: boolean;
}

interface UnlockPill {
  id: string;
  icon: typeof MessageSquare;
  label: string;
  description: string;
}

const signupUnlocks: UnlockPill[] = [
  { id: 'comment', icon: MessageSquare, label: 'Comment', description: 'Join the conversation' },
  { id: 'follow', icon: UserPlus, label: 'Follow', description: 'Track your favorites' },
  { id: 'points', icon: Zap, label: 'Earn Points', description: 'Build your score' },
  { id: 'username', icon: User, label: 'Username', description: 'Claim your identity' },
  { id: 'avatar', icon: ImageIcon, label: 'Avatar', description: 'Customize profile' },
];

const verifiedUnlocks = [
  { id: 'badge', icon: ShieldCheck, label: 'Verified Badge', value: '✓' },
  { id: 'limits', icon: TrendingUp, label: 'Higher Limits', value: '10x' },
  { id: 'multiplier', icon: Crown, label: 'Point Multiplier', value: '2.5x' },
];

export function ConversionStates({
  state = 'browse',
  autoProgress = false,
  progressInterval = 3000,
  theme = 'cyan',
  showAllStates = false
}: ConversionStatesProps) {
  const [currentState, setCurrentState] = useState<ConversionState>(state);
  const [completedStates, setCompletedStates] = useState<ConversionState[]>([]);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (!autoProgress || isPaused) return;

    if (!autoProgress) {
      setCurrentState(state);
      return;
    }

    const states: ConversionState[] = ['browse', 'signup', 'verified', 'join'];
    let currentIndex = states.indexOf(currentState);

    const interval = setInterval(() => {
      currentIndex = (currentIndex + 1) % states.length;
      setCurrentState(states[currentIndex]);
    }, progressInterval);

    return () => clearInterval(interval);
  }, [autoProgress, progressInterval, state, isPaused, currentState]);

  // Update completed states based on current state
  useEffect(() => {
    const states: ConversionState[] = ['browse', 'signup', 'verified', 'join'];
    const currentIndex = states.indexOf(currentState);
    if (currentIndex > 0) {
      setCompletedStates(states.slice(0, currentIndex));
    } else {
      setCompletedStates([]);
    }
  }, [currentState]);

  const handleStateClick = (s: ConversionState) => {
    setCurrentState(s);
    setIsPaused(true);
    // Resume auto-progress after 10s of inactivity
    setTimeout(() => setIsPaused(false), 10000);
  };

  if (showAllStates) {
    return (
      <div className="space-y-8">
        <StateCard state="browse" theme={theme} isActive={false} />
        <StateCard state="signup" theme={theme} isActive={false} />
        <StateCard state="verified" theme={theme} isActive={false} />
        <StateCard state="join" theme={theme} isActive={false} />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress indicator */}
      <div className="flex items-center justify-between mb-8 px-4">
        {(['browse', 'signup', 'verified', 'join'] as ConversionState[]).map((s, index) => (
          <div key={s} className="flex items-center flex-1 last:flex-none relative h-10">
            {/* Connecting Line */}
            {index < 3 && (
              <div className="absolute left-[50%] top-1/2 w-full h-px bg-white/10 -z-10">
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{
                    scaleX: completedStates.includes(['browse', 'signup', 'verified', 'join'][index + 1] as ConversionState) ? 1 : 0
                  }}
                  style={{ originX: 0 }}
                  transition={{ duration: 0.5 }}
                  className={`h-full bg-${theme}-500/50`}
                />
              </div>
            )}

            <button
              onClick={() => handleStateClick(s)}
              className="relative w-full flex flex-col items-center justify-center group focus:outline-none"
            >
              <div className="relative">
                {/* Active Indicator Ring */}
                {currentState === s && (
                  <motion.div
                    layoutId="activeStateRing"
                    className={`absolute -inset-2 rounded-full border border-${theme}-500/50 bg-${theme}-500/10`}
                    transition={{ duration: 0.3 }}
                  />
                )}

                <motion.div
                  animate={{
                    scale: currentState === s ? 1.1 : 1,
                    backgroundColor: currentState === s || completedStates.includes(s)
                      ? `var(--${theme}-500)`
                      : 'rgba(255,255,255,0.1)'
                  }}
                  className={`w-3 h-3 rounded-full transition-colors duration-300 ${currentState === s ? `shadow-[0_0_10px_rgba(var(--${theme}-500),0.5)]` : ''
                    }`}
                />
              </div>

              {/* Label */}
              <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                <motion.span
                  animate={{
                    color: currentState === s ? `var(--${theme}-400)` : 'rgba(255,255,255,0.4)',
                    y: currentState === s ? 0 : 0
                  }}
                  className="text-[10px] uppercase tracking-wider font-medium"
                >
                  {s}
                </motion.span>
                {currentState === s && (
                  <motion.div
                    layoutId="activeStateUnderline"
                    className={`h-0.5 w-full bg-${theme}-500/50 mt-0.5 rounded-full`}
                  />
                )}
              </div>
            </button>
          </div>
        ))}
      </div>

      {/* Active state */}
      <AnimatePresence mode="wait">
        <StateCard
          key={currentState}
          state={currentState}
          theme={theme}
          isActive={true}
        />
      </AnimatePresence>
    </div>
  );
}

interface StateCardProps {
  state: ConversionState;
  theme: string;
  isActive: boolean;
}

function StateCard({ state, theme, isActive }: StateCardProps) {
  switch (state) {
    case 'browse':
      return <BrowseLocked theme={theme} isActive={isActive} />;
    case 'signup':
      return <SignupUnlocks theme={theme} isActive={isActive} />;
    case 'verified':
      return <VerifiedUnlocks theme={theme} isActive={isActive} />;
    case 'join':
      return <OneClickJoin theme={theme} isActive={isActive} />;
  }
}

// ============================================================================
// STATE 1: Browse Locked
// ============================================================================

function BrowseLocked({ theme, isActive }: { theme: string; isActive: boolean }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="relative"
    >
      {/* Header */}
      <div className="mb-4">
        <div className={`text-${theme}-400 text-xs tracking-wider mb-1`}>STATE 1 • BROWSE</div>
        <h3 className="text-white mb-1">Content is Visible, Interaction is Locked</h3>
        <p className="text-white/60 text-sm">Users can see everything but can't engage yet</p>
      </div>

      {/* Locked UI Card */}
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        className="relative bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 overflow-hidden group"
      >
        {/* Spotlight Effect */}
        <div
          className="absolute pointer-events-none -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          style={{
            background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(255,255,255,0.06), transparent 40%)`
          }}
        />

        {/* Mock content - tournament card */}
        <div className="relative z-0 opacity-50 grayscale-[0.5] transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-80">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500/20 to-blue-500/20 border border-purple-500/30 flex items-center justify-center">
                <Trophy size={20} className="text-purple-400/60" />
              </div>
              <div>
                <div className="text-white/60 text-sm">Daily Tournament</div>
                <div className="text-white/40 text-xs">Prize Pool: $10,000</div>
              </div>
            </div>
            <div className={`px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs`}>
              LIVE
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 mb-4">
            {['Comments', 'Leaderboard', 'Join'].map((label) => (
              <div key={label} className="bg-white/5 border border-white/10 rounded-lg p-3 text-center">
                <div className="text-white/40 text-xs">{label}</div>
                <div className="text-white/20 text-lg">•••</div>
              </div>
            ))}
          </div>

          {/* Interaction buttons (blurred) */}
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white/5 border border-white/10 rounded-lg py-2 text-white/40 text-sm blur-[2px]">
              Comment
            </button>
            <button className="bg-white/5 border border-white/10 rounded-lg py-2 text-white/40 text-sm blur-[2px]">
              Join Tournament
            </button>
          </div>
        </div>

        {/* Lock overlay */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 flex items-center justify-center z-20"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                className={`relative bg-black/80 backdrop-blur-md border border-${theme}-500/30 rounded-2xl p-8 text-center max-w-xs shadow-2xl`}
              >
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className={`w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-${theme}-500 to-${theme}-600 flex items-center justify-center border-4 border-black`}
                >
                  <Lock size={28} className="text-white" />
                </motion.div>
                <div className="text-white mb-2 font-medium">Sign Up to Unlock</div>
                <div className="text-white/60 text-sm mb-6">Join to comment, follow, and compete in daily tournaments</div>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`w-full px-6 py-2.5 bg-gradient-to-r from-${theme}-500 to-${theme}-600 text-white rounded-lg shadow-lg shadow-${theme}-500/25 font-medium text-sm`}
                >
                  Create Free Account
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ============================================================================
// STATE 2: Signup Unlocks
// ============================================================================

function SignupUnlocks({ theme, isActive }: { theme: string; isActive: boolean }) {
  const [showUnlocks, setShowUnlocks] = useState(false);

  useEffect(() => {
    if (isActive) {
      setTimeout(() => setShowUnlocks(true), 300);
    } else {
      setShowUnlocks(false);
    }
  }, [isActive]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="mb-4">
        <div className={`text-${theme}-400 text-xs tracking-wider mb-1`}>STATE 2 • SIGNUP</div>
        <h3 className="text-white mb-1">5 Capabilities Unlock Instantly</h3>
        <p className="text-white/60 text-sm">Zero friction onboarding, immediate value</p>
      </div>

      {/* Unlocked UI */}
      <div className="bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
        {/* Unlock animation */}
        <motion.div
          initial={{ scale: 1 }}
          animate={showUnlocks ? { scale: 0, opacity: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center justify-center mb-6"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 0.6 }}
            className={`w-16 h-16 rounded-full bg-gradient-to-br from-${theme}-500 to-${theme}-600 flex items-center justify-center`}
          >
            <Unlock size={28} className="text-white" />
          </motion.div>
        </motion.div>

        {/* Unlock pills */}
        <AnimatePresence>
          {showUnlocks && (
            <div className="grid md:grid-cols-5 gap-3">
              {signupUnlocks.map((unlock, index) => {
                const Icon = unlock.icon;
                return (
                  <motion.div
                    key={unlock.id}
                    initial={{ scale: 0, y: 20, opacity: 0 }}
                    animate={{ scale: 1, y: 0, opacity: 1 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                      damping: 20,
                      delay: index * 0.1
                    }}
                    whileHover={{ scale: 1.05, y: -4 }}
                    className={`bg-gradient-to-br from-${theme}-500/10 to-${theme}-600/10 border border-${theme}-500/30 rounded-xl p-4 text-center relative overflow-hidden group cursor-pointer`}
                  >
                    {/* Pop effect background */}
                    <motion.div
                      initial={{ scale: 0, opacity: 0.5 }}
                      animate={{ scale: 2, opacity: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={`absolute inset-0 bg-${theme}-500/40 rounded-xl`}
                    />

                    {/* Icon */}
                    <div className={`w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-br from-${theme}-500/20 to-${theme}-600/20 border border-${theme}-500/40 flex items-center justify-center`}>
                      <Icon size={20} className={`text-${theme}-400`} />
                    </div>

                    {/* Label */}
                    <div className="text-white text-sm mb-1">{unlock.label}</div>
                    <div className="text-white/60 text-xs">{unlock.description}</div>

                    {/* Checkmark */}
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className={`absolute top-2 right-2 w-6 h-6 rounded-full bg-green-500 flex items-center justify-center`}
                    >
                      <Check size={14} className="text-white" strokeWidth={3} />
                    </motion.div>

                    {/* Sparkle effect */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
                      transition={{ delay: index * 0.1 + 0.2, duration: 0.6 }}
                      className={`absolute inset-0 border-2 border-${theme}-400 rounded-xl`}
                    />
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>

        {/* Summary */}
        {showUnlocks && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className={`mt-6 p-4 bg-${theme}-500/10 border border-${theme}-500/20 rounded-lg text-center`}
          >
            <div className="text-white text-sm mb-1">All features unlocked!</div>
            <div className="text-white/60 text-xs">You can now fully engage with the platform</div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

// ============================================================================
// STATE 3: Verified Unlocks
// ============================================================================

function VerifiedUnlocks({ theme, isActive }: { theme: string; isActive: boolean }) {
  const [showBadge, setShowBadge] = useState(false);
  const [showPerks, setShowPerks] = useState(false);

  useEffect(() => {
    if (isActive) {
      setTimeout(() => setShowBadge(true), 300);
      setTimeout(() => setShowPerks(true), 1000);
    } else {
      setShowBadge(false);
      setShowPerks(false);
    }
  }, [isActive]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="mb-4">
        <div className={`text-${theme}-400 text-xs tracking-wider mb-1`}>STATE 3 • VERIFIED</div>
        <h3 className="text-white mb-1">Premium Features & Higher Limits</h3>
        <p className="text-white/60 text-sm">Verified badge + enhanced capabilities</p>
      </div>

      <div className="bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6">
        {/* Badge stamp */}
        <div className="flex items-center justify-center mb-8 relative h-32">
          <AnimatePresence>
            {showBadge && (
              <>
                {/* Stamp impact rings */}
                <motion.div
                  initial={{ scale: 0, opacity: 0.8 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 0.8 }}
                  className={`absolute w-24 h-24 rounded-full border-4 border-${theme}-400`}
                />
                <motion.div
                  initial={{ scale: 0, opacity: 0.6 }}
                  animate={{ scale: 2.5, opacity: 0 }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className={`absolute w-24 h-24 rounded-full border-4 border-${theme}-500`}
                />

                {/* Badge */}
                <motion.div
                  initial={{ scale: 0, rotate: -180, y: -50 }}
                  animate={{ scale: 1, rotate: 0, y: 0 }}
                  transition={{
                    type: "spring",
                    stiffness: 200,
                    damping: 15,
                    delay: 0.2
                  }}
                  className="relative"
                >
                  <motion.div
                    animate={{ rotate: [0, 5, -5, 0] }}
                    transition={{ duration: 0.4, delay: 0.5 }}
                    className={`w-24 h-24 rounded-full bg-gradient-to-br from-${theme}-500 to-${theme}-600 flex items-center justify-center border-4 border-white/20 shadow-2xl shadow-${theme}-500/50`}
                  >
                    <ShieldCheck size={48} className="text-white" strokeWidth={2.5} />
                  </motion.div>

                  {/* Verified text */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="absolute -bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap"
                  >
                    <div className={`text-${theme}-400 tracking-wider text-xs`}>VERIFIED</div>
                  </motion.div>
                </motion.div>

                {/* Sparkles */}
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
                    transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                    className={`absolute w-2 h-2 rounded-full bg-${theme}-400`}
                  />
                ))}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Enhanced perks */}
        <AnimatePresence>
          {showPerks && (
            <div className="grid md:grid-cols-3 gap-4">
              {verifiedUnlocks.map((perk, index) => {
                const Icon = perk.icon;
                return (
                  <motion.div
                    key={perk.id}
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ delay: index * 0.15, type: "spring" }}
                    className="bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl p-4 relative overflow-hidden"
                  >
                    {/* Shine effect */}
                    <motion.div
                      initial={{ x: '-100%' }}
                      animate={{ x: '200%' }}
                      transition={{ duration: 1, delay: index * 0.15 + 0.3 }}
                      className={`absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-${theme}-400/20 to-transparent blur-sm`}
                    />

                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-br from-${theme}-500/20 to-${theme}-600/20 border border-${theme}-500/40 flex items-center justify-center`}>
                        <Icon size={18} className={`text-${theme}-400`} />
                      </div>
                      <div className="flex-1">
                        <div className="text-white text-sm">{perk.label}</div>
                      </div>
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: index * 0.15 + 0.4, type: "spring" }}
                        className={`text-${theme}-400 text-xl`}
                      >
                        {perk.value}
                      </motion.div>
                    </div>

                    {/* Progress bar animation */}
                    <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: '100%' }}
                        transition={{ duration: 0.8, delay: index * 0.15 + 0.2 }}
                        className={`h-full bg-gradient-to-r from-${theme}-500 to-${theme}-400`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ============================================================================
// STATE 4: One-Click Join
// ============================================================================

function OneClickJoin({ theme, isActive }: { theme: string; isActive: boolean }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; color: string }[]>([]);

  const confettiColors = [
    `var(--${theme}-400)`,
    `var(--${theme}-200)`,
    '#ffffff',
    '#fbbf24' // amber
  ];

  const explodeParticles = () => {
    const newParticles = Array.from({ length: 20 }).map((_, i) => ({
      id: Date.now() + i,
      x: 0,
      y: 0,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)]
    }));
    setParticles(newParticles);
    setTimeout(() => setParticles([]), 1000);
  };

  const handleTap = () => {
    setIsPressed(true);
    explodeParticles();
    setTimeout(() => setIsPressed(false), 2000);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      {/* Header */}
      <div className="mb-4">
        <div className={`text-${theme}-400 text-xs tracking-wider mb-1`}>STATE 4 • READY</div>
        <h3 className="text-white mb-1">Zero-Friction Tournament Entry</h3>
        <p className="text-white/60 text-sm">Single click from content to active player</p>
      </div>

      <div className="bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-8">
        {/* Tournament context */}
        <div className="mb-6 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className={`inline-flex items-center gap-2 px-4 py-2 bg-${theme}-500/10 border border-${theme}-500/20 rounded-full text-${theme}-400 text-sm mb-4`}
          >
            <Trophy size={16} />
            <span>Daily Tournament Starting</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-white/60 text-sm"
          >
            847 players competing • $10,000 prize pool
          </motion.div>
        </div>

        {/* The button */}
        <div className="flex flex-col items-center">
          <motion.button
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", delay: 0.5 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onTap={handleTap}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-12 py-5 bg-gradient-to-r from-${theme}-500 to-${theme}-600 text-white rounded-xl shadow-2xl shadow-${theme}-500/50 overflow-visible group`}
          >
            {/* Particles */}
            {particles.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ x: 0, y: 0, scale: 0 }}
                animate={{
                  x: (Math.random() - 0.5) * 300,
                  y: (Math.random() - 0.5) * 300,
                  scale: [1, 0],
                  opacity: [1, 0]
                }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute left-1/2 top-1/2 w-2 h-2 rounded-full pointer-events-none"
                style={{ backgroundColor: p.color }}
              />
            ))}
            {/* Animated background */}
            <motion.div
              animate={isHovered ? { x: [0, 100, 0] } : {}}
              transition={{ duration: 1.5, repeat: Infinity }}
              className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent`}
              style={{ width: '50%' }}
            />

            {/* Button content */}
            <div className="relative flex items-center gap-3">
              <Zap size={24} className="text-white" />
              <span className="text-xl">Join Tournament</span>
            </div>

            {/* Glow pulse */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className={`absolute inset-0 bg-gradient-to-r from-${theme}-400 to-${theme}-500 blur-2xl -z-10`}
            />
          </motion.button>

          {/* Success feedback */}
          <AnimatePresence>
            {isPressed && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mt-4 flex items-center gap-2 text-green-400 text-sm"
              >
                <Check size={16} className="animate-bounce" />
                <span>Joining tournament...</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Benefits list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="mt-8 grid grid-cols-3 gap-4 w-full max-w-md"
          >
            {[
              { icon: Zap, label: 'Instant' },
              { icon: Trophy, label: 'Compete' },
              { icon: TrendingUp, label: 'Win' }
            ].map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                  className="text-center"
                >
                  <div className={`w-12 h-12 mx-auto mb-2 rounded-full bg-gradient-to-br from-${theme}-500/20 to-${theme}-600/20 border border-${theme}-500/30 flex items-center justify-center`}>
                    <Icon size={20} className={`text-${theme}-400`} />
                  </div>
                  <div className="text-white/60 text-xs">{item.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}
