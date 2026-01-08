import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef, ReactNode } from 'react';

/**
 * NarrativeTimeline - Master Timeline Component
 * 
 * PROTOTYPE RULES (Applied consistently across all timelines):
 * 
 * 1. SCROLL-DRIVEN REVEAL
 *    - Nodes fade in as they enter viewport
 *    - Smooth scroll progress tracking
 *    - Viewport margin: -80px for early trigger (optimized for desktop)
 * 
 * 2. ACTIVE NODE BEHAVIOR
 *    - Brightens: filter brightness(0.8 → 1.2 → 0.8)
 *    - Scales: transform scale(0.98 → 1.02 → 0.98)
 *    - Glows: backdrop blur with 0 → 0.8 → 0 opacity
 *    - Smooth transitions between states
 * 
 * 3. DASHED CONNECTOR
 *    - Draws from spine to node with scaleX animation
 *    - Dashed pattern: 4px gap, 4px dash
 *    - Theme-colored gradient (from theme-500/60 to transparent)
 *    - 0.5s duration with 0.2s delay
 * 
 * 4. TRAVELING GLOWING DOT
 *    - Follows scroll progress along spine
 *    - Core: 3px circle with theme color
 *    - Outer glow: pulsing ring (scale 1 → 1.5 → 1)
 *    - Ping animation for extra visibility
 * 
 * 5. NO OVERLAPS
 *    - Nodes spaced with space-y-16 (4rem / 64px) - tightened for faster scanning
 *    - Max width: 32rem (512px) per node - reduced for density
 *    - Alternating left/right layout
 *    - Min height: 280px for efficient vertical space usage
 * 
 * 6. ICONS IN CONTAINERS
 *    - Always inside 12×12 rounded square - reduced scale
 *    - Gradient background with border
 *    - Icon size: 24px, strokeWidth: 1.5
 * 
 * 7. TEXT LIMITS
 *    - Label: Single line (text-lg) - reduced for density
 *    - Description: Max 2 lines (line-clamp-2)
 *    - Metadata: Optional single line (text-xs tracking-wider)
 * 
 * THEME COLORS:
 * - cyan: Conversion, Distribution (default)
 * - purple: Content creation, Journey
 * - green: Growth, Success states
 * - amber: Economics, Savings
 * - orange: Economics, Savings (alternative)
 * - red: Live broadcast, Alerts
 */

export interface TimelineNode {
  id: string;
  label: string;
  icon: any;
  visual?: ReactNode;
  metadata?: string;
  description?: string;
}

interface NarrativeTimelineProps {
  nodes: TimelineNode[];
  theme?: 'cyan' | 'purple' | 'green' | 'amber' | 'orange' | 'red';
}

export function NarrativeTimeline({ 
  nodes,
  theme = 'cyan'
}: NarrativeTimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Calculate pulse dot position along the spine
  const pulseY = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', '100%']
  );

  return (
    <div ref={containerRef} className="relative py-32">
      {/* Center spine */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px -translate-x-1/2">
        {/* Dashed background line */}
        <div 
          className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-white/20"
          style={{
            maskImage: 'repeating-linear-gradient(0deg, transparent, transparent 8px, black 8px, black 16px)',
            WebkitMaskImage: 'repeating-linear-gradient(0deg, transparent, transparent 8px, black 8px, black 16px)'
          }}
        />
        
        {/* Progress line (filled portion) */}
        <motion.div 
          className={`absolute top-0 left-0 w-full bg-gradient-to-b from-${theme}-500 to-${theme}-400`}
          style={{ 
            height: pulseY,
            maskImage: 'repeating-linear-gradient(0deg, transparent, transparent 8px, black 8px, black 16px)',
            WebkitMaskImage: 'repeating-linear-gradient(0deg, transparent, transparent 8px, black 8px, black 16px)'
          }}
        />

        {/* Traveling pulse dot */}
        <motion.div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ top: pulseY }}
        >
          {/* Outer glow ring */}
          <motion.div
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.6, 0, 0.6]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeOut"
            }}
            className={`absolute inset-0 w-6 h-6 -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rounded-full bg-${theme}-500/40 blur-sm`}
          />
          
          {/* Core dot */}
          <div className={`relative w-3 h-3 rounded-full bg-${theme}-400 shadow-lg shadow-${theme}-500/60`}>
            <div className={`absolute inset-0 rounded-full bg-${theme}-300 animate-ping opacity-75`} />
          </div>
        </motion.div>
      </div>

      {/* Timeline nodes */}
      <div className="relative space-y-16">
        {nodes.map((node, index) => {
          const isLeft = index % 2 === 0;
          const Icon = node.icon;
          
          // Calculate when this node should be "active" based on scroll progress
          const nodeStart = index / nodes.length;
          const nodeEnd = (index + 1) / nodes.length;
          
          return (
            <TimelineNodeItem
              key={node.id}
              node={node}
              isLeft={isLeft}
              Icon={Icon}
              scrollProgress={scrollYProgress}
              nodeStart={nodeStart}
              nodeEnd={nodeEnd}
              theme={theme}
            />
          );
        })}
      </div>
    </div>
  );
}

