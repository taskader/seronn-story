import React, { useState } from 'react';
import { DollarSign, TrendingUp, Calculator, Info } from 'lucide-react';

type Scenario = 'base' | 'viral';

/**
 * VaultEconomicsPage - ROI modeling with scenario toggle and calculator
 * Shows credible path to offset costs through sponsor inventory
 */
export function VaultEconomicsPage() {
  const [scenario, setScenario] = useState<Scenario>('base');
  
  // Calculator state
  const [dailyViewers, setDailyViewers] = useState(5000);
  const [conversionRate, setConversionRate] = useState(2);
  const [sponsors, setSponsors] = useState(3);
  const [cpm, setCpm] = useState(8);
  const [fillRate, setFillRate] = useState(75);

  // Calculations
  const monthlyViewers = dailyViewers * 22; // 22 trading days
  const yearlyViewers = monthlyViewers * 12;
  const sponsorImpressions = yearlyViewers * (fillRate / 100);
  const sponsorRevenue = (sponsorImpressions / 1000) * cpm;
  const newUsers = yearlyViewers * (conversionRate / 100);
  const revenuePerUser = 150; // Conservative estimate
  const acquisitionRevenue = newUsers * revenuePerUser;
  const totalOffset = sponsorRevenue + acquisitionRevenue;

  // Scenario data
  const scenarios = {
    base: {
      label: 'Base Case',
      color: 'cyan',
      retainer: 900000, // $75k/mo * 12
      description: 'Market days only, conservative metrics',
      assumptions: {
        dailyViewers: '5,000',
        conversion: '2%',
        cpm: '$8',
        fillRate: '75%'
      }
    },
    viral: {
      label: 'Viral Case',
      color: 'purple',
      retainer: 900000,
      description: 'Organic growth through viral clips and tournament engagement',
      assumptions: {
        dailyViewers: '15,000',
        conversion: '3.5%',
        cpm: '$12',
        fillRate: '85%'
      }
    }
  };

  const current = scenarios[scenario];
  const offsetPercentage = Math.min(Math.round((totalOffset / current.retainer) * 100), 100);

  return (
    <div className="space-y-12">
      {/* Header */}
      <div>
        <h1 className="text-white text-4xl mb-3">Economics Model</h1>
        <p className="text-white/60 text-lg">
          TCO analysis and revenue offset potential through sponsor inventory.
        </p>
      </div>

      {/* Scenario Toggle */}
      <div className="flex justify-center">
        <div className="inline-flex bg-white/5 border border-white/10 rounded-xl p-1.5">
          <button
            onClick={() => setScenario('base')}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
              scenario === 'base'
                ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-400'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Base Case
          </button>
          <button
            onClick={() => setScenario('viral')}
            className={`px-6 py-3 rounded-lg text-sm font-medium transition-all ${
              scenario === 'viral'
                ? 'bg-purple-500/20 border border-purple-400/50 text-purple-400'
                : 'text-white/60 hover:text-white'
            }`}
          >
            Viral Case
          </button>
        </div>
      </div>

      {/* Key Message */}
      <div className={`bg-gradient-to-br ${
        scenario === 'base' 
          ? 'from-cyan-500/5 via-cyan-500/3 to-transparent border-cyan-400/30' 
          : 'from-purple-500/5 via-purple-500/3 to-transparent border-purple-400/30'
      } border rounded-2xl p-8`}>
        <div className="flex items-start gap-4">
          <div className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${
            scenario === 'base'
              ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-400'
              : 'bg-purple-500/20 border-purple-400/50 text-purple-400'
          }`}>
            <TrendingUp size={24} />
          </div>
          <div>
            <h3 className="text-white text-xl mb-2">Revenue Offset Opportunity</h3>
            <p className="text-white/80 text-lg leading-relaxed mb-4">
              A credible path to offset a meaningful portion of the retainer through sponsor inventory.
            </p>
            <p className="text-white/60 text-sm leading-relaxed">
              {current.description}. Actual results will vary based on vertical, content quality, and market conditions.
            </p>
          </div>
        </div>
      </div>

      {/* ROI Visual */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Annual Retainer */}
        <div className="bg-white/5 border border-white/10 rounded-xl p-8">
          <div className="flex items-start gap-3 mb-6">
            <div className="w-10 h-10 bg-red-500/20 border border-red-400/50 rounded-lg flex items-center justify-center flex-shrink-0">
              <DollarSign size={20} className="text-red-400" />
            </div>
            <div>
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Annual Retainer</div>
              <div className="text-white text-2xl font-mono">${(current.retainer / 1000000).toFixed(2)}M</div>
              <div className="text-white/60 text-sm mt-1">$75k/month operations</div>
            </div>
          </div>

          {/* Cost Breakdown */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-red-500/20 rounded h-2" />
              <span className="text-white/60 text-xs font-mono">100%</span>
            </div>
            <div className="text-white/40 text-xs">
              Covers infrastructure, tooling, compliance, and managed operations
            </div>
          </div>
        </div>

        {/* Potential Offset */}
        <div className={`border rounded-xl p-8 ${
          scenario === 'base'
            ? 'bg-cyan-500/5 border-cyan-400/30'
            : 'bg-purple-500/5 border-purple-400/30'
        }`}>
          <div className="flex items-start gap-3 mb-6">
            <div className={`w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0 ${
              scenario === 'base'
                ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-400'
                : 'bg-purple-500/20 border-purple-400/50 text-purple-400'
            }`}>
              <TrendingUp size={20} />
            </div>
            <div>
              <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Potential Annual Offset</div>
              <div className={`text-2xl font-mono ${scenario === 'base' ? 'text-cyan-400' : 'text-purple-400'}`}>
                ${(totalOffset / 1000000).toFixed(2)}M
              </div>
              <div className="text-white/60 text-sm mt-1">{offsetPercentage}% of retainer</div>
            </div>
          </div>

          {/* Offset Bar */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/10 rounded h-2 relative overflow-hidden">
                <div 
                  className={`absolute inset-y-0 left-0 rounded transition-all duration-500 ${
                    scenario === 'base' ? 'bg-cyan-400' : 'bg-purple-400'
                  }`}
                  style={{ width: `${offsetPercentage}%` }}
                />
              </div>
              <span className={`text-xs font-mono ${scenario === 'base' ? 'text-cyan-400' : 'text-purple-400'}`}>
                {offsetPercentage}%
              </span>
            </div>
            <div className="text-white/40 text-xs">
              From sponsor inventory + user acquisition revenue share
            </div>
          </div>
        </div>
      </div>

      {/* Revenue Breakdown */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-8">
        <h3 className="text-white text-xl mb-6">Offset Composition</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sponsor Revenue */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${
                scenario === 'base'
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-400'
                  : 'bg-purple-500/20 border-purple-400/50 text-purple-400'
              }`}>
                <span className="text-xs font-mono">1</span>
              </div>
              <div className="flex-1">
                <div className="text-white font-medium mb-1">Sponsor Inventory</div>
                <div className={`text-xl font-mono mb-2 ${scenario === 'base' ? 'text-cyan-400' : 'text-purple-400'}`}>
                  ${(sponsorRevenue / 1000).toFixed(0)}k/year
                </div>
                <div className="text-white/60 text-sm">
                  {(sponsorImpressions / 1000000).toFixed(1)}M impressions × ${cpm} CPM × {fillRate}% fill
                </div>
              </div>
            </div>
          </div>

          {/* Acquisition Revenue */}
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className={`w-8 h-8 rounded-lg border flex items-center justify-center flex-shrink-0 ${
                scenario === 'base'
                  ? 'bg-cyan-500/20 border-cyan-400/50 text-cyan-400'
                  : 'bg-purple-500/20 border-purple-400/50 text-purple-400'
              }`}>
                <span className="text-xs font-mono">2</span>
              </div>
              <div className="flex-1">
                <div className="text-white font-medium mb-1">User Acquisition</div>
                <div className={`text-xl font-mono mb-2 ${scenario === 'base' ? 'text-cyan-400' : 'text-purple-400'}`}>
                  ${(acquisitionRevenue / 1000).toFixed(0)}k/year
                </div>
                <div className="text-white/60 text-sm">
                  {newUsers.toLocaleString()} users × ${revenuePerUser} revenue share
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Calculator UI */}
      <div className="bg-gradient-to-br from-white/5 to-white/3 border border-white/10 rounded-2xl p-8">
        <div className="flex items-start gap-4 mb-8">
          <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Calculator size={24} className="text-white/60" />
          </div>
          <div>
            <h3 className="text-white text-xl mb-2">Model Your Scenario</h3>
            <p className="text-white/60 text-sm">
              Adjust assumptions to model your specific vertical and growth trajectory.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Daily Viewers */}
          <CalculatorInput
            label="Daily Viewers"
            value={dailyViewers}
            onChange={setDailyViewers}
            min={1000}
            max={50000}
            step={1000}
            format={(v) => v.toLocaleString()}
            color={scenario === 'base' ? 'cyan' : 'purple'}
          />

          {/* Conversion Rate */}
          <CalculatorInput
            label="Conversion Rate"
            value={conversionRate}
            onChange={setConversionRate}
            min={0.5}
            max={10}
            step={0.5}
            format={(v) => `${v}%`}
            color={scenario === 'base' ? 'cyan' : 'purple'}
          />

          {/* Sponsors */}
          <CalculatorInput
            label="Active Sponsors"
            value={sponsors}
            onChange={setSponsors}
            min={1}
            max={10}
            step={1}
            format={(v) => v.toString()}
            color={scenario === 'base' ? 'cyan' : 'purple'}
          />

          {/* CPM */}
          <CalculatorInput
            label="Sponsor CPM"
            value={cpm}
            onChange={setCpm}
            min={5}
            max={25}
            step={1}
            format={(v) => `$${v}`}
            color={scenario === 'base' ? 'cyan' : 'purple'}
          />

          {/* Fill Rate */}
          <CalculatorInput
            label="Fill Rate"
            value={fillRate}
            onChange={setFillRate}
            min={50}
            max={100}
            step={5}
            format={(v) => `${v}%`}
            color={scenario === 'base' ? 'cyan' : 'purple'}
          />

          {/* Result Display */}
          <div className={`border rounded-xl p-4 ${
            scenario === 'base'
              ? 'bg-cyan-500/10 border-cyan-400/30'
              : 'bg-purple-500/10 border-purple-400/30'
          }`}>
            <div className="text-white/60 text-xs uppercase tracking-wider mb-2">Annual Offset</div>
            <div className={`text-2xl font-mono ${scenario === 'base' ? 'text-cyan-400' : 'text-purple-400'}`}>
              ${(totalOffset / 1000000).toFixed(2)}M
            </div>
            <div className="text-white/60 text-xs mt-1">{offsetPercentage}% of retainer</div>
          </div>
        </div>
      </div>

      {/* Disclaimers */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <Info size={20} className="text-white/40 flex-shrink-0 mt-0.5" />
          <div className="space-y-2 text-white/40 text-sm leading-relaxed">
            <p>
              <strong className="text-white/60">Modeling Assumptions:</strong> These projections are illustrative only and depend on 
              vertical-specific metrics, content performance, sponsor demand, and market conditions. Actual results will vary. 
              This is not a guarantee of revenue or cost offset.
            </p>
            <p>
              <strong className="text-white/60">Revenue Share:</strong> User acquisition revenue assumes 5% of Net Revenue per the 
              commercial agreement. Sponsor inventory revenue assumes partner controls ad placement and monetization. 
              Both streams require active sponsor relationships and consistent content quality.
            </p>
            <p>
              <strong className="text-white/60">Conservative Approach:</strong> Base case uses deliberately conservative assumptions. 
              Viral case models organic growth through tournament engagement and clip virality. Neither scenario guarantees performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * CalculatorInput - Clean slider input with value display
 */
interface CalculatorInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  format: (value: number) => string;
  color: 'cyan' | 'purple';
}

function CalculatorInput({ label, value, onChange, min, max, step, format, color }: CalculatorInputProps) {
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between">
        <label className="text-white/60 text-sm">{label}</label>
        <span className={`text-lg font-mono ${color === 'cyan' ? 'text-cyan-400' : 'text-purple-400'}`}>
          {format(value)}
        </span>
      </div>
      
      {/* Slider */}
      <div className="relative">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(parseFloat(e.target.value))}
          className="w-full h-2 bg-white/10 rounded-lg appearance-none cursor-pointer slider"
          style={{
            background: `linear-gradient(to right, ${
              color === 'cyan' ? 'rgb(34, 211, 238)' : 'rgb(192, 132, 252)'
            } 0%, ${
              color === 'cyan' ? 'rgb(34, 211, 238)' : 'rgb(192, 132, 252)'
            } ${percentage}%, rgba(255, 255, 255, 0.1) ${percentage}%, rgba(255, 255, 255, 0.1) 100%)`
          }}
        />
      </div>
    </div>
  );
}
export default VaultEconomicsPage;
