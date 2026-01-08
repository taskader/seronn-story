import { motion, useMotionValue, useTransform } from 'motion/react';
import { useState, useEffect } from 'react';
import { Radio, Video, Scissors, Eye, Users, Share2 } from 'lucide-react';

interface FlywheelNode {
  id: string;
  label: string;
  icon: any;
  description: string;
}

const nodes: FlywheelNode[] = [
  { id: 'signal', label: 'Market Signal', icon: Radio, description: 'Pre-market monitoring' },
  { id: 'show', label: 'Market Day Show', icon: Video, description: 'Live during market hours' },
  { id: 'clips', label: 'Viral Clips', icon: Scissors, description: 'Post-market extraction' },
  { id: 'viewers', label: 'Viewers', icon: Eye, description: 'Continuous discovery' },
  { id: 'users', label: 'Players', icon: Users, description: 'Daily tournaments' },
  { id: 'advocates', label: 'Advocates', icon: Share2, description: 'Ongoing social loops' }
];

export function FlywheelTeaser() {
  const [dotProgress, setDotProgress] = useState(0);
  const [activeNodeIndex, setActiveNodeIndex] = useState(0);

  // Increased radius significantly (175 → 220) for larger size
  const radius = 220;
  const centerX = 300;
  const centerY = 300;
  
  // Calculate positions for nodes in a circle
  const nodePositions = nodes.map((_, index) => {
    const angle = (index / nodes.length) * 2 * Math.PI - Math.PI / 2; // Start at top
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
      angle: angle
    };
  });

  // Create circular path data for SVG
  const pathData = `M ${centerX} ${centerY - radius} 
    A ${radius} ${radius} 0 1 1 ${centerX - 0.001} ${centerY - radius} Z`;

  // Track dot progress and determine which node is active
  useEffect(() => {
    let animationFrame: number;
    let startTime: number | null = null;
    const duration = 15000; // 15 seconds

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = (elapsed % duration) / duration;
      
      setDotProgress(progress);

      // Calculate which node the dot is closest to
      const currentAngle = progress * 2 * Math.PI - Math.PI / 2;
      let closestIndex = 0;
      let minDistance = Infinity;

      nodePositions.forEach((pos, index) => {
        // Normalize angle difference to [-π, π]
        let diff = currentAngle - pos.angle;
        while (diff > Math.PI) diff -= 2 * Math.PI;
        while (diff < -Math.PI) diff += 2 * Math.PI;
        
        const distance = Math.abs(diff);
        if (distance < minDistance) {
          minDistance = distance;
          closestIndex = index;
        }
      });

      setActiveNodeIndex(closestIndex);
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return (
    <div id="flywheel-diagram" className="relative w-full max-w-6xl mx-auto">
      {/* Outer container: flex for perfect centering */}
      <div className="relative flex items-center justify-center p-8 md:p-12 lg:p-16">
        {/* Increased from max-w-xl to max-w-2xl for larger size */}
        <div className="relative w-full max-w-2xl mx-auto aspect-square flex items-center justify-center">
          <svg 
            viewBox="0 0 600 600" 
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-full"
          >
            {/* Dashed circular path */}
            <path
              d={pathData}
              fill="none"
              stroke="rgba(6, 182, 212, 0.2)"
              strokeWidth="2"
              strokeDasharray="8 8"
            />

            {/* Animated pulse dot */}
            <motion.circle
              r="6"
              fill="#06b6d4"
              filter="url(#glow)"
              animate={{
                offsetDistance: ['0%', '100%'],
              }}
              transition={{
                duration: 15,
                repeat: Infinity,
                ease: 'linear',
              }}
              style={{
                offsetPath: `path("${pathData}")`,
                offsetRotate: '0deg',
              }}
            >
              <animateMotion
                dur="15s"
                repeatCount="indefinite"
                path={pathData}
              />
            </motion.circle>

            {/* Glow filter for the pulse dot */}
            <defs>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>

              {/* Glow filter for active node */}
              <filter id="nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="6" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Nodes positioned within SVG coordinate system */}
            {nodes.map((node, index) => {
              const pos = nodePositions[index];
              const isActive = activeNodeIndex === index;
              
              // Enhanced brightness effect matching timeline (0.8 → 1.2 → 0.8)
              const brightness = isActive ? 1.2 : 0.8;
              const nodeOpacity = isActive ? 1 : 0.4;
              const labelOpacity = isActive ? 1 : 0.3;
              const descriptionOpacity = isActive ? 1 : 0;
              
              return (
                <g key={node.id}>
                  <motion.g
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <motion.g
                      animate={{
                        opacity: nodeOpacity,
                        scale: isActive ? 1.05 : 0.98
                      }}
                      transition={{ duration: 0.4 }}
                      style={{ filter: `brightness(${brightness})` }}
                    >
                      {/* Glow backdrop for active node - matching timeline glow */}
                      {isActive && (
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r="55"
                          fill="rgba(6, 182, 212, 0.15)"
                          initial={{ opacity: 0 }}
                          animate={{ 
                            opacity: [0, 0.8, 0],
                            scale: [0.9, 1.1, 0.9]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                          style={{ filter: 'blur(12px)' }}
                        />
                      )}

                      {/* Outer ring for active node */}
                      {isActive && (
                        <motion.circle
                          cx={pos.x}
                          cy={pos.y}
                          r="50"
                          fill="none"
                          stroke="rgba(6, 182, 212, 0.4)"
                          strokeWidth="1.5"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ 
                            opacity: [0.3, 0.6, 0.3],
                            scale: [0.95, 1.05, 0.95]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                          }}
                        />
                      )}

                      {/* Node circle */}
                      <motion.circle
                        cx={pos.x}
                        cy={pos.y}
                        r="40"
                        fill={isActive ? "rgba(0, 0, 0, 0.8)" : "rgba(0, 0, 0, 0.5)"}
                        stroke={isActive ? "rgba(6, 182, 212, 0.6)" : "rgba(6, 182, 212, 0.2)"}
                        strokeWidth={isActive ? "2.5" : "1.5"}
                        transition={{ duration: 0.4 }}
                      />
                      
                      {/* Icon - render as foreignObject to use React component */}
                      <foreignObject
                        x={pos.x - 14}
                        y={pos.y - 14}
                        width="28"
                        height="28"
                        className="pointer-events-none"
                      >
                        <motion.div 
                          className="flex items-center justify-center w-full h-full"
                          animate={{
                            opacity: isActive ? 1 : 0.5
                          }}
                          transition={{ duration: 0.4 }}
                        >
                          <node.icon 
                            size={28} 
                            className={isActive ? "text-cyan-400" : "text-cyan-400/50"} 
                            strokeWidth={isActive ? 2 : 1.5} 
                          />
                        </motion.div>
                      </foreignObject>

                      {/* Label text - default low opacity, brightens when active */}
                      <motion.text
                        x={pos.x}
                        y={pos.y + 60}
                        textAnchor="middle"
                        className="fill-white"
                        style={{ fontSize: '13px', fontWeight: isActive ? '500' : '400' }}
                        animate={{
                          opacity: labelOpacity
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        {node.label}
                      </motion.text>

                      {/* Description - fades in when active */}
                      <motion.text
                        x={pos.x}
                        y={pos.y + 77}
                        textAnchor="middle"
                        className="fill-white/70"
                        style={{ fontSize: '11px' }}
                        animate={{
                          opacity: descriptionOpacity
                        }}
                        transition={{ duration: 0.4 }}
                      >
                        {node.description}
                      </motion.text>
                    </motion.g>
                  </motion.g>
                </g>
              );
            })}

            {/* Center text */}
            <motion.g
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <text
                x={centerX}
                y={centerY - 8}
                textAnchor="middle"
                className="fill-cyan-400 tracking-wider"
                style={{ fontSize: '12px' }}
              >
                CONTINUOUS
              </text>
              <text
                x={centerX}
                y={centerY + 10}
                textAnchor="middle"
                className="fill-white"
                style={{ fontSize: '18px', fontWeight: '400' }}
              >
                FLYWHEEL
              </text>
            </motion.g>
          </svg>
        </div>
      </div>

      {/* CTA below diagram - outside the stage area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 1 }}
        className="mt-8 text-center"
      >
        <p className="text-white/60 text-sm mb-4">
          Six stages. Zero friction. Self-sustaining growth.
        </p>
        <div className="text-cyan-400 text-xs">
          Explore the full 11-chapter journey in the Vault →
        </div>
      </motion.div>
    </div>
  );
}