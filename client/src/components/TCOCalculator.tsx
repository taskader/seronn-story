import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { 
  TrendingDown, 
  Users, 
  Code, 
  Server, 
  Cloud, 
  Wrench, 
  Shield, 
  Scale, 
  BarChart3, 
  Building2, 
  AlertTriangle,
  Radio,
  Film,
  Scissors,
  Globe,
  Play
} from 'lucide-react';

type Scenario = 'conservative' | 'standard' | 'always-on';

interface CostCategory {
  id: string;
  label: string;
  icon: any;
  baseAnnual: number;
  scalingFactor: number; // How much this scales with volume
}

const costCategories: CostCategory[] = [
  {
    id: 'people',
    label: 'People',
    icon: Users,
    baseAnnual: 0, // Dayrade has no people cost
    scalingFactor: 0
  },
  {
    id: 'platform-dev',
    label: 'Platform Development',
    icon: Code,
    baseAnnual: 0, // Included in license
    scalingFactor: 0
  },
  {
    id: 'platform-ops',
    label: 'Platform Operations',
    icon: Server,
    baseAnnual: 0, // Included in license
    scalingFactor: 0
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure & Streaming',
    icon: Cloud,
    baseAnnual: 250000, // Base streaming infrastructure
    scalingFactor: 0.4 // Scales with tournaments and platforms
  },
  {
    id: 'tooling',
    label: 'Tooling & Vendors',
    icon: Wrench,
    baseAnnual: 80000, // AI APIs, editing tools
    scalingFactor: 0.5 // Scales with clips and content volume
  },
  {
    id: 'moderation',
    label: 'Moderation & Brand Safety',
    icon: Shield,
    baseAnnual: 0, // Included in license
    scalingFactor: 0
  },
  {
    id: 'compliance',
    label: 'Compliance & Legal',
    icon: Scale,
    baseAnnual: 30000,
    scalingFactor: 0.1 // Minimal scaling
  },
  {
    id: 'analytics',
    label: 'Analytics & Reporting',
    icon: BarChart3,
    baseAnnual: 0, // Included in license
    scalingFactor: 0
  },
  {
    id: 'support',
    label: 'Support & Community',
    icon: Building2,
    baseAnnual: 0, // Included in license
    scalingFactor: 0
  },
  {
    id: 'contingency',
    label: 'Contingency',
    icon: AlertTriangle,
    baseAnnual: 15000,
    scalingFactor: 0.05
  }
];

const scenarioPresets = {
  conservative: {
    tradingDaysPerMonth: 21,
    preMarketShows: 1, // per day
    liveHours: 6.5, // per day
    postMarketShows: 1, // per day
    shortsPerDay: 15,
    concurrentTournaments: 1,
    platforms: 5,
    licenseFee: 900000,
    description: 'Market days only, single tournament'
  },
  standard: {
    tradingDaysPerMonth: 21,
    preMarketShows: 1,
    liveHours: 6.5,
    postMarketShows: 1,
    shortsPerDay: 25,
    concurrentTournaments: 2,
    platforms: 8,
    licenseFee: 1100000,
    description: '2 concurrent tournaments, 8 platforms'
  },
  'always-on': {
    tradingDaysPerMonth: 30, // Includes weekends
    preMarketShows: 1,
    liveHours: 12, // Extended coverage
    postMarketShows: 1,
    shortsPerDay: 40,
    concurrentTournaments: 3,
    platforms: 12,
    licenseFee: 1400000,
    description: '24/7 coverage, 3 tournaments, global platforms'
  }
};

