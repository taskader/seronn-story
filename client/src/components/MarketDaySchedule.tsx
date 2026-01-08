import { motion } from 'framer-motion';
import { Sun, Radio, Scissors, Share2, Moon, Clock } from 'lucide-react';

interface ScheduleSegment {
  id: string;
  label: string;
  time: string;
  duration: string;
  icon: any;
  color: string;
  description: string;
  isContinuous?: boolean;
}

const scheduleSegments: ScheduleSegment[] = [
  {
    id: 'pre-market',
    label: 'Pre-market Show',
    time: '9:00 AM',
    duration: '20 min',
    icon: Sun,
    color: 'cyan',
    description: 'AI-generated market preview'
  },
  {
    id: 'live-broadcast',
    label: 'Live Tournament',
    time: '9:30 AM',
    duration: '6.5 hrs',
    icon: Radio,
    color: 'purple',
    description: 'Auto director + AI commentators'
  },
  {
    id: 'shorts',
    label: 'Shorts & Clips',
    time: 'Ongoing',
    duration: '~25/day',
    icon: Scissors,
    color: 'orange',
    description: 'Auto-extracted highlights',
    isContinuous: true
  },
  {
    id: 'social',
    label: 'Social Updates',
    time: 'Ongoing',
    duration: '~40/day',
    icon: Share2,
    color: 'pink',
    description: 'Twitter, Discord, alerts',
    isContinuous: true
  },
  {
    id: 'post-market',
    label: 'Post-market Recap',
    time: '4:00 PM',
    duration: '25 min',
    icon: Moon,
    color: 'green',
    description: 'AI-generated analysis'
  }
];

export function MarketDaySchedule() {
  return (
    <div className="space-y-6">
      {/* Timeline Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-3">
          <Clock size={12} />
          <span>MARKET DAY SCHEDULE</span>
        </div>
        <h3 className="text-white text-xl mb-2">Multi-format content every trading day</h3>
        <p className="text-white/60 text-sm">5 content products running on market schedule</p>
      </div>

      {/* Schedule Timeline */}
      <div className="grid md:grid-cols-5 gap-4">
        {scheduleSegments.map((segment, index) => {
          const Icon = segment.icon;
          const isContinuous = segment.isContinuous;
          
          return (
            <motion.div
              key={segment.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className={`relative bg-${segment.color}-500/10 border border-${segment.color}-500/20 rounded-xl overflow-hidden`}
            >
              {/* Animated Progress Fill */}
              {!isContinuous ? (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r from-${segment.color}-500/20 to-transparent`}
                  initial={{ x: '-100%' }}
                  animate={{ x: '100%' }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    repeatDelay: 2,
                    ease: 'easeInOut'
                  }}
                />
              ) : (
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-r from-${segment.color}-500/10 via-${segment.color}-500/20 to-${segment.color}-500/10`}
                  animate={{
                    backgroundPosition: ['0% 0%', '100% 0%'],
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: 'linear'
                  }}
                  style={{
                    backgroundSize: '200% 100%'
                  }}
                />
              )}

              {/* Content */}
              <div className="relative p-6">
                {/* Icon & Time */}
                <div className="flex items-start justify-between mb-3">
                  <div className={`p-2 bg-${segment.color}-500/20 border border-${segment.color}-500/30 rounded-lg`}>
                    <Icon size={18} className={`text-${segment.color}-400`} />
                  </div>
                  {isContinuous && (
                    <div className="flex items-center gap-1">
                      <motion.div
                        className={`w-1.5 h-1.5 rounded-full bg-${segment.color}-400`}
                        animate={{
                          opacity: [1, 0.3, 1],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeInOut'
                        }}
                      />
                      <span className={`text-${segment.color}-400 text-[10px] tracking-wider`}>LIVE</span>
                    </div>
                  )}
                </div>

                {/* Label */}
                <div className={`text-${segment.color}-400 text-xs tracking-wider mb-2`}>
                  {segment.label.toUpperCase()}
                </div>

                {/* Time & Duration */}
                <div className="text-white text-lg mb-1">
                  {segment.duration}
                </div>
                <div className="text-white/40 text-xs mb-3">
                  {segment.time}
                </div>

                {/* Description */}
                <div className="text-white/60 text-xs">
                  {segment.description}
                </div>

                {/* Continuous Indicator */}
                {isContinuous && (
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <div className={`text-${segment.color}-400/80 text-[10px] tracking-wider`}>
                      CONTINUOUS OUTPUT
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Summary Stats */}
      <div className="flex items-center justify-center gap-8 text-sm pt-4">
        <div className="text-center">
          <div className="text-white/40 text-xs mb-1">Total Daily Minutes</div>
          <div className="text-cyan-400">~435 min</div>
        </div>
        <div className="w-px h-8 bg-white/10" />
        <div className="text-center">
          <div className="text-white/40 text-xs mb-1">Content Products</div>
          <div className="text-purple-400">5 formats</div>
        </div>
        <div className="w-px h-8 bg-white/10" />
        <div className="text-center">
          <div className="text-white/40 text-xs mb-1">Trading Days/Year</div>
          <div className="text-green-400">~252 days</div>
        </div>
      </div>
    </div>
  );
}
