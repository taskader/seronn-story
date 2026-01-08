import { motion } from 'motion/react';
import { Users, Cpu, TrendingUp, Shield, AlertCircle } from 'lucide-react';

interface ScalingDataPoint {
  tournaments: number;
  traditionalCost: number;
  dayradeCost: number;
  traditionalHeadcount: number;
  dayradeHeadcount: number;
}

const scalingData: ScalingDataPoint[] = [
  {
    tournaments: 1,
    traditionalCost: 4070000,
    dayradeCost: 1280000,
    traditionalHeadcount: 16,
    dayradeHeadcount: 0
  },
  {
    tournaments: 3,
    traditionalCost: 9210000, // Nearly 3x for 3 tournaments
    dayradeCost: 1680000, // Modest increase
    traditionalHeadcount: 38,
    dayradeHeadcount: 0
  },
  {
    tournaments: 5,
    traditionalCost: 14350000, // Nearly linear scaling
    dayradeCost: 2050000, // Slower scaling
    traditionalHeadcount: 58,
    dayradeHeadcount: 0
  },
  {
    tournaments: 10,
    traditionalCost: 27700000, // Near-linear with slight economies of scale
    dayradeCost: 2900000, // Much slower scaling
    traditionalHeadcount: 112,
    dayradeHeadcount: 0
  }
];

