import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Youtube, MessageCircle, Cloud, Hash, Music2, Share2 } from 'lucide-react';

// Simplified platform glyphs
const XIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor"/>
  </svg>
);

const BlueskyIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M12 3C9.5 3 7 5.5 5 9c-1 1.5-2 4-1 6 .5 1 2 2 4 1.5-.5.5-2 2-1 3.5.5.8 2 1 3.5.5 1-.5 1.5-1.5 1.5-1.5s.5 1 1.5 1.5c1.5.5 3 .3 3.5-.5 1-1.5-.5-3-1-3.5 2 .5 3.5-.5 4-1.5 1-2-0-4.5-1-6-2-3.5-4.5-6-7-6z" fill="currentColor"/>
  </svg>
);

const InstagramIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor"/>
  </svg>
);

const FacebookIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const TikTokIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M9 12a4 4 0 1 0 4 4V6a5 5 0 0 0 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const RedditIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <circle cx="9" cy="10" r="1.5" fill="currentColor"/>
    <circle cx="15" cy="10" r="1.5" fill="currentColor"/>
    <path d="M12 3c-3 0-8 1.5-8 6 0 3 2 5.5 5 6.5-.5 1.5-1 2.5-1 2.5s1.5.5 3 0c1-.5 1.5-1.5 1.5-1.5h0s.5 1 1.5 1.5c1.5.5 3 0 3 0s-.5-1-1-2.5c3-1 5-3.5 5-6.5 0-4.5-5-6-8-6z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const DiscordIcon = ({ size = 16, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className}>
    <path d="M9.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zm5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z" fill="currentColor"/>
    <path d="M20 5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h11l-.5-1.7 1.5 1.3 1.4 1.3L22 21V7a2 2 0 0 0-2-2zm-4.5 9s-.4-.5-.7-.9c1.4-.4 1.9-1.3 1.9-1.3-.4.3-.8.5-1.2.6-.5.2-1 .4-1.5.5-1 .2-1.9.1-2.7 0-.6-.1-1.1-.3-1.5-.5-.2-.1-.5-.2-.7-.4l-.2-.1-.1-.1c-.2-.1-.3-.2-.3-.2s.5.9 1.8 1.3c-.3.4-.7 1-.7 1-2.4-.1-3.3-1.6-3.3-1.6 0-3.4 1.5-6.1 1.5-6.1C10.3 4.5 11.7 4 11.7 4l.1.2c-1.9.5-2.7 1.3-2.7 1.3s.2-.1.6-.3c1-.4 1.9-.6 2.2-.6l.3-.1c.6-.1 1.3-.1 2-.1.9.1 1.9.3 2.9.8 0 0-.8-.8-2.6-1.3l.2-.2s1.4-.1 2.9 1.1c0 0 1.5 2.7 1.5 6.1 0 0-.9 1.5-3.3 1.6z" fill="currentColor"/>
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

  useEffect(() => {
    if (!showPulses) return;

    const interval = setInterval(() => {
      // Random clip and platform
      const clipIndex = Math.floor(Math.random() * clips.length);
      const platformIndex = Math.floor(Math.random() * platforms.length);
      
      const newPulse = { clipIndex, platformIndex, id: pulseCounter };
      setActivePulses(prev => [...prev, newPulse]);
      setPulseCounter(prev => prev + 1);

      // Remove pulse after animation completes
      setTimeout(() => {
        setActivePulses(prev => prev.filter(p => p.id !== newPulse.id));
      }, 1500);
    }, 800);

    return () => clearInterval(interval);
  }, [showPulses, clips.length, pulseCounter]);

  return (
    <div className="max-w-[920px] mx-auto py-4">
      {/* Compact Fan-out visualization - single row layout */}
      <div className="relative flex items-center gap-6">
        {/* Left: 3 Clip cards stacked */}
        <div className="flex-shrink-0 space-y-2">
          {clips.slice(0, 3).map((clip, index) => (
            <CompactClipCard
              key={clip.id}
              clip={clip}
              index={index}
              theme={theme}
            />
          ))}
        </div>

        {/* Center: Short dashed branches */}
        <div className="flex-shrink-0 relative w-12 h-[150px] flex items-center justify-center">
          <svg
            className="w-full h-full"
            viewBox="0 0 48 150"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              <linearGradient id={`lineGradient-${theme}`} x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="currentColor" stopOpacity="0.3" className={`text-${theme}-500`} />
                <stop offset="100%" stopColor="currentColor" stopOpacity="0.6" className={`text-${theme}-500`} />
              </linearGradient>
            </defs>

            {/* Three input lines from clips converging to center */}
            {[0, 1, 2].map((clipIndex) => {
              const y = 25 + clipIndex * 50;
              return (
                <line
                  key={`in-${clipIndex}`}
                  x1="0"
                  y1={y}
                  x2="20"
                  y2="75"
                  stroke={`url(#lineGradient-${theme})`}
                  strokeWidth="1.5"
                  strokeDasharray="3,3"
                />
              );
            })}

            {/* Central node */}
            <circle cx="24" cy="75" r="3" className={`fill-${theme}-500`} />
            <circle cx="24" cy="75" r="6" className={`fill-${theme}-500/20 stroke-${theme}-500/40`} strokeWidth="1" />

            {/* Output line to platform grid */}
            <line
              x1="30"
              y1="75"
              x2="48"
              y2="75"
              stroke={`url(#lineGradient-${theme})`}
              strokeWidth="1.5"
              strokeDasharray="3,3"
            />
          </svg>
        </div>

        {/* Right: 2x4 Platform grid (compact, contained) */}
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="bg-black/40 border border-white/10 rounded-xl p-4"
          >
            {/* Grid: 2 rows × 4 columns */}
            <div className="grid grid-cols-4 gap-2">
              {platforms.map((platform, index) => {
                const Icon = platform.Icon;
                const isPulsing = activePulses.some(p => p.platformIndex === index);

                return (
                  <motion.div
                    key={platform.id}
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
                        animate={{ scale: 1.4, opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className={`absolute inset-0 bg-${theme}-500/40 rounded-lg blur-sm`}
                      />
                    )}

                    <div className={`relative bg-gradient-to-br ${platform.color} border ${
                      isPulsing ? `border-${theme}-500/60` : 'border-white/10'
                    } rounded-lg p-2.5 flex flex-col items-center gap-1 transition-all aspect-square`}>
                      <Icon size={16} className={isPulsing ? `text-${theme}-300` : 'text-white/60'} />
                      <span className={`text-[9px] leading-tight text-center ${
                        isPulsing ? `text-${theme}-300` : 'text-white/40'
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
}

function CompactClipCard({ clip, index, theme }: ClipCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.08 }}
      className="bg-black/40 border border-white/10 rounded-lg p-2 transition-all"
    >
      <div className="flex items-center gap-2">
        {/* Thumbnail */}
        <div className={`w-12 h-12 rounded-md overflow-hidden flex-shrink-0 ${
          clip.thumbnailGradient || 'bg-gradient-to-br from-purple-900/40 to-blue-900/40'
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
          <div className="text-white text-xs mb-0.5 truncate leading-tight">{clip.label}</div>
          <div className={`px-1.5 py-0.5 bg-${theme}-500/10 border border-${theme}-500/20 rounded text-${theme}-400 text-[9px] inline-block`}>
            READY
          </div>
        </div>

        {/* Pulse indicator */}
        <div className={`w-1.5 h-1.5 rounded-full bg-${theme}-400 animate-pulse flex-shrink-0`} />
      </div>
    </motion.div>
  );
}