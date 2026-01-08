import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';
import { CheckCircle2, TrendingDown } from 'lucide-react';

interface StaffRole {
  role: string;
  count: number;
  avgSalary: number;
  daytradeModule: string;
}

const traditionalTeam: StaffRole[] = [
  { role: 'Hosts / Talent', count: 3, avgSalary: 120000, daytradeModule: 'AI Voice Synthesis' },
  { role: 'Producers', count: 4, avgSalary: 95000, daytradeModule: 'Auto-Director Engine' },
  { role: 'Video Editors', count: 6, avgSalary: 75000, daytradeModule: 'Auto-Edit Pipeline' },
  { role: 'Clipping Team', count: 4, avgSalary: 60000, daytradeModule: 'Auto-Clip Algorithm' },
  { role: 'Social Media Managers', count: 5, avgSalary: 70000, daytradeModule: 'Multi-Platform Auto-Post' },
  { role: 'Community Moderators', count: 6, avgSalary: 50000, daytradeModule: 'Tournament System' },
  { role: 'Motion Graphics', count: 3, avgSalary: 85000, daytradeModule: 'Template Engine' },
  { role: 'Analytics Ops', count: 2, avgSalary: 90000, daytradeModule: 'Built-in Analytics' },
  { role: 'Scheduling & Publishing', count: 3, avgSalary: 65000, daytradeModule: 'Auto-Schedule System' },
  { role: 'Live Director', count: 2, avgSalary: 110000, daytradeModule: '24/7 Live Automation' },
];

const daytradeV2Cost = {
  conservative: 1600000, // ~$1.6M per year
  aggressive: 1600000,   // Same infrastructure, just more output
};

function AnimatedNumber({ value, prefix = '$', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const duration = 1500;
    const steps = 60;
    const increment = value / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current += increment;
      if (step >= steps) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [value]);

  const formatted = displayValue.toLocaleString();
  
  return (
    <span className="tabular-nums">
      {prefix}{formatted}{suffix}
    </span>
  );
}