export function MultiTournamentScaling() {
  const maxCost = Math.max(...scalingData.map(d => d.traditionalCost));
  
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs tracking-wider mb-3">
          <TrendingUp size={12} />
          <span>SCALING ECONOMICS</span>
        </div>
        <h3 className="text-white text-xl mb-2">Multi-Tournament Cost Scaling</h3>
        <p className="text-white/60 text-sm">Traditional scales with headcount. Dayrade scales with compute.</p>
      </div>

      {/* Scaling Model Comparison */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Traditional Scaling */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-red-500/10 border border-red-500/20 rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-red-500/20 border border-red-500/30 rounded-lg">
              <Users size={20} className="text-red-400" />
            </div>
            <div>
              <div className="text-white mb-1">Traditional Scaling</div>
              <div className="text-red-400 text-xs">Linear headcount growth</div>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
              <span className="text-white/60">Each tournament requires dedicated production team</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
              <span className="text-white/60">Separate editors, managers, moderators per broadcast</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-400 mt-1.5 flex-shrink-0" />
              <span className="text-white/60">Near-linear cost growth with minimal economies of scale</span>
            </div>
          </div>
        </motion.div>

        {/* Dayrade Scaling */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-cyan-500/10 border border-cyan-500/20 rounded-xl p-6"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-cyan-500/20 border border-cyan-500/30 rounded-lg">
              <Cpu size={20} className="text-cyan-400" />
            </div>
            <div>
              <div className="text-white mb-1">Dayrade Scaling</div>
              <div className="text-cyan-400 text-xs">Sub-linear compute growth</div>
            </div>
          </div>
          <div className="space-y-3 text-sm">
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
              <span className="text-white/60">Single AI platform orchestrates multiple tournaments</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
              <span className="text-white/60">Incremental infrastructure and API costs only</span>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-1.5 flex-shrink-0" />
              <span className="text-white/60">Strong economies of scale through shared infrastructure</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bar Chart Visualization */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
        <div className="mb-8">
          <div className="text-white/60 text-xs tracking-wider mb-2">COST COMPARISON</div>
          <h3 className="text-white mb-1">Annual Operating Cost by Tournament Count</h3>
          <p className="text-white/40 text-sm">Traditional vs Dayrade scaling curves</p>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-8 mb-8">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500/40 border border-red-500/60 rounded" />
            <span className="text-white/60 text-sm">Traditional</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-cyan-500/40 border border-cyan-500/60 rounded" />
            <span className="text-white/60 text-sm">Dayrade V2</span>
          </div>
        </div>

        {/* Chart */}
        <div className="space-y-8">
          {scalingData.map((data, index) => {
            const traditionalHeight = (data.traditionalCost / maxCost) * 100;
            const dayradeHeight = (data.dayradeCost / maxCost) * 100;
            const savings = Math.round(((data.traditionalCost - data.dayradeCost) / data.traditionalCost) * 100);

            return (
              <motion.div
                key={data.tournaments}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="space-y-3"
              >
                {/* Tournament Label */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-32 text-white font-medium">
                      {data.tournaments} Tournament{data.tournaments > 1 ? 's' : ''}
                    </div>
                    <div className="text-white/40 text-xs">
                      {data.traditionalHeadcount} FTEs → 0 FTEs
                    </div>
                  </div>
                  <div className="text-green-400 text-sm">
                    {savings}% savings
                  </div>
                </div>

                {/* Bars Container */}
                <div className="relative h-24 bg-black/40 border border-white/10 rounded-lg overflow-hidden">
                  {/* Y-axis gridlines */}
                  <div className="absolute inset-0 flex">
                    <div className="flex-1 border-r border-white/5" />
                    <div className="flex-1 border-r border-white/5" />
                    <div className="flex-1 border-r border-white/5" />
                    <div className="flex-1" />
                  </div>

                  {/* Bars */}
                  <div className="absolute inset-0 flex items-end gap-2 p-3">
                    {/* Traditional Bar */}
                    <div className="flex-1 relative group">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${traditionalHeight}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                        className="relative w-full bg-gradient-to-t from-red-500/60 to-red-500/40 border border-red-500/60 rounded-t-lg overflow-hidden"
                      >
                        {/* Animated stripe pattern */}
                        <motion.div
                          className="absolute inset-0"
                          style={{
                            backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.05) 10px, rgba(255,255,255,0.05) 20px)'
                          }}
                          animate={{
                            backgroundPosition: ['0px 0px', '40px 40px']
                          }}
                          transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: 'linear'
                          }}
                        />
                        
                        {/* Value Label */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="px-2 py-1 bg-black/80 rounded text-xs text-red-400 whitespace-nowrap">
                            ${(data.traditionalCost / 1000000).toFixed(1)}M
                          </div>
                        </div>
                      </motion.div>
                      <div className="text-center mt-2 text-xs text-white/40">Traditional</div>
                    </div>

                    {/* Dayrade Bar */}
                    <div className="flex-1 relative group">
                      <motion.div
                        initial={{ height: 0 }}
                        whileInView={{ height: `${dayradeHeight}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                        className="relative w-full bg-gradient-to-t from-cyan-500/60 to-cyan-500/40 border border-cyan-500/60 rounded-t-lg overflow-hidden"
                      >
                        {/* Animated glow effect */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-t from-cyan-400/20 to-transparent"
                          animate={{
                            opacity: [0.5, 1, 0.5]
                          }}
                          transition={{
                            duration: 2,
                            repeat: Infinity,
                            ease: 'easeInOut'
                          }}
                        />
                        
                        {/* Value Label */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                          <div className="px-2 py-1 bg-black/80 rounded text-xs text-cyan-400 whitespace-nowrap">
                            ${(data.dayradeCost / 1000000).toFixed(1)}M
                          </div>
                        </div>
                      </motion.div>
                      <div className="text-center mt-2 text-xs text-white/40">Dayrade</div>
                    </div>
                  </div>
                </div>

                {/* Cost Breakdown */}
                <div className="grid grid-cols-2 gap-4 text-xs">
                  <div className="flex items-center justify-between px-3 py-2 bg-red-500/10 border border-red-500/20 rounded">
                    <span className="text-white/60">Traditional</span>
                    <span className="text-red-400 font-medium">${(data.traditionalCost / 1000000).toFixed(2)}M</span>
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded">
                    <span className="text-white/60">Dayrade</span>
                    <span className="text-cyan-400 font-medium">${(data.dayradeCost / 1000000).toFixed(2)}M</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Y-axis label */}
        <div className="text-center mt-6 text-white/40 text-xs">Annual Operating Cost (USD)</div>
      </div>

      {/* Scaling Breakdown Table */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Headcount Scaling */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Users size={18} className="text-purple-400" />
            <div className="text-white/60 text-xs tracking-wider">HEADCOUNT SCALING</div>
          </div>
          <div className="space-y-3">
            {scalingData.map((data, index) => (
              <motion.div
                key={data.tournaments}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-white/60">{data.tournaments} tournament{data.tournaments > 1 ? 's' : ''}</span>
                <div className="flex items-center gap-3">
                  <span className="text-red-400">{data.traditionalHeadcount} FTEs</span>
                  <span className="text-white/40">→</span>
                  <span className="text-cyan-400">{data.dayradeHeadcount} FTEs</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Cost Per Tournament */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Cpu size={18} className="text-cyan-400" />
            <div className="text-white/60 text-xs tracking-wider">COST PER TOURNAMENT</div>
          </div>
          <div className="space-y-3">
            {scalingData.map((data, index) => {
              const traditionalPerTournament = data.traditionalCost / data.tournaments;
              const dayradePerTournament = data.dayradeCost / data.tournaments;
              
              return (
                <motion.div
                  key={data.tournaments}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-white/60">{data.tournaments} tournament{data.tournaments > 1 ? 's' : ''}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-red-400">${(traditionalPerTournament / 1000000).toFixed(2)}M</span>
                    <span className="text-white/40">→</span>
                    <span className="text-cyan-400">${(dayradePerTournament / 1000000).toFixed(2)}M</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Scaling Note */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-6"
      >
        <div className="flex items-start gap-4">
          <div className="p-2 bg-amber-500/20 border border-amber-500/30 rounded-lg flex-shrink-0">
            <Shield size={20} className="text-amber-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <AlertCircle size={16} className="text-amber-400" />
              <div className="text-white">Scaling Considerations</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-3">
              While Dayrade V2 scales primarily through compute and infrastructure, additional tournaments require enhanced moderation policies and content safety workflows. The platform automatically adjusts moderation sensitivity and implements additional brand safety checks as concurrent broadcasts increase.
            </p>
            <div className="grid md:grid-cols-3 gap-3 text-xs">
              <div className="bg-black/40 border border-white/10 rounded px-3 py-2">
                <div className="text-amber-400 mb-1">Moderation</div>
                <div className="text-white/60">Auto-scales with volume</div>
              </div>
              <div className="bg-black/40 border border-white/10 rounded px-3 py-2">
                <div className="text-amber-400 mb-1">Infrastructure</div>
                <div className="text-white/60">Elastic compute resources</div>
              </div>
              <div className="bg-black/40 border border-white/10 rounded px-3 py-2">
                <div className="text-amber-400 mb-1">API Costs</div>
                <div className="text-white/60">Volume-based pricing</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Summary Stat */}
      <div className="text-center">
        <div className="inline-flex items-center gap-4 px-6 py-4 bg-green-500/10 border border-green-500/20 rounded-xl">
          <div>
            <div className="text-white/60 text-xs mb-1">10 Tournaments</div>
            <div className="text-green-400 text-2xl">90% savings</div>
          </div>
          <div className="w-px h-12 bg-white/10" />
          <div>
            <div className="text-white/60 text-xs mb-1">Cost Reduction</div>
            <div className="text-green-400 text-2xl">$24.8M/year</div>
          </div>
        </div>
      </div>
    </div>
  );
}
