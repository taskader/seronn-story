import { motion, AnimatePresence } from 'motion/react';
import { useRef, useState } from 'react';
import { Clock, TrendingUp, Eye, Zap } from 'lucide-react';

export interface FilmFrame {
  id: string;
  timestamp: string;
  label?: string;
  isHighlight?: boolean;
  thumbnailGradient?: string;
  metadata?: {
    viewers?: string;
    engagement?: string;
    sentiment?: 'bullish' | 'bearish' | 'neutral';
  };
}

interface BaseFilmStripProps {
  frames: FilmFrame[];
  duration?: string;
  episodeTitle?: string;
  theme?: 'cyan' | 'purple' | 'green' | 'amber';
}

interface FullEpisodeStripProps extends BaseFilmStripProps {
  variant: 'full';
  showScanLine?: boolean;
}

interface HighlightWindowsProps extends BaseFilmStripProps {
  variant: 'highlights';
  showPulse?: boolean;
}

interface ClipCardsProps extends BaseFilmStripProps {
  variant: 'clips';
  showPopOut?: boolean;
}

type FilmStripProps = FullEpisodeStripProps | HighlightWindowsProps | ClipCardsProps;

export function FilmStrip(props: FilmStripProps) {
  const { variant } = props;

  switch (variant) {
    case 'full':
      return <FullEpisodeStrip {...props} />;
    case 'highlights':
      return <HighlightWindows {...props} />;
    case 'clips':
      return <ClipCards {...props} />;
  }
}

// ============================================================================
// VARIANT 1: Full Episode Strip
// ============================================================================

function FullEpisodeStrip({
  frames,
  duration = "8-15 min",
  episodeTitle = "Market Day Episode",
  theme = 'cyan',
  showScanLine = true
}: FullEpisodeStripProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scanLineActive, setScanLineActive] = useState(false);

  return (
    <div ref={containerRef} className="py-8">
      {/* Episode header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <div className="flex items-center gap-3">
          <div className={`w-1 h-8 bg-gradient-to-b from-${theme}-500 to-${theme}-600 rounded-full`} />
          <div>
            <h3 className="text-white text-lg">{episodeTitle}</h3>
            <div className="text-white/60 text-sm flex items-center gap-2">
              <Clock size={12} />
              <span>{duration}</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Film strip container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
        className="relative bg-black/40 backdrop-blur-sm rounded-xl overflow-hidden border border-white/10"
        onViewportEnter={() => showScanLine && setScanLineActive(true)}
      >
        {/* Film perforations - top */}
        <div className="absolute top-0 left-0 right-0 h-3 flex items-center justify-around px-2 bg-gradient-to-b from-white/5 to-transparent z-10">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={`perf-top-${i}`} className="w-1.5 h-1.5 bg-white/10 rounded-sm" />
          ))}
        </div>

        {/* Film perforations - bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-3 flex items-center justify-around px-2 bg-gradient-to-t from-white/5 to-transparent z-10">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={`perf-bottom-${i}`} className="w-1.5 h-1.5 bg-white/10 rounded-sm" />
          ))}
        </div>

        {/* Scan line effect */}
        <AnimatePresence>
          {showScanLine && scanLineActive && (
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '200%' }}
              transition={{ duration: 2, ease: "easeInOut" }}
              onAnimationComplete={() => setScanLineActive(false)}
              className={`absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-${theme}-500/20 to-transparent z-20 pointer-events-none blur-sm`}
            />
          )}
        </AnimatePresence>

        {/* Frames container */}
        <div className="py-5 px-3 relative">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-thin scrollbar-track-black/40 scrollbar-thumb-cyan-500/60 hover:scrollbar-thumb-cyan-500/80">
            {frames.map((frame, index) => (
              <FrameItem
                key={frame.id}
                frame={frame}
                index={index}
                theme={theme}
                variant="full"
              />
            ))}
          </div>

          {/* Right edge gradient fade - ENHANCED */}
          <div className="absolute right-3 top-5 bottom-7 w-24 bg-gradient-to-l from-black/80 via-black/50 to-transparent pointer-events-none" />

          {/* Scroll hint - ENHANCED WITH ANIMATION */}
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.4 }}
            className="absolute right-6 bottom-9 flex items-center gap-1.5 text-[10px] text-cyan-400/80 pointer-events-none bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-cyan-500/30"
          >
            <span className="tracking-wide">Scroll for more</span>
            <motion.span
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              →
            </motion.span>
          </motion.div>
        </div>

        {/* Bottom metadata bar */}
        <div className="border-t border-white/10 bg-black/20 px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-white/60">
            <div className="flex items-center gap-1">
              <div className={`w-2 h-2 rounded-full bg-${theme}-400`} />
              <span>{frames.length} frames</span>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp size={12} />
              <span>{frames.filter(f => f.isHighlight).length} highlights</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ============================================================================
