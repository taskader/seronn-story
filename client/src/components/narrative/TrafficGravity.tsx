import { motion, useAnimation } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { User, Users, Eye, TrendingUp, Trophy, Zap, ChevronRight, Clock } from 'lucide-react';

export interface ViewerIcon {
  id: string;
  source: string;
  color?: string;
  delay?: number;
}

interface TrafficGravityProps {
  viewers?: ViewerIcon[];
  title?: string;
  subtitle?: string;
  theme?: 'cyan' | 'purple' | 'green' | 'amber';
  showPulses?: boolean;
  dashboardTitle?: string;
}

const defaultViewers: ViewerIcon[] = [
  { id: 'v1', source: 'YouTube', color: 'from-red-500 to-red-600', delay: 0 },
  { id: 'v2', source: 'TikTok', color: 'from-pink-500 to-purple-600', delay: 0.2 },
  { id: 'v3', source: 'Instagram', color: 'from-purple-500 to-pink-600', delay: 0.4 },
  { id: 'v4', source: 'X (Twitter)', color: 'from-blue-400 to-blue-500', delay: 0.6 },
  { id: 'v5', source: 'Reddit', color: 'from-orange-500 to-orange-600', delay: 0.8 },
  { id: 'v6', source: 'Discord', color: 'from-indigo-500 to-indigo-600', delay: 1.0 },
];

