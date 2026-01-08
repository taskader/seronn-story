import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { TrendingDown, Building2, Code, Server, Cloud, Wrench, Shield, Scale, BarChart3, Users, AlertTriangle, Package } from 'lucide-react';

interface CostCategory {
  id: string;
  label: string;
  icon: any;
  traditional: number | string; // Support ranges like "800000-2500000"
  dayrade: number | string;
  description: string;
  scope?: string; // What's included in this line item
  isRange?: boolean; // Flag for displaying as range
}

const costCategories: CostCategory[] = [
  {
    id: 'people',
    label: 'People',
    icon: Users,
    traditional: 3080000,
    dayrade: 0,
    description: '16 FTEs → Zero staff'
  },
  {
    id: 'platform-dev-media',
    label: 'Media Ops Tooling Build',
    icon: Code,
    traditional: 180000,
    dayrade: 0,
    description: 'Lightweight content tools → Included in unified platform',
    scope: 'Editing suite, upload tools, basic scheduling'
  },
  {
    id: 'platform-dev-full',
    label: 'Full Tournament Platform Build',
    icon: Package,
    traditional: '800000-2500000',
    dayrade: 0,
    description: 'Streaming, community, tournaments, progression → Dayrade replaces',
    scope: 'Multiple vendors: streaming UI, social features, tournament system, leaderboards, progression',
    isRange: true
  },
  {
    id: 'platform-cleanroom',
    label: 'Clean Room Build - Phase 1',
    icon: Building2,
    traditional: 0,
    dayrade: 625000,
    description: 'One-time build cost → Partner-owned V2',
    scope: 'Unified platform: all features integrated'
  },
  {
    id: 'platform-ops',
    label: 'Platform Operations',
    icon: Server,
    traditional: 180000,
    dayrade: 0,
    description: 'DevOps & maintenance → Included'
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure & Streaming',
    icon: Cloud,
    traditional: 420000,
    dayrade: 350000,
    description: 'CDN, storage, compute'
  },
  {
    id: 'tooling',
    label: 'Tooling & Vendors',
    icon: Wrench,
    traditional: 280000,
    dayrade: 120000,
    description: 'AI APIs, editing tools'
  },
  {
    id: 'moderation',
    label: 'Moderation & Brand Safety',
    icon: Shield,
    traditional: 150000,
    dayrade: 0,
    description: 'Content review → Auto-moderation'
  },
  {
    id: 'compliance',
    label: 'Compliance & Legal',
    icon: Scale,
    traditional: 120000,
    dayrade: 40000,
    description: 'Reduced operational overhead'
  },
  {
    id: 'analytics',
    label: 'Analytics & Reporting',
    icon: BarChart3,
    traditional: 95000,
    dayrade: 0,
    description: 'Analytics team → Built-in dashboards'
  },
  {
    id: 'support',
    label: 'Support & Community',
    icon: Building2,
    traditional: 200000,
    dayrade: 0,
    description: 'Community managers → Tournament system'
  },
  {
    id: 'contingency',
    label: 'Contingency',
    icon: AlertTriangle,
    traditional: 95000,
    dayrade: 20000,
    description: '~10% buffer for unknowns'
  }
];

type CoverageMode = 'market-days' | 'expanded';

