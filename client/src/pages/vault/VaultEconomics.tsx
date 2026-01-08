import { motion } from "framer-motion";
import { DollarSign, Users, TrendingUp, Building2 } from "lucide-react";
import VaultLayout from "./VaultLayout";

const traditionalTeam = [
  { role: "Video Editor", count: "2-3 FTE", cost: "$180K-$270K" },
  { role: "Social Media Manager", count: "1-2 FTE", cost: "$80K-$160K" },
  { role: "Community Manager", count: "1 FTE", cost: "$70K" },
  { role: "Content Producer", count: "1 FTE", cost: "$90K" },
  { role: "Podcast Producer", count: "0.5 FTE", cost: "$45K" },
  { role: "Engagement Specialist", count: "0.5 FTE", cost: "$40K" }
];

const comparisonMetrics = [
  { label: "Total FTEs Replaced", dayrade: "0 required", traditional: "6+ FTEs" },
  { label: "Content Output", dayrade: "Daily shows + 50+ clips", traditional: "2-3 videos/week" },
  { label: "Social Platforms", dayrade: "10+ simultaneous", traditional: "2-3 managed" },
  { label: "Response Time", dayrade: "< 1 hour", traditional: "4-24 hours" },
  { label: "Scaling Cost", dayrade: "Minimal", traditional: "Linear with output" }
];

export default function VaultEconomics() {
  return (
    <VaultLayout currentSection="economics">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">FINANCIAL ANALYSIS</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-economics-title">
            <DollarSign className="w-8 h-8 text-cyan-400" />
            Economics
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-economics-description">
            Complete operations cost analysis. Dayrade replaces 6+ FTE roles with an autonomous pipeline, dramatically reducing costs while increasing output.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-red-500/5 border border-red-500/20 rounded-xl p-6"
            data-testid="card-traditional-team"
          >
            <div className="flex items-center gap-3 mb-4">
              <Building2 className="w-6 h-6 text-red-400" />
              <h3 className="text-white font-medium">Traditional Team</h3>
            </div>
            <div className="space-y-3">
              {traditionalTeam.map((item, i) => (
                <div key={i} className="flex items-center justify-between gap-2 flex-wrap">
                  <div>
                    <span className="text-white/80 text-sm">{item.role}</span>
                    <span className="text-white/40 text-xs ml-2">({item.count})</span>
                  </div>
                  <span className="text-red-400 font-mono text-sm" data-testid={`cost-traditional-${i}`}>{item.cost}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-red-500/20 flex items-center justify-between gap-2 flex-wrap">
                <span className="text-white font-medium">Total Annual</span>
                <span className="text-red-400 font-mono" data-testid="cost-total-traditional">$505K-$705K+</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6"
            data-testid="card-dayrade-autonomous"
          >
            <div className="flex items-center gap-3 mb-4">
              <TrendingUp className="w-6 h-6 text-emerald-400" />
              <h3 className="text-white font-medium">Dayrade Autonomous</h3>
            </div>
            <div className="space-y-4">
              <p className="text-white/70 text-sm">
                Full automation pipeline with human-in-the-loop approval gates. No dedicated production staff required.
              </p>
              <div className="bg-emerald-500/10 rounded-lg p-4">
                <div className="text-emerald-400 text-3xl font-display font-bold mb-1" data-testid="text-fte-offset">6+ FTE</div>
                <div className="text-white/60 text-sm">Roles automated by AI pipeline</div>
              </div>
              <ul className="space-y-2 text-sm text-white/60">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Video editing and production
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Social media management
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Community engagement
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Content scheduling and distribution
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            Output Comparison
          </h3>
          <div className="bg-white/5 border border-white/10 rounded-xl overflow-hidden" data-testid="table-comparison">
            <div className="grid grid-cols-3 bg-white/5 p-3 text-sm font-medium">
              <div className="text-white/60">Metric</div>
              <div className="text-emerald-400 text-center">Dayrade</div>
              <div className="text-red-400 text-center">Traditional</div>
            </div>
            {comparisonMetrics.map((metric, i) => (
              <div key={i} className="grid grid-cols-3 p-3 border-t border-white/5 text-sm" data-testid={`comparison-row-${i}`}>
                <div className="text-white/80">{metric.label}</div>
                <div className="text-emerald-400 text-center">{metric.dayrade}</div>
                <div className="text-white/40 text-center">{metric.traditional}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-6"
          data-testid="card-key-insight"
        >
          <h3 className="text-cyan-400 font-medium mb-2">Key Insight</h3>
          <p className="text-white/80">
            The employee offset value alone can justify the partnership investment. Add sponsorship revenue, customer acquisition, and brand amplification for comprehensive ROI.
          </p>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