interface TimelineNodeItemProps {
  node: TimelineNode;
  isLeft: boolean;
  Icon: any;
  scrollProgress: any;
  nodeStart: number;
  nodeEnd: number;
  theme: string;
}

function TimelineNodeItem({ 
  node, 
  isLeft, 
  Icon, 
  scrollProgress, 
  nodeStart, 
  nodeEnd,
  theme 
}: TimelineNodeItemProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress: nodeScrollProgress } = useScroll({
    target: nodeRef,
    offset: ["start center", "end center"]
  });

  // Active state: when scroll is in range of this node
  const opacity = useTransform(
    nodeScrollProgress,
    [0, 0.5, 1],
    [0.4, 1, 0.4]
  );

  const scale = useTransform(
    nodeScrollProgress,
    [0, 0.5, 1],
    [0.98, 1.02, 0.98]
  );

  const brightness = useTransform(
    nodeScrollProgress,
    [0, 0.5, 1],
    [0.8, 1.2, 0.8]
  );

  const glowOpacity = useTransform(
    nodeScrollProgress,
    [0, 0.5, 1],
    [0, 0.8, 0]
  );

  return (
    <div 
      ref={nodeRef}
      className={`relative flex items-center justify-center`}
    >
      {/* Connector line from spine to node */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className={`absolute ${isLeft ? 'right-1/2 origin-right' : 'left-1/2 origin-left'} top-1/2 w-16 h-px`}
      >
        <div 
          className={`w-full h-full bg-gradient-to-${isLeft ? 'l' : 'r'} from-${theme}-500/60 to-transparent`}
          style={{
            maskImage: 'repeating-linear-gradient(90deg, transparent, transparent 4px, black 4px, black 8px)',
            WebkitMaskImage: 'repeating-linear-gradient(90deg, transparent, transparent 4px, black 4px, black 8px)'
          }}
        />
      </motion.div>

      {/* Node card */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className={`relative ${isLeft ? 'mr-auto pr-20' : 'ml-auto pl-20'} w-full max-w-lg`}
        style={{ 
          opacity,
          scale
        }}
      >
        {/* Glow effect (only visible when active) */}
        <motion.div
          className={`absolute inset-0 bg-gradient-to-br from-${theme}-500/20 to-${theme}-600/20 rounded-2xl blur-xl -z-10`}
          style={{ opacity: glowOpacity }}
        />

        <motion.div 
          className={`relative bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-6 hover:border-${theme}-500/30 transition-colors`}
          style={{ filter: `brightness(${brightness})` }}
        >
          {/* Icon and label header */}
          <div className="flex items-center gap-4 mb-4">
            {/* Icon circle */}
            <div className={`flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-${theme}-500/20 to-${theme}-600/20 border border-${theme}-500/30 flex items-center justify-center`}>
              <Icon size={24} className={`text-${theme}-400`} strokeWidth={1.5} />
            </div>

            {/* Label */}
            <div className="flex-1">
              {node.metadata && (
                <div className={`text-${theme}-400 text-xs tracking-wider mb-1.5`}>
                  {node.metadata}
                </div>
              )}
              <h3 className="text-white text-lg leading-tight">{node.label}</h3>
            </div>
          </div>

          {/* Micro visual */}
          {node.visual && (
            <div className="mb-4 bg-gradient-to-br from-white/5 to-white/0 border border-white/10 rounded-xl p-4">
              {node.visual}
            </div>
          )}

          {/* Description - Limited to one short line */}
          {node.description && (
            <p className="text-white/60 text-sm leading-relaxed line-clamp-2">
              {node.description}
            </p>
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}