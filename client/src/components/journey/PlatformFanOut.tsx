import React, { useState } from 'react';
import { Video } from 'lucide-react';

interface ClipType {
  id: string;
  label: string;
  duration: string;
  platforms: string[];
  color: string;
}

const clips: ClipType[] = [
  {
    id: 'short',
    label: 'Short Form',
    duration: '15-60s',
    platforms: ['TikTok', 'Instagram', 'YouTube'],
    color: 'emerald'
  },
  {
    id: 'long',
    label: 'Long Form',
    duration: '5-15min',
    platforms: ['YouTube', 'X', 'Facebook'],
    color: 'cyan'
  },
  {
    id: 'social',
    label: 'Social Posts',
    duration: 'Clips + Text',
    platforms: ['X', 'Bluesky', 'Reddit', 'Discord'],
    color: 'purple'
  }
];

const platforms = [
  { name: 'X', icon: '𝕏', clipTypes: ['long', 'social'] },
  { name: 'Bluesky', icon: '☁️', clipTypes: ['social'] },
  { name: 'Instagram', icon: '📷', clipTypes: ['short'] },
  { name: 'Facebook', icon: '👥', clipTypes: ['long'] },
  { name: 'Reddit', icon: '🔴', clipTypes: ['social'] },
  { name: 'Discord', icon: '💬', clipTypes: ['social'] },
  { name: 'YouTube', icon: '▶️', clipTypes: ['short', 'long'] },
  { name: 'TikTok', icon: '🎵', clipTypes: ['short'] }
];

/**
 * PlatformFanOut - Interactive distribution visualization
 * Shows how clips are distributed to different platforms
 */
export function PlatformFanOut() {
  const [hoveredPlatform, setHoveredPlatform] = useState<string | null>(null);
  const [hoveredClip, setHoveredClip] = useState<string | null>(null);

  // Determine which clips to highlight based on hovered platform
  const getHighlightedClips = () => {
    if (!hoveredPlatform) return [];
    const platform = platforms.find(p => p.name === hoveredPlatform);
    return platform?.clipTypes || [];
  };

  // Determine which platforms to highlight based on hovered clip
  const getHighlightedPlatforms = () => {
    if (!hoveredClip) return [];
    const clip = clips.find(c => c.id === hoveredClip);
    return clip?.platforms || [];
  };

  const highlightedClips = getHighlightedClips();
  const highlightedPlatforms = getHighlightedPlatforms();

  const getClipColor = (color: string) => {
    const colors = {
      emerald: {
        bg: 'bg-emerald-500/10',
        border: 'border-emerald-500/30',
        activeBorder: 'border-emerald-400',
        activeBg: 'bg-emerald-500/20',
        text: 'text-emerald-400'
      },
      cyan: {
        bg: 'bg-cyan-500/10',
        border: 'border-cyan-500/30',
        activeBorder: 'border-cyan-400',
        activeBg: 'bg-cyan-500/20',
        text: 'text-cyan-400'
      },
      purple: {
        bg: 'bg-purple-500/10',
        border: 'border-purple-500/30',
        activeBorder: 'border-purple-400',
        activeBg: 'bg-purple-500/20',
        text: 'text-purple-400'
      }
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[200px_1fr_280px] gap-6 items-center">
      {/* LEFT: Clip Cards Stack */}
      <div className="space-y-3">
        {clips.map((clip, index) => {
          const isHighlighted = highlightedClips.includes(clip.id) || hoveredClip === clip.id;
          const colors = getClipColor(clip.color);
          
          return (
            <div
              key={clip.id}
              className={`relative border-2 rounded-lg p-3 transition-all cursor-pointer ${
                isHighlighted
                  ? `${colors.activeBorder} ${colors.activeBg}`
                  : `${colors.border} ${colors.bg}`
              }`}
              onMouseEnter={() => setHoveredClip(clip.id)}
              onMouseLeave={() => setHoveredClip(null)}
            >
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-6 h-6 ${colors.bg} border ${colors.border} rounded flex items-center justify-center flex-shrink-0`}>
                  <Video size={12} className={colors.text} />
                </div>
                <div className={`text-sm font-medium ${colors.text}`}>{clip.label}</div>
              </div>
              <div className="text-white/60 text-xs">{clip.duration}</div>
              
              {/* Connection Point - Hidden on mobile */}
              <div className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-full w-3 h-0.5 transition-all hidden lg:block ${
                isHighlighted ? colors.activeBorder.replace('border-', 'bg-') : 'bg-white/20'
              }`} />
            </div>
          );
        })}
      </div>

      {/* CENTER: Connector Branches - Hidden on mobile */}
      <div className="relative h-full items-center justify-center hidden lg:flex">
        <svg className="w-full h-full" style={{ minHeight: '180px' }}>
          {/* Draw paths from each clip to center, then fan out to platforms */}
          {clips.map((clip, clipIndex) => {
            const isClipHighlighted = highlightedClips.includes(clip.id) || hoveredClip === clip.id;
            const colors = getClipColor(clip.color);
            const activeColor = colors.text.replace('text-', '');
            
            // Calculate Y position for each clip (evenly distributed)
            const clipY = (clipIndex + 1) * (180 / (clips.length + 1));
            const centerX = 50;
            
            // Draw line from clip to center
            return (
              <g key={clip.id}>
                <line
                  x1="0%"
                  y1={clipY}
                  x2={`${centerX}%`}
                  y2="50%"
                  stroke={isClipHighlighted ? `var(--color-${activeColor})` : 'rgba(255,255,255,0.2)'}
                  strokeWidth={isClipHighlighted ? "2" : "1"}
                  strokeDasharray="4 4"
                  className="transition-all"
                />
              </g>
            );
          })}
          
          {/* Fan out lines to platforms */}
          {platforms.map((platform, platformIndex) => {
            const isPlatformHighlighted = highlightedPlatforms.includes(platform.name) || hoveredPlatform === platform.name;
            
            // Find which clip this platform belongs to
            const relatedClip = clips.find(c => platform.clipTypes.includes(c.id));
            const colors = relatedClip ? getClipColor(relatedClip.color) : null;
            const activeColor = colors ? colors.text.replace('text-', '') : 'white';
            
            // Calculate Y position for each platform (2x4 grid)
            const row = Math.floor(platformIndex / 4);
            const platformY = row === 0 ? 35 : 65;
            const centerX = 50;
            
            return (
              <line
                key={platform.name}
                x1={`${centerX}%`}
                y1="50%"
                x2="100%"
                y2={platformY}
                stroke={isPlatformHighlighted && colors ? `var(--color-${activeColor})` : 'rgba(255,255,255,0.2)'}
                strokeWidth={isPlatformHighlighted ? "2" : "1"}
                strokeDasharray="4 4"
                className="transition-all"
              />
            );
          })}
        </svg>
      </div>

      {/* RIGHT: Platform Grid - Responsive */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {platforms.map((platform) => {
          const isPlatformHighlighted = highlightedPlatforms.includes(platform.name) || hoveredPlatform === platform.name;
          
          return (
            <div
              key={platform.name}
              className={`border-2 rounded-lg p-2 text-center transition-all cursor-pointer ${
                isPlatformHighlighted
                  ? 'border-emerald-400 bg-emerald-500/20'
                  : 'border-emerald-500/30 bg-emerald-500/10 hover:border-emerald-500/50'
              }`}
              onMouseEnter={() => setHoveredPlatform(platform.name)}
              onMouseLeave={() => setHoveredPlatform(null)}
            >
              <div className="text-xl mb-1">{platform.icon}</div>
              <div className="text-white/80 text-[10px] leading-tight">{platform.name}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}