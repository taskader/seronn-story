import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface WaterfallBar {
  label: string;
  value: number;
  type: 'start' | 'decrease' | 'end';
  color: string;
}

export function WaterfallChart() {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setAnimate(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const traditionalCost = 3800000;
  const dayradeCost = 1600000;
  const savings = traditionalCost - dayradeCost;

  const data: WaterfallBar[] = [
    { label: 'Traditional Team', value: traditionalCost, type: 'start', color: 'red' },
    { label: 'Cost Savings', value: -savings, type: 'decrease', color: 'cyan' },
    { label: 'Dayrade V2', value: dayradeCost, type: 'end', color: 'cyan' },
  ];

  const maxValue = Math.max(...data.map(d => Math.abs(d.value)));
  const chartHeight = 300;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
      <div className="text-center mb-8">
        <div className="text-cyan-400 text-xs tracking-wider mb-2">COST WATERFALL</div>
        <div className="text-white text-lg">Annual Operating Cost Comparison</div>
      </div>

      {/* Chart */}
      <div className="relative" style={{ height: chartHeight + 80 }}>
        <div className="absolute inset-0 flex items-end justify-around gap-4 px-4">
          {data.map((item, index) => {
            const barHeight = (Math.abs(item.value) / maxValue) * chartHeight;
            const isDecrease = item.type === 'decrease';
            
            return (
              <div key={item.label} className="flex-1 flex flex-col items-center justify-end" style={{ height: chartHeight + 60 }}>
                {/* Value label on top */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: animate ? 1 : 0, y: animate ? 0 : 10 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.3 }}
                  className={`mb-2 ${
                    item.color === 'red' ? 'text-red-400' : 'text-cyan-400'
                  } text-sm whitespace-nowrap`}
                >
                  {isDecrease ? '-' : ''}${(Math.abs(item.value) / 1000000).toFixed(1)}M
                </motion.div>

                {/* Bar */}
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: animate ? barHeight : 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2, ease: 'easeOut' }}
                  className={`w-full rounded-t-lg relative ${
                    item.color === 'red'
                      ? 'bg-gradient-to-t from-red-500/60 to-red-400/40 border border-red-500/30'
                      : isDecrease
                      ? 'bg-gradient-to-t from-cyan-500/40 to-cyan-400/20 border border-cyan-500/20 opacity-70'
                      : 'bg-gradient-to-t from-cyan-500/60 to-cyan-400/40 border border-cyan-500/30'
                  }`}
                >
                  {/* Glow effect */}
                  <div className={`absolute inset-0 ${
                    item.color === 'red' ? 'bg-red-500/20' : 'bg-cyan-500/20'
                  } blur-xl -z-10`} />
                  
                  {/* Pattern overlay */}
                  {isDecrease && (
                    <div className="absolute inset-0 opacity-30" style={{
                      backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)'
                    }} />
                  )}
                </motion.div>

                {/* Label */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: animate ? 1 : 0 }}
                  transition={{ duration: 0.5, delay: index * 0.2 + 0.5 }}
                  className="text-white/60 text-xs mt-3 text-center"
                >
                  {item.label}
                </motion.div>
              </div>
            );
          })}
        </div>

        {/* Baseline */}
        <div className="absolute bottom-16 left-0 right-0 h-px bg-white/10" />
      </div>

      {/* Summary metrics */}
      <div className="mt-8 grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
        <div className="text-center">
          <div className="text-white/50 text-xs mb-1">Before</div>
          <div className="text-red-400 text-lg">${(traditionalCost / 1000000).toFixed(1)}M</div>
        </div>
        <div className="text-center">
          <div className="text-white/50 text-xs mb-1">Savings</div>
          <div className="text-cyan-400 text-lg">${(savings / 1000000).toFixed(1)}M</div>
        </div>
        <div className="text-center">
          <div className="text-white/50 text-xs mb-1">After</div>
          <div className="text-cyan-400 text-lg">${(dayradeCost / 1000000).toFixed(1)}M</div>
        </div>
      </div>
    </div>
  );
}
