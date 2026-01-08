import { motion } from 'motion/react';
import { Users, Code, Server, Shield, Headphones, DollarSign, AlertCircle } from 'lucide-react';

interface CostCategory {
  id: string;
  label: string;
  icon: any;
  traditionalAmount: number;
  dayradeAmount: number;
  color: string;
  description: string;
}

const costCategories: CostCategory[] = [
  {
    id: 'people',
    label: 'People & Labor',
    icon: Users,
    traditionalAmount: 2650000,
    dayradeAmount: 120000, // Minimal ops/support
    color: 'red',
    description: 'Content team, editors, moderators, managers'
  },
  {
    id: 'platform',
    label: 'Platform Build',
    icon: Code,
    traditionalAmount: 850000,
    dayradeAmount: 850000, // Same - still need to build
    color: 'blue',
    description: 'Development, design, product management'
  },
  {
    id: 'infrastructure',
    label: 'Infrastructure & Hosting',
    icon: Server,
    traditionalAmount: 180000,
    dayradeAmount: 380000, // Higher for compute/AI
    color: 'purple',
    description: 'Servers, CDN, databases, streaming infrastructure'
  },
  {
    id: 'compliance',
    label: 'Brand Safety & Compliance',
    icon: Shield,
    traditionalAmount: 140000,
    dayradeAmount: 180000, // Higher for AI moderation tools
    color: 'amber',
    description: 'Legal, moderation tools, content safety systems'
  },
  {
    id: 'support',
    label: 'Support & Community',
    icon: Headphones,
    traditionalAmount: 250000,
    dayradeAmount: 150000, // Reduced but not eliminated
    color: 'green',
    description: 'User support, community management, escalations'
  }
];