export function TrafficGravity({
  viewers = defaultViewers,
  title = "Traffic Gravity Effect",
  subtitle = "Viewers pulled from content into active gameplay",
  theme = 'cyan',
  showPulses = true,
  dashboardTitle = "Daily Tournament"
}: TrafficGravityProps) {
  const [inView, setInView] = useState(false);
  const [activePulses, setActivePulses] = useState<{ id: number, viewerIndex: number }[]>([]);
  const [pulseCounter, setPulseCounter] = useState(0);
  const [hoveredViewerIndex, setHoveredViewerIndex] = useState<number | null>(null);

  useEffect(() => {
    if (!inView || !showPulses) return;

    const interval = setInterval(() => {
      const viewerIndex = Math.floor(Math.random() * viewers.length);
      const newPulse = { id: pulseCounter, viewerIndex };

      setActivePulses(prev => [...prev, newPulse]);
      setPulseCounter(prev => prev + 1);

      setTimeout(() => {
        setActivePulses(prev => prev.filter(p => p.id !== newPulse.id));
      }, 2500);
    }, 1000);

    return () => clearInterval(interval);
  }, [inView, showPulses, viewers.length, pulseCounter]);

  return (
    <div className="max-w-[1200px] mx-auto min-h-[280px] md:min-h-[320px] p-4 md:p-5 lg:p-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-6 md:mb-8"
      >
        <div className="flex items-center gap-3 md:gap-4 mb-2">
          <div className={`p-2 bg-${theme}-500/10 border border-${theme}-500/20 rounded-lg`}>
            <TrendingUp size={16} className={`text-${theme}-400`} />
          </div>
          <div>
            <h3 className="text-white text-lg leading-snug tracking-tight">{title}</h3>
            <p className="text-white/60 text-sm leading-snug tracking-tight">{subtitle}</p>
          </div>
        </div>
      </motion.div>

      {/* Gravity visualization */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        onViewportEnter={() => setInView(true)}
        className="relative min-h-[400px] md:min-h-[500px] bg-black/40 backdrop-blur-sm border border-white/10 rounded-2xl p-4 md:p-6 lg:p-8 overflow-hidden"
      >
        {/* Background grid */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
          backgroundSize: '32px 32px'
        }} />

        <div className="relative grid grid-cols-[1fr_auto_1fr] gap-12 items-center">
          {/* Left: Platform pills in a clean container */}
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <div className="text-white/60 text-sm mb-4 leading-snug tracking-tight">Traffic Sources</div>
            <div className="flex flex-wrap gap-3">
              {viewers.map((viewer, index) => (
                <ViewerPill
                  key={viewer.id}
                  viewer={viewer}
                  index={index}
                  theme={theme}
                  inView={inView}
                />
              ))}
            </div>
          </div>

          {/* Center: Connection paths with SVG */}
          <div className="relative w-32 h-full min-h-[400px]">
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox="0 0 128 400"
              preserveAspectRatio="none"
            >
              <defs>
                {/* Dashed line pattern */}
                <pattern id="traffic-dashes" patternUnits="userSpaceOnUse" width="10" height="2">
                  <line x1="0" y1="1" x2="6" y2="1" stroke="currentColor" strokeWidth="1.5" className={`text-${theme}-500/40`} />
                </pattern>

                {/* Gradient for glow */}
                <radialGradient id="pulseGlow">
                  <stop offset="0%" stopColor="currentColor" stopOpacity="1" />
                  <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
                </radialGradient>
              </defs>

              {/* Curved paths from each viewer to dashboard */}
              {viewers.map((viewer, index) => {
                const startY = 33 + index * 67;
                const endY = 200;
                const curve = 40;

                return (
                  <g key={`path-${viewer.id}`}>
                    {/* Dashed path */}
                    <motion.path
                      d={`M 0 ${startY} Q ${curve} ${startY} 64 ${(startY + endY) / 2} T 128 ${endY}`}
                      fill="none"
                      stroke="url(#traffic-dashes)"
                      strokeWidth="2"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={inView ? { pathLength: 1, opacity: 1 } : {}}
                      transition={{ duration: 1.5, delay: viewer.delay }}
                    />

                    {/* Animated pulses */}
                    {activePulses
                      .filter(p => p.viewerIndex === index)
                      .map(pulse => (
                        <g key={pulse.id}>
                          {/* Pulse glow */}
                          <motion.circle
                            r="8"
                            className={`fill-${theme}-400/20`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 0] }}
                            transition={{ duration: 2.5 }}
                          >
                            <animateMotion dur="2.5s" repeatCount="1">
                              <mpath href={`#viewerPath${index}`} />
                            </animateMotion>
                          </motion.circle>

                          {/* Pulse dot */}
                          <motion.circle
                            r="3"
                            className={`fill-${theme}-400`}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: [0, 1, 1, 0] }}
                            transition={{ duration: 2.5, times: [0, 0.1, 0.9, 1] }}
                          >
                            <animateMotion dur="2.5s" repeatCount="1">
                              <mpath href={`#viewerPath${index}`} />
                            </animateMotion>
                          </motion.circle>
                        </g>
                      ))
                    }

                    {/* Hidden path for animation */}
                    <path
                      id={`viewerPath${index}`}
                      d={`M 0 ${startY} Q ${curve} ${startY} 64 ${(startY + endY) / 2} T 128 ${endY}`}
                      fill="none"
                      opacity="0"
                    />
                  </g>
                );
              })}

              {/* Central gravity point */}
              <motion.circle
                cx="128"
                cy="200"
                r="6"
                className={`fill-${theme}-500`}
                initial={{ scale: 0 }}
                animate={inView ? { scale: [0, 1.2, 1] } : {}}
                transition={{ duration: 0.6, delay: 1.5 }}
              />
              <motion.circle
                cx="128"
                cy="200"
                r="12"
                className={`fill-${theme}-500/20`}
                initial={{ scale: 0 }}
                animate={inView ? {
                  scale: [0, 1.2, 1],
                  opacity: [0, 0.6, 0.3]
                } : {}}
                transition={{ duration: 0.6, delay: 1.5 }}
              />
            </svg>
          </div>

          {/* Right: Dashboard card */}
          <DashboardCard
            theme={theme}
            inView={inView}
            title={dashboardTitle}
          />
        </div>

        {/* Magnetic field visualization (subtle radial gradient) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={inView ? { opacity: 0.15, scale: 1 } : {}}
          transition={{ duration: 2, delay: 1 }}
          className="absolute top-1/2 right-[20%] -translate-y-1/2 w-96 h-96 pointer-events-none"
          style={{
            background: `radial-gradient(circle, var(--tw-gradient-stops))`,
            backgroundImage: `radial-gradient(circle, rgba(6, 182, 212, 0.2) 0%, transparent 70%)`
          }}
        />

        {/* Stats overlay */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 2 }}
          className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs"
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Eye size={12} className={`text-${theme}-400`} />
              <span className="text-white/60">Content views</span>
            </div>
            <ChevronRight size={12} className="text-white/30" />
            <div className="flex items-center gap-2">
              <Users size={12} className={`text-${theme}-400`} />
              <span className="text-white/60">Active players</span>
            </div>
          </div>
          <div className={`text-${theme}-400`}>
            3.2% conversion rate
          </div>
        </motion.div>
      </motion.div>

      {/* Description */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5 }}
        className="mt-6 text-center"
      >
        <p className="text-white/60 text-sm max-w-2xl mx-auto">
          Every clip view becomes a potential player. Content creates awareness,
          tournament dashboard converts curiosity into engagement.
        </p>
      </motion.div>
    </div>
  );
}

