import { motion } from 'framer-motion';
import { Play, TrendingUp, MessageSquare, BarChart3, BadgeCheck, Clock, Eye, Users, Zap } from 'lucide-react';

/**
 * Micro Thumbnails - Stylized Preview Components
 * 
 * Design Language:
 * - Glass card aesthetic with gradient backgrounds
 * - Electric cyan/purple/green neon accents
 * - Looks like product screenshots/overlays
 * - Reduces empty space without adding clutter
 */

interface BaseThumbnailProps {
  theme?: 'cyan' | 'purple' | 'green' | 'amber' | 'red';
  animated?: boolean;
}

// ============================================================================
// Episode Timeline Thumbnail
// ============================================================================

export function EpisodeTimelineThumbnail({ theme = 'cyan', animated = true }: BaseThumbnailProps) {
  const themeColors = {
    cyan: { primary: 'cyan-500', secondary: 'cyan-400', bg: 'cyan-900/20' },
    purple: { primary: 'purple-500', secondary: 'purple-400', bg: 'purple-900/20' },
    green: { primary: 'green-500', secondary: 'green-400', bg: 'green-900/20' },
    amber: { primary: 'amber-500', secondary: 'amber-400', bg: 'amber-900/20' },
    red: { primary: 'red-500', secondary: 'red-400', bg: 'red-900/20' }
  };
  
  const colors = themeColors[theme];
  
  return (
    <motion.div
      initial={animated ? { opacity: 0, scale: 0.95 } : undefined}
      whileInView={animated ? { opacity: 1, scale: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`relative bg-gradient-to-br from-${colors.bg} to-black/40 border border-white/10 rounded-lg p-3 overflow-hidden`}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded bg-${colors.primary}/20 border border-${colors.primary}/30 flex items-center justify-center`}>
            <Play size={12} className={`text-${colors.secondary}`} />
          </div>
          <span className="text-white text-xs">Market Day Episode</span>
        </div>
        <div className="flex items-center gap-1 text-white/60 text-[10px]">
          <Clock size={10} />
          <span>6.5h</span>
        </div>
      </div>

      {/* Timeline track */}
      <div className="relative h-2 bg-black/40 rounded-full mb-2">
        <motion.div
          initial={animated ? { width: '0%' } : { width: '67%' }}
          whileInView={animated ? { width: '67%' } : undefined}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className={`absolute left-0 top-0 h-full bg-gradient-to-r from-${colors.primary} to-${colors.secondary} rounded-full`}
        />
        
        {/* Playhead */}
        <motion.div
          initial={animated ? { left: '0%' } : { left: '67%' }}
          whileInView={animated ? { left: '67%' } : undefined}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.3 }}
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3"
        >
          <div className={`w-full h-full rounded-full bg-${colors.primary} shadow-lg shadow-${colors.primary}/50`} />
        </motion.div>
      </div>

      {/* Timestamp markers */}
      <div className="flex justify-between text-[9px] text-white/40">
        <span>09:30</span>
        <span>12:45</span>
        <span>16:00</span>
      </div>

      {/* Stats */}
      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="bg-black/40 rounded px-2 py-1.5 text-center">
          <div className={`text-${colors.secondary} text-xs`}>847</div>
          <div className="text-white/40 text-[9px]">Highlights</div>
        </div>
        <div className="bg-black/40 rounded px-2 py-1.5 text-center">
          <div className={`text-${colors.secondary} text-xs`}>25</div>
          <div className="text-white/40 text-[9px]">Clips</div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// Clip Preview Thumbnail
// ============================================================================

export function ClipPreviewThumbnail({ theme = 'purple', animated = true }: BaseThumbnailProps) {
  const themeColors = {
    cyan: { primary: 'cyan-500', secondary: 'cyan-400', bg: 'cyan-900/20' },
    purple: { primary: 'purple-500', secondary: 'purple-400', bg: 'purple-900/20' },
    green: { primary: 'green-500', secondary: 'green-400', bg: 'green-900/20' },
    amber: { primary: 'amber-500', secondary: 'amber-400', bg: 'amber-900/20' },
    red: { primary: 'red-500', secondary: 'red-400', bg: 'red-900/20' }
  };
  
  const colors = themeColors[theme];
  
  return (
    <motion.div
      initial={animated ? { opacity: 0, y: 10 } : undefined}
      whileInView={animated ? { opacity: 1, y: 0 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="space-y-2"
    >
      {/* Clip card */}
      <div className={`relative bg-gradient-to-br from-${colors.bg} to-black/40 border border-white/10 rounded-lg overflow-hidden`}>
        {/* Video frame */}
        <div className="relative aspect-video bg-gradient-to-br from-purple-900/30 to-blue-900/30">
          {/* Scan lines texture */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
          }} />
          
          {/* Play button overlay */}
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className={`w-10 h-10 rounded-full bg-${colors.primary}/90 backdrop-blur-sm flex items-center justify-center shadow-lg shadow-${colors.primary}/50`}
            >
              <Play size={16} className="text-white fill-white ml-0.5" />
            </motion.div>
          </div>

          {/* Duration badge */}
          <div className="absolute top-2 right-2 px-2 py-0.5 bg-black/80 backdrop-blur-sm rounded text-white text-[10px]">
            0:47
          </div>

          {/* READY badge */}
          <motion.div
            initial={animated ? { scale: 0 } : undefined}
            whileInView={animated ? { scale: 1 } : undefined}
            viewport={{ once: true }}
            transition={{ delay: 0.3, type: "spring" }}
            className={`absolute top-2 left-2 px-2 py-0.5 bg-${colors.primary}/90 backdrop-blur-sm rounded text-white text-[10px] tracking-wide`}
          >
            READY
          </motion.div>
        </div>

        {/* Clip metadata */}
        <div className="p-2 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className={`text-${colors.secondary} text-[10px] tracking-tight`}>12:45:30</span>
            <div className="flex items-center gap-1 text-white/60 text-[10px]">
              <TrendingUp size={10} className="text-green-400" />
              <span>85% engage</span>
            </div>
          </div>
          <div className="text-white text-xs leading-snug">NVDA earnings reaction</div>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// Social Post Preview Thumbnail
// ============================================================================

export function SocialPostThumbnail({ theme = 'green', animated = true }: BaseThumbnailProps) {
  const themeColors = {
    cyan: { primary: 'cyan-500', secondary: 'cyan-400', bg: 'cyan-900/20' },
    purple: { primary: 'purple-500', secondary: 'purple-400', bg: 'purple-900/20' },
    green: { primary: 'green-500', secondary: 'green-400', bg: 'green-900/20' },
    amber: { primary: 'amber-500', secondary: 'amber-400', bg: 'amber-900/20' },
    red: { primary: 'red-500', secondary: 'red-400', bg: 'red-900/20' }
  };
  
  const colors = themeColors[theme];
  
  return (
    <motion.div
      initial={animated ? { opacity: 0, scale: 0.95 } : undefined}
      whileInView={animated ? { opacity: 1, scale: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`bg-gradient-to-br from-${colors.bg} to-black/40 border border-white/10 rounded-lg p-3`}
    >
      {/* Platform header */}
      <div className="flex items-center gap-2 mb-3">
        <div className={`w-6 h-6 rounded-full bg-${colors.primary}/20 border border-${colors.primary}/30 flex items-center justify-center`}>
          <Zap size={12} className={`text-${colors.secondary}`} />
        </div>
        <span className="text-white text-xs">@dayrade_official</span>
        <span className="text-white/40 text-[10px] ml-auto">2m ago</span>
      </div>

      {/* Post content */}
      <div className="bg-black/40 rounded-lg p-2 mb-3">
        <p className="text-white text-xs leading-relaxed mb-2">
          NVDA just crossed $500. Here's what this means for tech sector momentum 📈
        </p>
        
        {/* Attached media indicator */}
        <div className="relative aspect-video bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            <Play size={20} className={`text-${colors.secondary}/60`} />
          </div>
          <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-black/80 rounded text-white text-[9px]">
            0:47
          </div>
        </div>
      </div>

      {/* Engagement metrics */}
      <div className="flex items-center gap-4 text-white/60 text-[10px]">
        <div className="flex items-center gap-1">
          <MessageSquare size={10} />
          <span>342</span>
        </div>
        <div className="flex items-center gap-1">
          <TrendingUp size={10} />
          <span>1.2K</span>
        </div>
        <div className="flex items-center gap-1">
          <Eye size={10} />
          <span>8.4K</span>
        </div>
      </div>
    </motion.div>
  );
}

// ============================================================================
// Dashboard Preview Thumbnail
// ============================================================================

export function DashboardThumbnail({ theme = 'cyan', animated = true }: BaseThumbnailProps) {
  const themeColors = {
    cyan: { primary: 'cyan-500', secondary: 'cyan-400', bg: 'cyan-900/20' },
    purple: { primary: 'purple-500', secondary: 'purple-400', bg: 'purple-900/20' },
    green: { primary: 'green-500', secondary: 'green-400', bg: 'green-900/20' },
    amber: { primary: 'amber-500', secondary: 'amber-400', bg: 'amber-900/20' },
    red: { primary: 'red-500', secondary: 'red-400', bg: 'red-900/20' }
  };
  
  const colors = themeColors[theme];
  
  return (
    <motion.div
      initial={animated ? { opacity: 0, scale: 0.95 } : undefined}
      whileInView={animated ? { opacity: 1, scale: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`bg-gradient-to-br from-${colors.bg} to-black/40 border border-white/10 rounded-lg p-3 space-y-3`}
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-6 h-6 rounded bg-${colors.primary}/20 border border-${colors.primary}/30 flex items-center justify-center`}>
            <BarChart3 size={12} className={`text-${colors.secondary}`} />
          </div>
          <span className="text-white text-xs">Tournament Dashboard</span>
        </div>
        <div className={`w-2 h-2 rounded-full bg-${colors.primary} animate-pulse`} />
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Active', value: '2.4K', icon: Users },
          { label: 'Plays', value: '847', icon: TrendingUp },
          { label: 'Views', value: '12K', icon: Eye }
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={animated ? { opacity: 0, y: 10 } : undefined}
            whileInView={animated ? { opacity: 1, y: 0 } : undefined}
            viewport={{ once: true }}
            transition={{ delay: 0.1 * i }}
            className="bg-black/40 rounded p-2 text-center"
          >
            <stat.icon size={10} className={`text-${colors.secondary} mx-auto mb-1`} />
            <div className={`text-${colors.secondary} text-xs`}>{stat.value}</div>
            <div className="text-white/40 text-[9px]">{stat.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Mini leaderboard */}
      <div className="space-y-1">
        {[1, 2, 3].map((rank, i) => (
          <motion.div
            key={rank}
            initial={animated ? { opacity: 0, x: -10 } : undefined}
            whileInView={animated ? { opacity: 1, x: 0 } : undefined}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + 0.1 * i }}
            className="flex items-center gap-2 bg-black/40 rounded px-2 py-1"
          >
            <span className={`text-${colors.secondary} text-[10px] w-3`}>#{rank}</span>
            <div className="w-4 h-4 rounded-full bg-gradient-to-br from-white/20 to-white/10" />
            <div className="flex-1 h-1.5 bg-white/10 rounded" style={{ width: `${100 - rank * 15}%` }} />
            <span className="text-white/60 text-[10px]">{1200 - rank * 50}pts</span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

// ============================================================================
// Verification Badge Preview Thumbnail
// ============================================================================

export function VerificationBadgeThumbnail({ theme = 'cyan', animated = true }: BaseThumbnailProps) {
  const themeColors = {
    cyan: { primary: 'cyan-500', secondary: 'cyan-400', bg: 'cyan-900/20' },
    purple: { primary: 'purple-500', secondary: 'purple-400', bg: 'purple-900/20' },
    green: { primary: 'green-500', secondary: 'green-400', bg: 'green-900/20' },
    amber: { primary: 'amber-500', secondary: 'amber-400', bg: 'amber-900/20' },
    red: { primary: 'red-500', secondary: 'red-400', bg: 'red-900/20' }
  };
  
  const colors = themeColors[theme];
  
  return (
    <motion.div
      initial={animated ? { opacity: 0, scale: 0.9 } : undefined}
      whileInView={animated ? { opacity: 1, scale: 1 } : undefined}
      viewport={{ once: true }}
      transition={{ duration: 0.5, type: "spring" }}
      className={`relative bg-gradient-to-br from-${colors.bg} to-black/40 border border-${colors.primary}/30 rounded-lg p-4 text-center overflow-hidden`}
    >
      {/* Glow effect */}
      <motion.div
        animate={{
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.1, 1]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute inset-0 bg-gradient-to-br from-${colors.primary}/20 to-transparent blur-xl`}
      />

      {/* Badge icon */}
      <motion.div
        initial={animated ? { scale: 0, rotate: -180 } : undefined}
        whileInView={animated ? { scale: 1, rotate: 0 } : undefined}
        viewport={{ once: true }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
        className="relative"
      >
        <div className={`w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-${colors.primary}/30 to-${colors.primary}/10 border-2 border-${colors.primary}/50 flex items-center justify-center`}>
          <BadgeCheck size={32} className={`text-${colors.secondary}`} strokeWidth={1.5} />
        </div>
      </motion.div>

      {/* Status */}
      <div className="relative">
        <div className={`text-${colors.secondary} text-sm mb-1`}>Verified</div>
        <div className="text-white/60 text-xs mb-3">Premium Tier</div>

        {/* Benefits */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-[10px] text-white/80">
            <div className={`w-1.5 h-1.5 rounded-full bg-${colors.primary}`} />
            <span>2.5x Point Multiplier</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[10px] text-white/80">
            <div className={`w-1.5 h-1.5 rounded-full bg-${colors.primary}`} />
            <span>10x Higher Limits</span>
          </div>
          <div className="flex items-center justify-center gap-2 text-[10px] text-white/80">
            <div className={`w-1.5 h-1.5 rounded-full bg-${colors.primary}`} />
            <span>Exclusive Badge</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