export function TCOCalculator() {
  const [scenario, setScenario] = useState<Scenario>('standard');
  
  // Get current scenario settings
  const settings = scenarioPresets[scenario];
  
  // Calculate annual volumes
  const tradingDaysPerYear = settings.tradingDaysPerMonth * 12;
  
  // Long-form content
  const preMarketMinutes = settings.preMarketShows * 20; // 20 min per show
  const liveMinutes = settings.liveHours * 60;
  const postMarketMinutes = settings.postMarketShows * 25; // 25 min per show
  const dailyMinutes = preMarketMinutes + liveMinutes + postMarketMinutes;
  const annualMinutes = dailyMinutes * tradingDaysPerYear;
  
  // Clips
  const annualClips = settings.shortsPerDay * tradingDaysPerYear;
  
  // Calculate volume multiplier for scaling costs
  const volumeMultiplier = 
    (settings.concurrentTournaments / scenarioPresets.standard.concurrentTournaments) * 0.4 +
    (settings.platforms / scenarioPresets.standard.platforms) * 0.3 +
    (settings.shortsPerDay / scenarioPresets.standard.shortsPerDay) * 0.3;
  
  // Calculate costs per category
  const adjustedCategories = costCategories.map(cat => ({
    ...cat,
    annualCost: Math.round(cat.baseAnnual + (cat.baseAnnual * cat.scalingFactor * volumeMultiplier))
  }));
  
  const operationsCost = adjustedCategories.reduce((sum, cat) => sum + cat.annualCost, 0);
  const totalAnnualCost = settings.licenseFee + operationsCost;
  
  // Calculate unit economics
  const costPerMinute = (totalAnnualCost / annualMinutes).toFixed(2);
  const costPerClip = (totalAnnualCost / annualClips).toFixed(0);
  const monthlyAverage = Math.round(totalAnnualCost / 12);

  return (
    <div className="space-y-8">
      {/* Scenario Selector */}
      <div className="flex items-center justify-center gap-4">
        <span className="text-white/60 text-sm">Scenario:</span>
        <div className="inline-flex bg-white/5 border border-white/10 rounded-lg p-1">
          {(['conservative', 'standard', 'always-on'] as Scenario[]).map((s) => (
            <button
              key={s}
              onClick={() => setScenario(s)}
              className={`px-6 py-2 rounded-md text-sm transition-all capitalize ${
                scenario === s
                  ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                  : 'text-white/60 hover:text-white/80'
              }`}
            >
              {s.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Description */}
      <div className="text-center">
        <p className="text-white/40 text-sm">{settings.description}</p>
      </div>

      {/* Input Configuration Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scenario}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl p-8"
        >
          <div className="text-center mb-6">
            <div className="text-cyan-400 text-xs tracking-wider mb-2">CONFIGURATION</div>
            <h3 className="text-white mb-1">{scenario.charAt(0).toUpperCase() + scenario.slice(1).replace('-', ' ')} Scenario</h3>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Content Cadence */}
            <div className="bg-black/40 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Radio size={18} className="text-cyan-400" />
                <div className="text-white/60 text-xs tracking-wider">CONTENT CADENCE</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Trading days/month</span>
                  <span className="text-white">{settings.tradingDaysPerMonth}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Annual days</span>
                  <span className="text-cyan-400">{tradingDaysPerYear}</span>
                </div>
              </div>
            </div>

            {/* Daily Outputs */}
            <div className="bg-black/40 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Film size={18} className="text-purple-400" />
                <div className="text-white/60 text-xs tracking-wider">DAILY OUTPUTS</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Pre-market shows</span>
                  <span className="text-white">{settings.preMarketShows}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Live hours</span>
                  <span className="text-white">{settings.liveHours}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Post-market shows</span>
                  <span className="text-white">{settings.postMarketShows}</span>
                </div>
              </div>
            </div>

            {/* Shorts & Distribution */}
            <div className="bg-black/40 border border-white/10 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Scissors size={18} className="text-orange-400" />
                <div className="text-white/60 text-xs tracking-wider">SHORTS & DISTRIBUTION</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/60">Shorts per day</span>
                  <span className="text-white">{settings.shortsPerDay}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/60">Platforms</span>
                  <span className="text-white">{settings.platforms}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Tournaments */}
          <div className="bg-purple-500/10 border border-purple-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Play size={18} className="text-purple-400" />
              <div className="text-white/60 text-xs tracking-wider">TOURNAMENT CONFIGURATION</div>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-white/60 text-sm">Concurrent tournaments</span>
              <span className="text-purple-400 text-2xl">{settings.concurrentTournaments}</span>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Output Metrics */}
      <div className="grid md:grid-cols-4 gap-4">
        {[
          { label: 'Annual minutes', value: annualMinutes.toLocaleString(), color: 'cyan' },
          { label: 'Annual clips', value: annualClips.toLocaleString(), color: 'orange' },
          { label: 'Cost per minute', value: `$${costPerMinute}`, color: 'green' },
          { label: 'Cost per clip', value: `$${costPerClip}`, color: 'green' },
        ].map((item, i) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className={`bg-${item.color}-500/10 border border-${item.color}-500/20 rounded-xl p-6 text-center`}
          >
            <div className="text-white/60 text-xs mb-2 tracking-wider">{item.label.toUpperCase()}</div>
            <div className={`text-${item.color}-400 text-2xl`}>{item.value}</div>
          </motion.div>
        ))}
      </div>

      {/* Cost Breakdown Table */}
      <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
        <div className="bg-cyan-500/10 border-b border-cyan-500/20 px-6 py-4">
          <div className="text-cyan-400 text-xs tracking-wider mb-1">ANNUAL COST BREAKDOWN</div>
          <div className="text-white text-2xl">
            ${(totalAnnualCost / 1000000).toFixed(2)}M Total
          </div>
        </div>

        {/* License Fee */}
        <div className="px-6 py-4 bg-cyan-500/5 border-b border-white/10">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-1">
              <Building2 size={16} className="text-cyan-400 flex-shrink-0" />
              <div>
                <div className="text-white text-sm mb-0.5">Platform License</div>
                <div className="text-cyan-400 text-xs">{settings.description}</div>
              </div>
            </div>
            <div className="text-cyan-400 text-sm tabular-nums">
              ${(settings.licenseFee / 1000).toFixed(0)}K
            </div>
          </div>
        </div>

        {/* Variable Costs */}
        <div className="divide-y divide-white/10">
          {adjustedCategories.map((cat, index) => {
            const Icon = cat.icon;
            const isIncluded = cat.annualCost === 0;
            
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-6 py-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3 flex-1">
                    <Icon size={16} className={`${isIncluded ? 'text-cyan-400' : 'text-cyan-400/60'} flex-shrink-0`} />
                    <div className="text-white text-sm">{cat.label}</div>
                  </div>
                  <div className={`text-sm tabular-nums ${isIncluded ? 'text-cyan-400' : 'text-white'}`}>
                    {isIncluded ? 'Included' : `$${(cat.annualCost / 1000).toFixed(0)}K`}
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
              ${(totalAnnualCost / 1000000).toFixed(2)}M
            </div>
          </div>
          <div className="flex items-center justify-between pt-3 border-t border-cyan-500/20">
            <div className="text-white/40 text-xs">Monthly Average</div>
            <div className="text-cyan-400 text-lg tabular-nums">
              ${(monthlyAverage / 1000).toFixed(0)}K
            </div>
          </div>
        </div>
      </div>

      {/* Waterfall Chart */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
        <div className="text-center mb-8">
          <div className="text-white/60 text-xs tracking-wider mb-2">COST COMPOSITION</div>
          <h3 className="text-white mb-1">Annual Cost Waterfall</h3>
          <p className="text-white/40 text-sm">License + operations breakdown</p>
        </div>

        {/* Waterfall Visualization */}
        <div className="relative">
          <div className="flex items-end justify-between gap-2 h-64">
            {/* License Fee Bar */}
            <div className="flex-1 flex flex-col items-center justify-end" style={{ height: `${(settings.licenseFee / totalAnnualCost) * 100}%` }}>
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: '100%' }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="w-full bg-gradient-to-t from-cyan-500/30 to-cyan-500/20 border border-cyan-500/40 rounded-t-lg relative"
              >
                <div className="absolute -top-14 left-0 right-0 text-center">
                  <div className="text-cyan-400 text-lg tabular-nums">${(settings.licenseFee / 1000).toFixed(0)}K</div>
                  <div className="text-white/40 text-xs mt-1">License</div>
                </div>
              </motion.div>
            </div>

            {/* Operations Connector */}
            <div className="flex-1 flex flex-col items-center justify-end" style={{ height: `${(totalAnnualCost / totalAnnualCost) * 100}%` }}>
              <motion.div
                initial={{ scaleY: 0 }}
                animate={{ scaleY: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="w-full h-16 bg-gradient-to-b from-cyan-500/20 to-green-500/20 border-y border-white/10 relative origin-bottom"
              >
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                  <div className="text-white/60 text-xs">+</div>
                </div>
              </motion.div>
            </div>

            {/* Total Bar */}
            <div className="flex-1 flex flex-col items-center">
              <motion.div
                initial={{ height: 0 }}
                animate={{ height: '100%' }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="w-full bg-gradient-to-t from-green-500/30 to-green-500/20 border border-green-500/40 rounded-t-lg relative"
              >
                <div className="absolute -top-14 left-0 right-0 text-center">
                  <div className="text-green-400 text-lg tabular-nums">${(totalAnnualCost / 1000000).toFixed(2)}M</div>
                  <div className="text-white/40 text-xs mt-1">Total Annual</div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Baseline */}
          <div className="mt-4 pt-4 border-t-2 border-white/20" />
        </div>

        {/* Operations Detail */}
        <div className="mt-8 bg-black/40 border border-white/10 rounded-xl p-6">
          <div className="text-white/60 text-xs tracking-wider mb-4">OPERATIONS COSTS</div>
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="flex justify-between">
              <span className="text-white/60">Infrastructure</span>
              <span className="text-white">${(adjustedCategories.find(c => c.id === 'infrastructure')?.annualCost || 0) / 1000}K</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Tooling & Vendors</span>
              <span className="text-white">${(adjustedCategories.find(c => c.id === 'tooling')?.annualCost || 0) / 1000}K</span>
            </div>
            <div className="flex justify-between">
              <span className="text-white/60">Other</span>
              <span className="text-white">
                ${((adjustedCategories.find(c => c.id === 'compliance')?.annualCost || 0) + 
                   (adjustedCategories.find(c => c.id === 'contingency')?.annualCost || 0)) / 1000}K
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}