export function ReplacementAuditTable() {
  const [scenario, setScenario] = useState<'conservative' | 'aggressive'>('conservative');
  
  const totalTraditional = traditionalTeam.reduce((sum, role) => sum + (role.count * role.avgSalary), 0);
  const totalStaff = traditionalTeam.reduce((sum, role) => sum + role.count, 0);
  const savings = totalTraditional - daytradeV2Cost[scenario];
  const savingsPercent = ((savings / totalTraditional) * 100).toFixed(0);

  return (
    <div className="space-y-8">
      {/* Toggle */}
      <div className="flex items-center justify-center gap-4">
        <span className="text-white/60 text-sm">Output Scenario:</span>
        <div className="inline-flex bg-white/5 border border-white/10 rounded-lg p-1">
          <button
            onClick={() => setScenario('conservative')}
            className={`px-6 py-2 rounded-md text-sm transition-all ${
              scenario === 'conservative'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'text-white/60 hover:text-white/80'
            }`}
          >
            Conservative
          </button>
          <button
            onClick={() => setScenario('aggressive')}
            className={`px-6 py-2 rounded-md text-sm transition-all ${
              scenario === 'aggressive'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                : 'text-white/60 hover:text-white/80'
            }`}
          >
            24/7 Output
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_auto_1fr] gap-8 items-start">
        {/* Left: Traditional Team */}
        <div className="bg-white/5 border border-red-500/20 rounded-2xl overflow-hidden">
          <div className="bg-red-500/10 border-b border-red-500/20 px-6 py-4">
            <div className="text-red-400 text-xs tracking-wider mb-1">TRADITIONAL MEDIA TEAM</div>
            <div className="text-white text-2xl">
              {totalStaff} Staff · <AnimatedNumber value={totalTraditional} />
            </div>
            <div className="text-red-400/60 text-xs mt-1">Annual Cost</div>
          </div>

          {/* Role table */}
          <div className="divide-y divide-white/10">
            {traditionalTeam.map((role, index) => (
              <motion.div
                key={role.role}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-6 py-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1">
                    <div className="text-white text-sm mb-1">{role.role}</div>
                    <div className="text-white/40 text-xs">
                      {role.count} × ${(role.avgSalary / 1000).toFixed(0)}K/yr
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-red-400 text-sm">
                      ${((role.count * role.avgSalary) / 1000).toFixed(0)}K
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total */}
          <div className="bg-red-500/10 border-t border-red-500/20 px-6 py-5">
            <div className="flex items-center justify-between">
              <div className="text-white/60 text-sm">Annual Total</div>
              <div className="text-red-400 text-2xl">
                <AnimatedNumber value={totalTraditional} />
              </div>
            </div>
          </div>
        </div>

        {/* Arrow Indicator */}
        <div className="hidden lg:flex items-center justify-center py-12">
          <div className="flex flex-col items-center gap-2">
            <TrendingDown size={32} className="text-cyan-400" strokeWidth={1.5} />
            <div className="text-cyan-400 text-sm tracking-wider">-{savingsPercent}%</div>
          </div>
        </div>

        {/* Right: Dayrade V2 */}
        <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl overflow-hidden">
          <div className="bg-cyan-500/10 border-b border-cyan-500/20 px-6 py-4">
            <div className="text-cyan-400 text-xs tracking-wider mb-1">DAYRADE V2 AUTONOMOUS</div>
            <div className="text-white text-2xl">
              1 License · <AnimatedNumber value={daytradeV2Cost[scenario]} />
            </div>
            <div className="text-cyan-400/60 text-xs mt-1">Annual Cost</div>
          </div>

          {/* Module mapping */}
          <div className="divide-y divide-white/10">
            {traditionalTeam.map((role, index) => (
              <motion.div
                key={role.role}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="px-6 py-4 hover:bg-white/5 transition-colors"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 size={14} className="text-cyan-400 flex-shrink-0" strokeWidth={2} />
                      <div className="text-white text-sm">{role.daytradeModule}</div>
                    </div>
                    <div className="text-white/40 text-xs pl-5">
                      Replaces {role.count}× {role.role}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-cyan-400 text-sm">Included</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Total */}
          <div className="bg-cyan-500/10 border-t border-cyan-500/20 px-6 py-5">
            <div className="flex items-center justify-between mb-3">
              <div className="text-white/60 text-sm">Annual Total</div>
              <div className="text-cyan-400 text-2xl">
                <AnimatedNumber value={daytradeV2Cost[scenario]} />
              </div>
            </div>
            <div className="flex items-center justify-between pt-3 border-t border-cyan-500/20">
              <div className="text-white/40 text-xs">Annual Savings</div>
              <div className="text-cyan-400">
                <AnimatedNumber value={savings} /> ({savingsPercent}%)
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scenario Details */}
      <AnimatePresence mode="wait">
        <motion.div
          key={scenario}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="bg-white/5 border border-white/10 rounded-xl p-6"
        >
          <div className="grid md:grid-cols-3 gap-6 text-center">
            {scenario === 'conservative' ? (
              <>
                <div>
                  <div className="text-white/50 text-xs mb-2">Weekly Output</div>
                  <div className="text-white text-xl mb-1">7 Episodes</div>
                  <div className="text-cyan-400 text-xs">1 per day</div>
                </div>
                <div>
                  <div className="text-white/50 text-xs mb-2">Live Hours</div>
                  <div className="text-white text-xl mb-1">40-60 hrs/week</div>
                  <div className="text-cyan-400 text-xs">Market hours</div>
                </div>
                <div>
                  <div className="text-white/50 text-xs mb-2">Platform Distribution</div>
                  <div className="text-white text-xl mb-1">8+ Platforms</div>
                  <div className="text-cyan-400 text-xs">Automated cross-post</div>
                </div>
              </>
            ) : (
              <>
                <div>
                  <div className="text-white/50 text-xs mb-2">Weekly Output</div>
                  <div className="text-white text-xl mb-1">14-21 Episodes</div>
                  <div className="text-cyan-400 text-xs">2-3 per day</div>
                </div>
                <div>
                  <div className="text-white/50 text-xs mb-2">Live Hours</div>
                  <div className="text-white text-xl mb-1">168 hrs/week</div>
                  <div className="text-cyan-400 text-xs">24/7 continuous</div>
                </div>
                <div>
                  <div className="text-white/50 text-xs mb-2">Platform Distribution</div>
                  <div className="text-white text-xl mb-1">12+ Platforms</div>
                  <div className="text-cyan-400 text-xs">Global time zones</div>
                </div>
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