interface ViewerPillProps {
  viewer: ViewerIcon;
  index: number;
  theme: string;
  inView: boolean;
}

function ViewerPill({ viewer, index, theme, inView }: ViewerPillProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={inView ? {
        opacity: 1,
        scale: 1,
      } : {}}
      transition={{
        duration: 0.4,
        delay: viewer.delay,
      }}
      whileHover={{ scale: 1.05 }}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-br ${viewer.color || 'from-cyan-500/10 to-cyan-600/10'} border border-white/10`}
    >
      {/* Platform indicator dot */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [1, 0.6, 1] }}
        transition={{ duration: 2, repeat: Infinity, delay: viewer.delay }}
        className={`w-2 h-2 rounded-full bg-${theme}-400`}
      />

      {/* Platform name */}
      <span className="text-white text-xs leading-snug tracking-tight">{viewer.source}</span>
    </motion.div>
  );
}

interface DashboardCardProps {
  theme: string;
  inView: boolean;
  title: string;
}

function DashboardCard({ theme, inView, title }: DashboardCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40, scale: 0.95 }}
      animate={inView ? { opacity: 1, x: 0, scale: 1 } : {}}
      transition={{ duration: 0.8, delay: 1.2 }}
      className="relative bg-gradient-to-br from-black/90 to-black/60 backdrop-blur-xl border border-white/20 rounded-2xl p-6 shadow-2xl w-full max-w-sm"
    >
      {/* Glow effect */}
      <motion.div
        animate={inView ? {
          opacity: [0.3, 0.6, 0.3],
          scale: [1, 1.05, 1]
        } : {}}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`absolute -inset-[1px] bg-gradient-to-br from-${theme}-500/30 to-${theme}-600/30 rounded-2xl blur-xl -z-10`}
      />

      {/* Header */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className={`w-2 h-2 rounded-full bg-${theme}-400 animate-pulse`} />
          <span className="text-white/60 text-xs tracking-wider">LIVE TOURNAMENT</span>
        </div>
        <div className="flex items-center gap-1 text-white/60 text-xs">
          <Clock size={12} />
          <span>6h 23m</span>
        </div>
      </div>

      {/* Title */}
      <div className="mb-4">
        <h4 className="text-white mb-1">{title}</h4>
        <p className="text-white/60 text-sm">June 14, 2025 • Market Hours</p>
      </div>

      {/* Prize pool */}
      <div className="mb-4 p-3 bg-gradient-to-br from-amber-500/10 to-amber-600/10 border border-amber-500/20 rounded-lg">
        <div className="flex items-center justify-between mb-1">
          <span className="text-white/60 text-xs">Prize Pool</span>
          <Trophy size={14} className="text-amber-400" />
        </div>
        <div className="text-amber-400 text-xl">$10,000</div>
        <div className="text-white/40 text-xs mt-1">1,247 players competing</div>
      </div>

      {/* Live stats */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-white/5 border border-white/10 rounded-lg p-2">
          <div className="text-white/40 text-xs mb-1">Active Players</div>
          <div className={`text-${theme}-400 text-lg flex items-center gap-1`}>
            <Users size={14} />
            <span>847</span>
          </div>
        </div>
        <div className="bg-white/5 border border-white/10 rounded-lg p-2">
          <div className="text-white/40 text-xs mb-1">Avg. Portfolio</div>
          <div className="text-green-400 text-lg">
            +12.4%
          </div>
        </div>
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`w-full bg-gradient-to-r from-${theme}-500 to-${theme}-600 text-white rounded-lg py-3 flex items-center justify-center gap-2 shadow-lg shadow-${theme}-500/20`}
      >
        <Zap size={16} />
        <span>Join Tournament</span>
      </motion.button>

      {/* Particle effects */}
      {inView && (
        <>
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
              animate={{
                opacity: [0, 1, 0],
                scale: [0, 1, 0],
                x: [0, (Math.random() - 0.5) * 100],
                y: [0, (Math.random() - 0.5) * 100]
              }}
              transition={{
                duration: 2,
                delay: 1.5 + i * 0.2,
                repeat: Infinity,
                repeatDelay: 3
              }}
              className={`absolute w-1 h-1 rounded-full bg-${theme}-400`}
              style={{
                left: '50%',
                top: '50%',
              }}
            />
          ))}
        </>
      )}
    </motion.div>
  );
}