export function TotalOperationsAudit() {
  const [coverageMode, setCoverageMode] = useState<CoverageMode>('market-days');

  // Helper to format cost display (handles both numbers and ranges)
  const formatCost = (value: number | string): string => {
    if (typeof value === 'string') {
      // Handle range format "800000-2500000"
      const [min, max] = value.split('-').map(v => parseInt(v));
      return `$${(min / 1000).toFixed(0)}K-$${(max / 1000).toFixed(0)}K`;
    }
    if (value === 0) return 'Included';
    return `$${(value / 1000).toFixed(0)}K`;
  };

  // Calculate multipliers based on coverage
  // Market days: 21 days/month, Expanded: 30 days/month (adds weekend content)
  const marketDaysMultiplier = 1.0;
  const expandedMultiplier = 1.35; // ~35% increase for weekend coverage
  
  const multiplier = coverageMode === 'market-days' ? marketDaysMultiplier : expandedMultiplier;
  
  // Apply multiplier to infrastructure and tooling for Dayrade (traditional stays same)
  const adjustedCategories = costCategories.map(cat => {
    if (cat.id === 'infrastructure' || cat.id === 'tooling') {
      return {
        ...cat,
        dayrade: Math.round(cat.dayrade * multiplier)
      };
    }
    return cat;
  });

  // License fee varies by coverage
  const licenseFee = coverageMode === 'market-days' ? 1000000 : 1200000;
  
  const traditionalTotal = costCategories.reduce((sum, cat) => sum + (typeof cat.traditional === 'string' ? parseInt(cat.traditional.split('-')[0]) : cat.traditional), 0);
  const dayradeOperations = adjustedCategories.reduce((sum, cat) => sum + (typeof cat.dayrade === 'string' ? parseInt(cat.dayrade.split('-')[0]) : cat.dayrade), 0);
  const dayradeTotal = licenseFee + dayradeOperations;
  
  const savings = traditionalTotal - dayradeTotal;
  const savingsPercent = Math.round((savings / traditionalTotal) * 100);

  return (
    <div className="space-y-8">
      {/* Coverage Toggle */}
      <div className="flex items-center justify-center gap-4">
        <span className="text-white/60 text-sm">Coverage Model:</span>
        <div className="inline-flex bg-white/5 border border-white/10 rounded-lg p-1">
          <button
            onClick={() => setCoverageMode('market-days')}
            className={`px-6 py-2 rounded-md text-sm transition-all ${
              coverageMode === 'market-days'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'text-white/60 hover:text-white/80'
            }`}
          >
            Market Days Only
          </button>
          <button
            onClick={() => setCoverageMode('expanded')}
            className={`px-6 py-2 rounded-md text-sm transition-all ${
              coverageMode === 'expanded'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'text-white/60 hover:text-white/80'
            }`}
          >
            Expanded Coverage
          </button>
        </div>
      </div>

      {/* Cost Breakdown Table */}
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Traditional */}
        <div className="bg-white/5 border border-red-500/20 rounded-2xl overflow-hidden">
          <div className="bg-red-500/10 border-b border-red-500/20 px-6 py-4">
            <div className="text-red-400 text-xs tracking-wider mb-1">TRADITIONAL APPROACH</div>
            <div className="text-white text-2xl">
              ${(traditionalTotal / 1000000).toFixed(2)}M Annual
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {costCategories.map((cat, index) => {
              const Icon = cat.icon;
              const traditionalValue = typeof cat.traditional === 'number' ? cat.traditional : 0;
              
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="px-6 py-4 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <Icon size={16} className="text-red-400/60 flex-shrink-0 mt-1" />
                      <div className="flex-1">
                        <div className="text-white text-sm mb-0.5">{cat.label}</div>
                        <div className="text-white/40 text-xs leading-relaxed mb-1.5">{cat.description.split('→')[0].trim()}</div>
                        {cat.scope && (
                          <div className="inline-block bg-white/5 border border-white/10 rounded px-2 py-0.5 text-white/50 text-[10px] leading-tight">
                            {cat.scope}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="text-red-400 text-sm tabular-nums mt-1 shrink-0">
                      {formatCost(cat.traditional)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-red-500/10 border-t border-red-500/20 px-6 py-5">
            <div className="flex items-center justify-between">
              <div className="text-white/60 text-sm">Annual Total</div>
              <div className="text-red-400 text-2xl tabular-nums">
                ${(traditionalTotal / 1000000).toFixed(2)}M
              </div>
            </div>
          </div>
        </div>

        {/* Dayrade V2 */}
        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl overflow-hidden">
          <div className="bg-cyan-500/10 border-b border-cyan-500/20 px-6 py-4">
            <div className="text-cyan-400 text-xs tracking-wider mb-1">DAYRADE V2</div>
            <div className="text-white text-2xl">
              ${(dayradeTotal / 1000000).toFixed(2)}M Annual
            </div>
          </div>

          {/* License Fee */}
          <div className="px-6 py-4 bg-cyan-500/5 border-b border-white/10">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                <Building2 size={16} className="text-cyan-400 flex-shrink-0" />
                <div>
                  <div className="text-white text-sm mb-0.5">Platform License</div>
                  <div className="text-cyan-400 text-xs">
                    {coverageMode === 'market-days' ? '21 trading days/month' : '30 days/month'}
                  </div>
                </div>
              </div>
              <div className="text-cyan-400 text-sm tabular-nums">
                ${(licenseFee / 1000).toFixed(0)}K
              </div>
            </div>
          </div>

          <div className="divide-y divide-white/10">
            {adjustedCategories.map((cat, index) => {
              const Icon = cat.icon;
              const isDayradeItem = cat.dayrade !== 0;
              const isIncluded = cat.dayrade === 0 && cat.traditional !== 0;
              
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="px-6 py-4 hover:bg-white/5 transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3 flex-1">
                      <Icon size={16} className={`${isDayradeItem ? 'text-cyan-400' : isIncluded ? 'text-cyan-400/60' : 'text-white/40'} flex-shrink-0 mt-1`} />
                      <div className="flex-1">
                        <div className="text-white text-sm mb-0.5">{cat.label}</div>
                        <div className="text-white/40 text-xs leading-relaxed mb-1.5">
                          {cat.description.includes('→') ? cat.description.split('→')[1].trim() : cat.description}
                        </div>
                        {cat.scope && (
                          <div className="inline-block bg-white/5 border border-white/10 rounded px-2 py-0.5 text-white/50 text-[10px] leading-tight">
                            {cat.scope}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className={`text-sm tabular-nums mt-1 shrink-0 ${isDayradeItem ? 'text-white' : 'text-cyan-400'}`}>
                      {formatCost(cat.dayrade)}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div className="bg-cyan-500/10 border-t border-cyan-500/20 px-6 py-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-white/60 text-sm">Annual Total</div>
              <div className="text-cyan-400 text-2xl tabular-nums">
                ${(dayradeTotal / 1000000).toFixed(2)}M
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-cyan-500/20">
              <div className="text-white/40 text-xs">Annual Savings</div>
              <div className="text-cyan-400 text-lg tabular-nums">
                ${(savings / 1000000).toFixed(2)}M ({savingsPercent}%)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Waterfall Chart */}
      <AnimatePresence mode="wait">
        <motion.div
          key={coverageMode}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4 }}
          className="bg-white/5 border border-white/10 rounded-2xl p-8"
        >
          <div className="text-center mb-8">
            <div className="text-white/60 text-xs tracking-wider mb-2">COST WATERFALL</div>
            <h3 className="text-white mb-1">From Traditional to Dayrade V2</h3>
            <p className="text-white/40 text-sm">Annual operational transformation</p>
          </div>

          {/* Waterfall Visualization */}
          <div className="relative">
            {/* Legend */}
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="text-white/40 text-xs">Proportional scale • Values in USD</div>
            </div>

            <div className="space-y-6">
              {/* Starting Bar - Traditional Total */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-32 text-right">
                    <div className="text-white/60 text-sm">Traditional</div>
                    <div className="text-red-400 text-lg tabular-nums">${(traditionalTotal / 1000000).toFixed(2)}M</div>
                  </div>
                  <div className="flex-1">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.6, delay: 0.2 }}
                      className="h-16 bg-gradient-to-r from-red-500/30 to-red-500/20 border border-red-500/40 rounded-lg relative flex items-center justify-center"
                    >
                      <div className="text-white/80 text-sm tabular-nums">
                        ${(traditionalTotal / 1000000).toFixed(2)}M
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>

              {/* Delta Connector - Savings */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-32 text-right">
                    <div className="text-white/60 text-sm">Savings</div>
                    <div className="text-cyan-400 text-lg tabular-nums">-{savingsPercent}%</div>
                  </div>
                  <div className="flex-1 relative">
                    {/* Background track showing the range */}
                    <div className="h-8 relative">
                      {/* Starting point (at Dayrade level) */}
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${(dayradeTotal / traditionalTotal) * 100}%` }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                        className="absolute left-0 h-full bg-gradient-to-r from-red-500/10 to-cyan-500/10 border-y border-white/10 rounded-l-lg flex items-center"
                      >
                        <div className="absolute right-0 w-px h-full bg-cyan-500/40" />
                      </motion.div>
                      
                      {/* Full range indicator (from 0 to Traditional) */}
                      <div className="absolute left-0 h-full border-y border-dashed border-white/5 rounded-lg" style={{ width: '100%' }}>
                        <div className="absolute right-0 w-px h-full bg-red-500/40" />
                      </div>

                      {/* Delta label in the middle */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-sm px-3 py-1 rounded-full border border-white/10">
                        <TrendingDown size={16} className="text-cyan-400" />
                        <span className="text-cyan-400 text-xs tabular-nums">-${(savings / 1000000).toFixed(2)}M</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ending Bar - Dayrade Total */}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="w-32 text-right">
                    <div className="text-white/60 text-sm">Dayrade V2</div>
                    <div className="text-cyan-400 text-lg tabular-nums">${(dayradeTotal / 1000000).toFixed(2)}M</div>
                  </div>
                  <div className="flex-1">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(dayradeTotal / traditionalTotal) * 100}%` }}
                      transition={{ duration: 0.6, delay: 0.8 }}
                      className="h-16 bg-gradient-to-r from-cyan-500/30 to-cyan-500/20 border border-cyan-500/40 rounded-lg relative flex items-center justify-center"
                    >
                      <div className="text-white/80 text-sm tabular-nums">
                        ${(dayradeTotal / 1000000).toFixed(2)}M
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scale indicator */}
            <div className="mt-6 pt-4 border-t border-white/10">
              <div className="flex items-center justify-between text-xs text-white/40">
                <span>$0</span>
                <span>${(traditionalTotal / 1000000).toFixed(2)}M</span>
              </div>
            </div>
          </div>

          {/* Coverage Details */}
          <div className="mt-8 grid md:grid-cols-3 gap-4 text-center text-sm">
            {coverageMode === 'market-days' ? (
              <>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-white/50 text-xs mb-1">Trading Days</div>
                  <div className="text-white text-lg">21/month</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-white/50 text-xs mb-1">Daily Shows</div>
                  <div className="text-white text-lg">2 episodes</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-white/50 text-xs mb-1">Live Hours</div>
                  <div className="text-white text-lg">6.5/day</div>
                </div>
              </>
            ) : (
              <>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-white/50 text-xs mb-1">Coverage Days</div>
                  <div className="text-white text-lg">30/month</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-white/50 text-xs mb-1">Daily Shows</div>
                  <div className="text-white text-lg">2-3 episodes</div>
                </div>
                <div className="bg-white/5 rounded-lg p-4">
                  <div className="text-white/50 text-xs mb-1">Live Hours</div>
                  <div className="text-white text-lg">24/7</div>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}