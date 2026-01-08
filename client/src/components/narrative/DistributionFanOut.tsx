import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { Youtube, MessageCircle, Cloud, Hash, Music2, Share2, Globe, Radio } from 'lucide-react';

// Simplified platform glyphs
const XIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor" />
  </svg>
);

const BlueskyIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 3C9.5 3 7 5.5 5 9c-1 1.5-2 4-1 6 .5 1 2 2 4 1.5-.5.5-2 2-1 3.5.5.8 2 1 3.5.5 1-.5 1.5-1.5 1.5-1.5s.5 1 1.5 1.5c1.5.5 3 .3 3.5-.5 1-1.5-.5-3-1-3.5 2 .5 3.5-.5 4-1.5 1-2-0-4.5-1-6-2-3.5-4.5-6-7-6z" fill="currentColor" />
  </svg>
);

const InstagramIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" />
  </svg>
);

const FacebookIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const TikTokIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V6a5 5 0 0 0 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const RedditIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="9" cy="10" r="1.5" fill="currentColor" />
    <circle cx="15" cy="10" r="1.5" fill="currentColor" />
    <path d="M12 3c-3 0-8 1.5-8 6 0 3 2 5.5 5 6.5-.5 1.5-1 2.5-1 2.5s1.5.5 3 0c1-.5 1.5-1.5 1.5-1.5h0s.5 1 1.5 1.5c1.5.5 3 0 3 0s-.5-1-1-2.5c3-1 5-3.5 5-6.5 0-4.5-5-6-8-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DiscordIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M9.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" fill="currentColor" />
    <path d="M20 5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h11l-.5-1.7 1.5 1.3 1.4 1.3L22 21V7a2 2 0 0 0-2-2zm-4.5 9s-.4-.5-.7-.9c1.4-.4 1.9-1.3 1.9-1.3-.4.3-.8.5-1.2.6-.5.2-1 .4-1.5.5-1 .2-1.9.1-2.7 0-.6-.1-1.1-.3-1.5-.5-.2-.1-.5-.2-.7-.4l-.2-.1-.1-.1c-.2-.1-.3-.2-.3-.2s.5.9 1.8 1.3c-.3.4-.7 1-.7 1-2.4-.1-3.3-1.6-3.3-1.6 0-3.4 1.5-6.1 1.5-6.1C10.3 4.5 11.7 4 11.7 4l.1.2c-1.9.5-2.7 1.3-2.7 1.3s.2-.1.6-.3c1-.4 1.9-.6 2.2-.6l.3-.1c.6-.1 1.3-.1 2-.1.9.1 1.9.3 2.9.8 0 0-.8-.8-2.6-1.3l.2-.2s1.4-.1 2.9 1.1c0 0 1.5 2.7 1.5 6.1 0 0-.9 1.5-3.3 1.6z" fill="currentColor" />
  </svg>
);

export interface ClipDistribution {
  id: string;
  label: string;
  thumbnailGradient?: string;
  platforms?: string[];
}

interface DistributionFanOutProps {
  clips: ClipDistribution[];
  title?: string;
  subtitle?: string;
  theme?: 'cyan' | 'purple' | 'green' | 'amber';
  showPulses?: boolean;
}

const platforms = [
  { id: 'x', name: 'X', Icon: XIcon, color: 'from-gray-700 to-gray-900', accent: 'text-white', border: 'border-gray-600/40' },
  { id: 'bluesky', name: 'Bluesky', Icon: BlueskyIcon, color: 'from-sky-500 to-blue-600', accent: 'text-sky-400', border: 'border-sky-500/40' },
  { id: 'instagram', name: 'Instagram', Icon: InstagramIcon, color: 'from-purple-500 via-pink-500 to-orange-500', accent: 'text-pink-400', border: 'border-pink-500/40' },
  { id: 'facebook', name: 'Facebook', Icon: FacebookIcon, color: 'from-blue-600 to-blue-800', accent: 'text-blue-400', border: 'border-blue-500/40' },
  { id: 'tiktok', name: 'TikTok', Icon: TikTokIcon, color: 'from-pink-500 to-cyan-500', accent: 'text-cyan-400', border: 'border-pink-500/40' },
  { id: 'youtube', name: 'YouTube', Icon: Youtube, color: 'from-red-600 to-red-800', accent: 'text-red-400', border: 'border-red-500/40' },
  { id: 'discord', name: 'Discord', Icon: DiscordIcon, color: 'from-indigo-500 to-indigo-700', accent: 'text-indigo-400', border: 'border-indigo-500/40' },
  { id: 'reddit', name: 'Reddit', Icon: RedditIcon, color: 'from-orange-600 to-orange-800', accent: 'text-orange-400', border: 'border-orange-500/40' },
];