// VARIANT 2: Highlight Windows
// ============================================================================

function HighlightWindows({
  frames,
  duration = "Key moments",
  episodeTitle = "Highlight Reel",
  theme = 'cyan',
  showPulse = true
}: HighlightWindowsProps) {
  const highlightFrames = frames.filter(f => f.isHighlight);

  return (
    <div className="py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-1 h-8 bg-gradient-to-b from-${theme}-500 to-${theme}-600 rounded-full`} />
            <div>
              <h3 className="text-white text-lg">{episodeTitle}</h3>
              <div className="text-white/60 text-sm">{duration}</div>
            </div>
          </div>
          <div className={`px-3 py-1 bg-${theme}-500/10 border border-${theme}-500/20 rounded-full text-${theme}-400 text-xs`}>
            {highlightFrames.length} highlights
          </div>
        </div>
      </motion.div>

      {/* Timeline with highlights */}
      <div className="relative">
        {/* Background timeline track */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="h-1 bg-white/10 rounded-full mb-8"
          style={{ originX: 0 }}
        >
          {/* Highlight markers on timeline */}
          {highlightFrames.map((frame, index) => {
            const frameIndex = frames.indexOf(frame);
            const position = (frameIndex / (frames.length - 1)) * 100;

            return (
              <motion.div
                key={frame.id}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + index * 0.1 }}
                className="absolute top-1/2 -translate-y-1/2"
                style={{ left: `${position}%` }}
              >
                <motion.div
                  animate={showPulse ? {
                    scale: [1, 1.5, 1],
                    opacity: [1, 0.5, 1]
                  } : {}}
                  transition={{
                    duration: 2,
                    delay: index * 0.3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                  className={`w-3 h-3 rounded-full bg-${theme}-500 shadow-lg shadow-${theme}-500/50`}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Highlight windows */}
        <div className="grid md:grid-cols-2 gap-4 md:gap-5">
          {highlightFrames.map((frame, index) => (
            <HighlightWindow
              key={frame.id}
              frame={frame}
              index={index}
              theme={theme}
              showPulse={showPulse}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// VARIANT 3: Clip Cards (Detached Frames)
// ============================================================================

function ClipCards({
  frames,
  duration = "Ready for distribution",
  episodeTitle = "Extracted Clips",
  theme = 'cyan',
  showPopOut = true
}: ClipCardsProps) {
  const clipFrames = frames.filter(f => f.isHighlight);

  return (
    <div className="py-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 bg-${theme}-500/10 border border-${theme}-500/20 rounded-lg`}>
              <Zap size={16} className={`text-${theme}-400`} />
            </div>
            <div>
              <h3 className="text-white text-lg">{episodeTitle}</h3>
              <div className="text-white/60 text-sm">{duration}</div>
            </div>
          </div>
          <div className="text-right">
            <div className={`text-${theme}-400 text-2xl font-bold`}>{clipFrames.length}</div>
            <div className="text-white/60 text-xs uppercase tracking-wider">clips ready</div>
          </div>
        </div>
      </motion.div>

      {/* Clip cards - Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {clipFrames.slice(0, 4).map((frame, index) => (
          <ClipCard
            key={frame.id}
            frame={frame}
            index={index}
            theme={theme}
            showPopOut={showPopOut}
            isHighlight={index === 0}
            totalCards={Math.min(clipFrames.length, 4)}
          />
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// SHARED COMPONENTS
// ============================================================================

interface FrameItemProps {
  frame: FilmFrame;
  index: number;
  theme: string;
  variant: 'full' | 'highlight' | 'clip';
}

function FrameItem({ frame, index, theme, variant }: FrameItemProps) {
  // Determine size based on variant
  const sizeClasses = variant === 'full' ? 'w-48 h-28' : 'w-32 h-20';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      whileHover={{ y: -8, scale: 1.05, zIndex: 10 }}
      className="flex-shrink-0 group cursor-pointer relative"
    >
      {/* Frame */}
      <div className={`relative ${sizeClasses} rounded-lg overflow-hidden transition-all duration-300 ${frame.isHighlight
        ? `ring-2 ring-${theme}-500/60 shadow-lg shadow-${theme}-500/30`
        : 'ring-1 ring-white/10 group-hover:ring-white/40 group-hover:shadow-xl group-hover:shadow-black/50'
        }`}>
        {/* Thumbnail */}
        <div className={`w-full h-full ${frame.thumbnailGradient || 'bg-gradient-to-br from-purple-900/30 to-blue-900/30'
          }`}>
          {/* Subtle scan lines texture */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
          }} />

          {/* Play Button Overlay (visible on hover) */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
            <motion.div
              initial={{ scale: 0.8 }}
              whileHover={{ scale: 1.1 }}
              className={`w-10 h-10 rounded-full bg-${theme}-500 flex items-center justify-center shadow-lg shadow-${theme}-500/50`}
            >
              <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-black border-b-[6px] border-b-transparent ml-1" />
            </motion.div>
            <div className="absolute bottom-2 text-[10px] font-medium text-white tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity delay-100">
              Watch
            </div>
          </div>

          {/* Highlight indicator */}
          {frame.isHighlight && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className={`absolute top-2 right-2 w-6 h-6 rounded-full bg-${theme}-500 flex items-center justify-center z-10 shadow-lg`}
            >
              <TrendingUp size={12} className="text-black" strokeWidth={3} />
            </motion.div>
          )}

          {/* Metadata overlay */}
          {frame.metadata && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 pt-6 transition-transform duration-300 transform translate-y-2 group-hover:translate-y-0">
              <div className="flex items-center gap-2 text-[10px] font-medium">
                {frame.metadata.viewers && (
                  <div className="flex items-center gap-1 text-white">
                    <Eye size={10} />
                    <span>{frame.metadata.viewers}</span>
                  </div>
                )}
                {frame.metadata.sentiment && (
                  <div className={`px-1.5 py-0.5 rounded text-[9px] ${frame.metadata.sentiment === 'bullish' ? 'bg-green-500 text-green-950' :
                    frame.metadata.sentiment === 'bearish' ? 'bg-red-500 text-red-950' :
                      'bg-white/20 text-white'
                    }`}>
                    {frame.metadata.sentiment === 'bullish' ? 'BULL' : frame.metadata.sentiment === 'bearish' ? 'BEAR' : 'NEUT'}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Info below frame */}
      <div className="mt-3 flex items-start justify-between px-0.5 opacity-60 group-hover:opacity-100 transition-opacity">
        <div className={`text-[10px] font-mono ${frame.isHighlight ? `text-${theme}-400` : 'text-white/40'
          }`}>
          {frame.timestamp}
        </div>

        {frame.label && (
          <div className={`text-[10px] font-medium text-right max-w-[100px] truncate ${frame.isHighlight ? 'text-white' : 'text-white/60'
            }`}>
            {frame.label}
          </div>
        )}
      </div>
    </motion.div>
  );
}

interface HighlightWindowProps {
  frame: FilmFrame;
  index: number;
  theme: string;
  showPulse?: boolean;
}

function HighlightWindow({ frame, index, theme, showPulse }: HighlightWindowProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.15 }}
      className="relative"
    >
      {/* Pulse ring */}
      {showPulse && (
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            opacity: [0.5, 0.8, 0.5]
          }}
          transition={{
            duration: 2.5,
            delay: index * 0.4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className={`absolute -inset-2 bg-gradient-to-br from-${theme}-500/10 to-${theme}-600/10 rounded-2xl blur-xl`}
        />
      )}

      <motion.div
        whileHover={{ scale: 1.02, y: -2 }}
        className={`relative bg-gradient-to-br from-${theme}-500/5 to-${theme}-600/5 border border-${theme}-500/30 rounded-xl p-3 overflow-hidden`}
      >
        {/* Frame preview */}
        <div className="relative aspect-video rounded-lg overflow-hidden mb-3">
          <div className={`w-full h-full ${frame.thumbnailGradient || 'bg-gradient-to-br from-purple-900/40 to-blue-900/40'
            }`}>
            {/* Scan lines texture */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
            }} />
          </div>

          {/* Accent border */}
          <div className={`absolute inset-0 rounded-lg ring-1 ring-${theme}-500/40`} />
        </div>

        {/* Info */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className={`text-${theme}-400 text-xs tracking-wide`}>{frame.timestamp}</span>
            {frame.metadata?.viewers && (
              <div className="flex items-center gap-1 text-white/60 text-xs">
                <Eye size={10} />
                <span>{frame.metadata.viewers}</span>
              </div>
            )}
          </div>
          {frame.label && (
            <div className="text-white text-sm">{frame.label}</div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

interface ClipCardProps {
  frame: FilmFrame;
  index: number;
  theme: string;
  showPopOut?: boolean;
  isHighlight?: boolean;
  totalCards?: number;
}

function ClipCard({ frame, index, theme, showPopOut, isHighlight, totalCards }: ClipCardProps) {
  // Platform mapping based on sentiment or default
  const platformMap = {
    'bullish': 'YouTube',
    'bearish': 'TikTok',
    'neutral': 'X (Twitter)'
  };
  const platform = frame.metadata?.sentiment ? platformMap[frame.metadata.sentiment] : 'YouTube';

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.4,
        delay: index * 0.1
      }}
      className="relative"
    >
      <motion.div
        className={`relative flex items-center gap-4 p-4 rounded-xl border transition-all ${isHighlight
          ? `bg-gradient-to-br from-${theme}-500/10 to-${theme}-600/10 border-${theme}-500/40`
          : 'bg-black/20 border-white/5 opacity-40'
          }`}
      >
        {/* Thumbnail */}
        <div className="relative flex-shrink-0">
          <div className={`w-24 h-16 rounded-lg overflow-hidden ${isHighlight ? `ring-2 ring-${theme}-500/60` : 'ring-1 ring-white/10'
            }`}>
            <div className={`w-full h-full ${frame.thumbnailGradient || 'bg-gradient-to-br from-purple-900/40 to-blue-900/40'
              }`}>
              {/* Scan lines texture */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.03) 2px, rgba(255,255,255,0.03) 4px)',
              }} />
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Label - max 2 lines */}
          <div className={`text-sm mb-2 line-clamp-2 leading-snug ${isHighlight ? 'text-white' : 'text-white/60'
            }`}>
            {frame.label || 'Market Commentary'}
          </div>

          {/* Chips row */}
          <div className="flex items-center gap-2">
            {/* Duration chip */}
            <div className={`px-2 py-0.5 rounded text-[10px] flex items-center gap-1 ${isHighlight
              ? `bg-${theme}-500/20 border border-${theme}-500/40 text-${theme}-400`
              : 'bg-white/5 border border-white/10 text-white/40'
              }`}>
              <Clock size={10} />
              <span>{frame.timestamp}</span>
            </div>

            {/* Platform chip */}
            <div className={`px-2 py-0.5 rounded text-[10px] ${isHighlight
              ? `bg-${theme}-500/20 border border-${theme}-500/40 text-${theme}-400`
              : 'bg-white/5 border border-white/10 text-white/40'
              }`}>
              {platform}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}