export function WhatWeCount() {
  const traditionalTotal = costCategories.reduce((sum, cat) => sum + cat.traditionalAmount, 0);
  const dayradeTotal = costCategories.reduce((sum, cat) => sum + cat.dayradeAmount, 0);
  const maxAmount = Math.max(...costCategories.map(c => Math.max(c.traditionalAmount, c.dayradeAmount)));

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs tracking-wider mb-3">
          <DollarSign size={12} />
          <span>COST TRANSPARENCY</span>
        </div>
        <h3 className="text-white text-xl mb-2">What We Count</h3>
        <p className="text-white/60 text-sm max-w-2xl mx-auto">
          Both models include all operational costs. The difference is labor efficiency, not hidden expenses.
        </p>
      </div>

      {/* Comparison Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Traditional Column */}
        <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-red-500/20">
            <div>
              <div className="text-red-400 text-xs tracking-wider mb-1">TRADITIONAL MODEL</div>
              <div className="text-white text-2xl">${(traditionalTotal / 1000000).toFixed(2)}M</div>
              <div className="text-white/40 text-xs">Annual operating cost</div>
            </div>
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <Users size={24} className="text-red-400" />
            </div>
          </div>

          <div className="space-y-4">
            {costCategories.map((category, index) => {
              const Icon = category.icon;
              const barHeight = (category.traditionalAmount / maxAmount) * 100;
              
              return (
                <motion.div
                  key={`traditional-${category.id}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="space-y-2"
                >
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-white/60" />
                      <span className="text-white/80 text-sm">{category.label}</span>
                    </div>
                    <span className="text-red-400 text-sm font-medium">
                      ${(category.traditionalAmount / 1000).toFixed(0)}K
                    </span>
                  </div>

                  {/* Bar */}
                  <div className="relative h-2 bg-black/40 border border-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${barHeight}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                      className="absolute inset-y-0 left-0 bg-gradient-to-r from-red-500/60 to-red-500/40 rounded-full"
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Dayrade Column */}
        <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-cyan-500/20">
            <div>
              <div className="text-cyan-400 text-xs tracking-wider mb-1">DAYRADE MODEL</div>
              <div className="text-white text-2xl">${(dayradeTotal / 1000000).toFixed(2)}M</div>
              <div className="text-white/40 text-xs">Annual operating cost</div>
            </div>
            <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
              <Code size={24} className="text-cyan-400" />
            </div>
          </div>

          <div className="space-y-4">
            {costCategories.map((category, index) => {
              const Icon = category.icon;
              const barHeight = (category.dayradeAmount / maxAmount) * 100;
              const isReduced = category.dayradeAmount < category.traditionalAmount;
              const isIncreased = category.dayradeAmount > category.traditionalAmount;
              
              return (
                <motion.div
                  key={`dayrade-${category.id}`}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="space-y-2"
                >
                  {/* Category Header */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Icon size={14} className="text-white/60" />
                      <span className="text-white/80 text-sm">{category.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-cyan-400 text-sm font-medium">
                        ${(category.dayradeAmount / 1000).toFixed(0)}K
                      </span>
                      {isReduced && (
                        <span className="text-green-400 text-xs">↓</span>
                      )}
                      {isIncreased && (
                        <span className="text-amber-400 text-xs">↑</span>
                      )}
                    </div>
                  </div>

                  {/* Bar */}
                  <div className="relative h-2 bg-black/40 border border-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${barHeight}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: 0.2 + index * 0.1 }}
                      className={`absolute inset-y-0 left-0 rounded-full ${
                        category.id === 'people' 
                          ? 'bg-gradient-to-r from-green-500/60 to-green-500/40'
                          : 'bg-gradient-to-r from-cyan-500/60 to-cyan-500/40'
                      }`}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Category Details */}
      <div className="grid md:grid-cols-5 gap-4">
        {costCategories.map((category, index) => {
          const Icon = category.icon;
          const savings = category.traditionalAmount - category.dayradeAmount;
          const savingsPercent = Math.round((savings / category.traditionalAmount) * 100);
          
          return (
            <motion.div
              key={`detail-${category.id}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              className={`bg-${category.color}-500/5 border border-${category.color}-500/20 rounded-xl p-4`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`p-1.5 bg-${category.color}-500/20 border border-${category.color}-500/30 rounded`}>
                  <Icon size={14} className={`text-${category.color}-400`} />
                </div>
                <div className={`text-${category.color}-400 text-xs tracking-wider`}>
                  {category.label.toUpperCase()}
                </div>
              </div>
              
              <div className="space-y-1 mb-3">
                <div className="flex items-baseline gap-1">
                  <span className="text-white/40 text-xs">Trad:</span>
                  <span className="text-white text-sm">${(category.traditionalAmount / 1000).toFixed(0)}K</span>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="text-white/40 text-xs">Day:</span>
                  <span className="text-cyan-400 text-sm">${(category.dayradeAmount / 1000).toFixed(0)}K</span>
                </div>
              </div>

              {savings > 0 ? (
                <div className="text-green-400 text-xs">
                  {savingsPercent}% savings
                </div>
              ) : savings < 0 ? (
                <div className="text-amber-400 text-xs">
                  +{Math.abs(savingsPercent)}% more
                </div>
              ) : (
                <div className="text-white/40 text-xs">
                  Same cost
                </div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Key Insight Callout */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-6"
      >
        <div className="flex items-start gap-4">
          <div className="p-2 bg-blue-500/20 border border-blue-500/30 rounded-lg flex-shrink-0">
            <AlertCircle size={20} className="text-blue-400" />
          </div>
          <div className="flex-1">
            <div className="text-white mb-2">Complete Cost Accounting</div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              Both models include identical operational categories. Dayrade doesn't eliminate infrastructure, compliance, or support costs—it dramatically reduces labor costs through autonomous AI systems while maintaining or increasing investment in other operational areas.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="text-green-400 text-xl mb-1">-95%</div>
                <div className="text-white/60 text-xs">People & Labor</div>
                <div className="text-white/40 text-xs mt-1">$2.65M → $120K</div>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="text-amber-400 text-xl mb-1">+111%</div>
                <div className="text-white/60 text-xs">Infrastructure</div>
                <div className="text-white/40 text-xs mt-1">$180K → $380K</div>
              </div>
              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="text-blue-400 text-xl mb-1">Same</div>
                <div className="text-white/60 text-xs">Platform Build</div>
                <div className="text-white/40 text-xs mt-1">$850K → $850K</div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Summary Comparison */}
      <div className="bg-white/5 border border-white/10 rounded-2xl p-8">
        <div className="text-center mb-6">
          <div className="text-white/60 text-xs tracking-wider mb-2">NET ANNUAL SAVINGS</div>
          <div className="text-green-400 text-4xl mb-2">
            ${((traditionalTotal - dayradeTotal) / 1000000).toFixed(2)}M
          </div>
          <div className="text-white/60 text-sm">
            {Math.round(((traditionalTotal - dayradeTotal) / traditionalTotal) * 100)}% reduction in total operating costs
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-3">
            <div className="text-white/60 text-xs tracking-wider">WHAT STAYS THE SAME</div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="text-white/60">Platform development costs</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="text-white/60">User support requirements</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
                <span className="text-white/60">Legal & compliance needs</span>
              </div>
            </div>
          </div>
          <div className="space-y-3">
            <div className="text-white/60 text-xs tracking-wider">WHAT CHANGES</div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-white/60">Content team → AI automation</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-green-400" />
                <span className="text-white/60">Manual ops → Autonomous systems</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span className="text-white/60">Higher compute & AI API costs</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