export function DistributionFanOut({
  clips,
  title = "Multi-Platform Distribution",
  subtitle = "Clips auto-posted with platform-specific formatting",
  theme = 'cyan',
  showPulses = true
}: DistributionFanOutProps) {
  const [activePulses, setActivePulses] = useState<{ clipIndex: number, platformIndex: number, id: number }[]>([]);
  const [pulseCounter, setPulseCounter] = useState(0);
  const [selectedClip, setSelectedClip] = useState<number | null>(null);

  useEffect(() => {
    if (!showPulses && selectedClip === null) return;

    if (selectedClip !== null) {
      // If a clip is selected, only pulse for that clip
      const interval = setInterval(() => {
        const platformIndex = Math.floor(Math.random() * platforms.length);
        const newPulse = { clipIndex: selectedClip, platformIndex, id: pulseCounter };

        setActivePulses(prev => [...prev, newPulse]);
        setPulseCounter(prev => prev + 1);

        setTimeout(() => {
          setActivePulses(prev => prev.filter(p => p.id !== newPulse.id));
        }, 1500);
      }, 400); // Faster pulses for interaction

      return () => clearInterval(interval);
    } else {
      // Default ambient pulses
      const interval = setInterval(() => {
        const clipIndex = Math.floor(Math.random() * 3); // Only first 3 clips
        const platformIndex = Math.floor(Math.random() * platforms.length);

        const newPulse = { clipIndex, platformIndex, id: pulseCounter };
        setActivePulses(prev => [...prev, newPulse]);
        setPulseCounter(prev => prev + 1);

        setTimeout(() => {
          setActivePulses(prev => prev.filter(p => p.id !== newPulse.id));
        }, 1500);
      }, 1500);

      return () => clearInterval(interval);
    }
  }, [showPulses, clips.length, pulseCounter, selectedClip]);

  return (
    <div className="max-w-[1000px] mx-auto py-8">
      {/* Header */}
      <div className="mb-8 pl-4 border-l-2 border-white/10">
        <h3 className="text-xl text-white font-medium mb-1">{title}</h3>
        <p className="text-white/60 text-sm">{subtitle}</p>
      </div>

      {/* Fan-out visualization */}
      <div className="relative flex items-center justify-between gap-12">
        {/* Left: Interactive Clip Rack */}
        <div className="flex-shrink-0 w-64 space-y-3 relative z-10">
          <div className="text-xs text-white/40 uppercase tracking-wider mb-2 font-mono">Select Source Content</div>
          {clips.slice(0, 3).map((clip, index) => (
            <CompactClipCard
              key={clip.id}
              clip={clip}
              index={index}
              theme={theme}
              isSelected={selectedClip === index}
              onClick={() => setSelectedClip(selectedClip === index ? null : index)}
            />
          ))}
        </div>

        {/* Center: Animated connection lines */}
        <div className="flex-grow h-[300px] relative pointer-events-none">
          <svg
            className="w-full h-full absolute inset-0"
            viewBox="0 0 400 300"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient id={`flowGradient-${theme}`} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="100%" y2="0">
                <stop offset="0" stopColor={`var(--${theme}-500)`} stopOpacity="0" />
                <stop offset="0.5" stopColor={`var(--${theme}-400)`} stopOpacity="0.5" />
                <stop offset="1" stopColor={`var(--${theme}-500)`} stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Render pathways */}
            {[0, 1, 2].map((clipIndex) => {
              // Calculate y positions - match card centers
              // Cards are ~70px high with gaps. 
              // Centers roughly at: 45, 125, 205 (approximate based on layout)
              const startY = 45 + clipIndex * 85;
              const isSelected = selectedClip === clipIndex;
              const isDimmed = selectedClip !== null && !isSelected;

              return (
                <g key={`path-group-${clipIndex}`} opacity={isDimmed ? 0.1 : 1}>
                  {/* Connection to HUB */}
                  <path
                    d={`M 0,${startY} C 100,${startY} 100,150 200,150`}
                    fill="none"
                    stroke={isSelected ? `var(--${theme}-500)` : "rgba(255,255,255,0.1)"}
                    strokeWidth={isSelected ? 2 : 1}
                    className="transition-colors duration-500"
                  />

                  {/* Animated pulses on line */}
                  {activePulses
                    .filter(p => p.clipIndex === clipIndex)
                    .map(pulse => (
                      <circle key={pulse.id} r="3" fill={`var(--${theme}-400)`}>
                        <animateMotion
                          path={`M 0,${startY} C 100,${startY} 100,150 200,150`}
                          dur="1.5s"
                          fill="freeze"
                          keyPoints="0;1"
                          keyTimes="0;1"
                          calcMode="linear"
                        />
                      </circle>
                    ))}
                </g>
              )
            })}

            {/* Hub To Platforms Fanout */}
            {platforms.map((_, platIndex) => {
              // 8 platforms arranged in grid on right side
              // Visual approximation of lines fanning out
              const endY = 20 + platIndex * 35;
              const isActive = activePulses.some(p => p.platformIndex === platIndex);

              return (
                <path
                  key={`fan-${platIndex}`}
                  d={`M 200,150 C 300,150 300,${endY} 400,${endY}`}
                  fill="none"
                  stroke={isActive ? `url(#flowGradient-${theme})` : "rgba(255,255,255,0.05)"}
                  strokeWidth={isActive ? 2 : 1}
                  className="transition-all duration-300"
                />
              )
            })}

            {/* Central Node */}
            <g transform="translate(200, 150)">
              <circle r="20" fill="rgba(0,0,0,0.5)" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
              <circle r="8" fill={`var(--${theme}-500)`} className="animate-pulse" />
              {activePulses.length > 0 && (
                <animateTransform
                  attributeName="transform"
                  type="scale"
                  values="1; 1.1; 1"
                  dur="0.2s"
                  repeatCount="1"
                />
              )}
            </g>
          </svg>
        </div>

        {/* Right: Platform grid */}
        <div className="flex-shrink-0 w-80 relative z-10">
          <div className="text-xs text-white/40 uppercase tracking-wider mb-2 font-mono text-right">Target Destinations</div>
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-black/40 border border-white/10 rounded-xl p-6"
          >
            {/* Grid: 2 rows × 4 columns */}
            <div className="grid grid-cols-2 gap-3">
              {platforms.map((platform, index) => {
                const Icon = platform.Icon;
                const isPulsing = activePulses.some(p => p.platformIndex === index);

                return (
                  <motion.div
                    key={platform.id}
                    layout
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.04 }}
                    className="relative"
                  >
                    {/* Pulse effect */}
                    {isPulsing && (
                      <motion.div
                        initial={{ scale: 1, opacity: 0.6 }}
                        animate={{ scale: 1.1, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className={`absolute inset-0 bg-${theme}-500/20 rounded-lg blur-md z-0`}
                      />
                    )}

                    <div className={`relative bg-gradient-to-br ${platform.color} border ${isPulsing ? `border-${theme}-500/60 ring-1 ring-${theme}-500/40` : 'border-white/10'
                      } rounded-lg p-3 flex items-center gap-3 transition-all cursor-default group`}>
                      <Icon size={18} className={isPulsing ? 'text-white' : 'text-white/80'} />
                      <span className={`text-xs font-medium ${isPulsing ? 'text-white' : 'text-white/60'
                        }`}>
                        {platform.name}
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

interface ClipCardProps {
  clip: ClipDistribution;
  index: number;
  theme: string;
  isSelected?: boolean;
  onClick?: () => void;
}

function CompactClipCard({ clip, index, theme, isSelected, onClick }: ClipCardProps) {
  return (
    <motion.div
      layout
      onClick={onClick}
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      whileHover={{ scale: 1.02, x: 5 }}
      whileTap={{ scale: 0.98 }}
      className={`
        border rounded-xl p-3 cursor-pointer transition-all duration-300 relative overflow-hidden h-[75px] flex items-center
        ${isSelected
          ? `bg-${theme}-900/30 border-${theme}-500/50 shadow-lg shadow-${theme}-900/20`
          : 'bg-black/40 border-white/10 hover:border-white/20 hover:bg-white/5'}
      `}
    >
      {isSelected && (
        <motion.div
          layoutId={`selection-glow-${theme}`}
          className={`absolute left-0 top-0 bottom-0 w-1 bg-${theme}-500`}
        />
      )}

      <div className="flex items-center gap-3 w-full">
        {/* Thumbnail */}
        <div className={`w-12 h-12 rounded-lg overflow-hidden flex-shrink-0 ${clip.thumbnailGradient || 'bg-gradient-to-br from-purple-900/40 to-blue-900/40'
          }`}>
          <div className="w-full h-full relative">
            {/* Grid texture */}
            <div className="absolute inset-0 opacity-10" style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
              backgroundSize: '6px 6px'
            }} />
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className={`text-xs font-medium mb-1 truncate leading-tight ${isSelected ? 'text-white' : 'text-white/70'}`}>
            {clip.label}
          </div>
          <div className="flex items-center gap-2">
            <div className={`px-1.5 py-0.5 rounded text-[9px] inline-block font-mono ${isSelected ? `bg-${theme}-500/20 text-${theme}-300` : 'bg-white/10 text-white/40'
              }`}>
              MP4 • 1080p
            </div>
          </div>
        </div>

        {/* Arrow (only visible on hover/select) */}
        <div className={`text-${theme}-400 transition-opacity duration-300 ${isSelected ? 'opacity-100' : 'opacity-0'}`}>
          <Share2 size={16} />
        </div>
      </div>
    </motion.div>
  );
}