import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Rocket,
  Search,
  Hammer,
  FlaskConical,
  Zap,
  TrendingUp,
  Globe,
  CheckCircle2,
  BarChart3,
  Users,
  Clock,
  Target,
  ChevronRight,
  Calendar
} from 'lucide-react';
import { NarrativeTimeline, TimelineNode } from '@/components/narrative/NarrativeTimeline';

interface Milestone {
  id: string;
  phase: string;
  title: string;
  duration: string;
  month: string;
  icon: any;
  color: string;
  deliverables: string[];
  metrics: { label: string; target: string }[];
}

const milestones: Milestone[] = [
  {
    id: 'discovery',
    phase: 'Phase 1',
    title: 'Discovery',
    duration: '2 weeks',
    month: 'Month 1',
    icon: Search,
    color: 'from-purple-500/20 to-purple-600/20',
    deliverables: [
      'Partner requirements gathering and stakeholder alignment',
      'Technical infrastructure audit and integration planning',
      'Content strategy definition and editorial guidelines',
      'Success criteria and KPI framework established',
      'Project governance structure and communication protocols'
    ],
    metrics: [
      { label: 'Stakeholder interviews', target: '100% complete' },
      { label: 'Requirements documented', target: 'Signed off' },
      { label: 'Project charter', target: 'Approved' }
    ]
  },
  {
    id: 'clean-room',
    phase: 'Phase 2',
    title: 'Clean Room Build',
    duration: '3.5 months',
    month: 'Month 1-4',
    icon: Hammer,
    color: 'from-blue-500/20 to-blue-600/20',
    deliverables: [
      'V2 platform development with partner-owned codebase',
      'AI content pipeline integration (signal → episode)',
      'Multi-platform social distribution engine',
      'Tournament and rewards system implementation',
      'Source code transfer and documentation delivery'
    ],
    metrics: [
      { label: 'Code coverage', target: '>85%' },
      { label: 'Platform modules', target: '6/6 deployed' },
      { label: 'Documentation', target: 'Complete' },
      { label: 'Partner training', target: '100% team' }
    ]
  },
  {
    id: 'pilot',
    phase: 'Phase 3',
    title: 'Pilot',
    duration: '4 weeks',
    month: 'Month 5',
    icon: FlaskConical,
    color: 'from-cyan-500/20 to-cyan-600/20',
    deliverables: [
      'Closed beta with 500 selected users',
      'First tournament execution with live leaderboard',
      'Content production at 25 episodes/month pace',
      'Social distribution testing across all platforms',
      'Analytics baseline and optimization framework'
    ],
    metrics: [
      { label: 'User activation rate', target: '>60%' },
      { label: 'Tournament completion', target: '>40%' },
      { label: 'Content engagement', target: '>5% CTR' },
      { label: 'System uptime', target: '99.9%' }
    ]
  },
  {
    id: 'launch',
    phase: 'Phase 4',
    title: 'Launch',
    duration: '2 weeks',
    month: 'Month 6',
    icon: Zap,
    color: 'from-green-500/20 to-green-600/20',
    deliverables: [
      'Public launch with full feature set',
      'Marketing campaign activation across channels',
      'First division championship tournament',
      'Community moderation and support systems live',
      'Revenue streams activated (ads, merch, premium)'
    ],
    metrics: [
      { label: 'Week 1 signups', target: '10,000+' },
      { label: 'Tournament entries', target: '2,500+' },
      { label: 'Content views', target: '1M+' },
      { label: 'Revenue generated', target: '$50K+' }
    ]
  },
  {
    id: 'scale',
    phase: 'Phase 5',
    title: 'Scale',
    duration: 'Ongoing',
    month: 'Month 7+',
    icon: TrendingUp,
    color: 'from-yellow-500/20 to-yellow-600/20',
    deliverables: [
      'Production scaled to 50+ episodes per month',
      'User base growth through viral mechanics',
      'Advanced features rollout (merch, premium tiers)',
      'Data-driven optimization and iteration',
      'Partner self-sufficiency and platform ownership'
    ],
    metrics: [
      { label: 'Monthly active users', target: '100K+' },
      { label: 'Content output', target: '50 eps/mo' },
      { label: 'Viral coefficient', target: '>1.5' },
      { label: 'Revenue run rate', target: '$500K/yr' }
    ]
  }
];

const expansionOpportunities = [
  {
    title: 'Platform Expansion',
    description: 'Extend to emerging platforms (Threads, Bluesky, Mastodon)',
    impact: 'Additional 30% reach'
  },
  {
    title: 'Division Tiers',
    description: 'Add Champion and Legend divisions for advanced players',
    impact: 'Increase LTV by 2.5x'
  },
  {
    title: 'International Markets',
    description: 'Launch localized versions for EMEA and APAC',
    impact: '5x addressable market'
  },
  {
    title: 'Multi-Show Universe',
    description: 'Expand beyond drama to gaming, sports, pop culture',
    impact: '10x content volume'
  }
];

export function VaultActivationPlanPage() {
  const [selectedMilestone, setSelectedMilestone] = useState<string | null>(null);

  const selectedData = milestones.find(m => m.id === selectedMilestone);

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-green-400 text-xs tracking-wider mb-6">
          <Rocket size={14} />
          <span>GO-TO-MARKET STRATEGY</span>
        </div>
        <h1 className="text-white mb-4">Activation Plan</h1>
        <p className="text-white/60 text-lg">
          5-month enterprise rollout from discovery to scale
        </p>
      </motion.div>

      {/* Timeline Overview */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gradient-to-br from-green-500/10 to-cyan-600/10 border border-green-500/20 rounded-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-green-400 text-xs tracking-wider mb-2">ROLLOUT TIMELINE</div>
          <h2 className="text-white mb-2">5-Phase Activation</h2>
          <p className="text-white/60 text-sm">Structured approach from requirements to revenue</p>
        </div>

        {/* Timeline visualization */}
        <div className="relative mb-8">
          {/* Timeline line */}
          <div className="absolute top-8 left-0 right-0 h-0.5 bg-gradient-to-r from-purple-500/30 via-cyan-500/30 to-yellow-500/30" />

          {/* Milestone markers */}
          <div className="relative flex justify-between">
            {milestones.map((milestone, index) => {
              const Icon = milestone.icon;
              
              return (
                <motion.div
                  key={milestone.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                  className="flex flex-col items-center flex-1"
                >
                  {/* Icon marker */}
                  <div className={`w-16 h-16 bg-gradient-to-br ${milestone.color} border-2 border-cyan-400 rounded-full flex items-center justify-center backdrop-blur-sm mb-3`}>
                    <Icon size={24} className="text-cyan-400" strokeWidth={1.5} />
                  </div>
                  
                  {/* Label */}
                  <div className="text-center">
                    <div className="text-white text-sm mb-1">{milestone.title}</div>
                    <div className="text-white/40 text-xs">{milestone.month}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Quick stats */}
        <div className="grid md:grid-cols-4 gap-4 pt-8 border-t border-white/10">
          <div className="text-center">
            <div className="text-green-400 text-2xl mb-1">5</div>
            <div className="text-white/60 text-xs">Phases</div>
          </div>
          <div className="text-center">
            <div className="text-green-400 text-2xl mb-1">6</div>
            <div className="text-white/60 text-xs">Months to scale</div>
          </div>
          <div className="text-center">
            <div className="text-green-400 text-2xl mb-1">100K+</div>
            <div className="text-white/60 text-xs">Target MAU</div>
          </div>
          <div className="text-center">
            <div className="text-green-400 text-2xl mb-1">$500K</div>
            <div className="text-white/60 text-xs">Revenue run rate</div>
          </div>
        </div>
      </motion.div>

      {/* Milestone Cards */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-6"
      >
        <div>
          <div className="text-green-400 text-xs tracking-wider mb-2">DETAILED ROADMAP</div>
          <h2 className="text-white mb-2">Phase Breakdown</h2>
          <p className="text-white/60 text-sm">Deliverables and success metrics for each milestone</p>
        </div>

        <div className="space-y-4">
          {milestones.map((milestone, index) => {
            const Icon = milestone.icon;
            
            return (
              <motion.div
                key={milestone.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                className={`bg-gradient-to-br ${milestone.color} backdrop-blur-sm border border-white/10 rounded-xl overflow-hidden hover:border-cyan-500/30 transition-colors`}
              >
                {/* Header */}
                <button
                  onClick={() => setSelectedMilestone(selectedMilestone === milestone.id ? null : milestone.id)}
                  className="w-full p-6 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors"
                >
                  {/* Icon */}
                  <div className="w-16 h-16 bg-cyan-500/20 border border-cyan-500/30 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Icon size={28} className="text-cyan-400" strokeWidth={1.5} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full text-cyan-400 text-xs">
                        {milestone.phase}
                      </div>
                      <div className="text-white/40 text-xs">•</div>
                      <div className="text-white/60 text-xs">{milestone.duration}</div>
                    </div>
                    <h3 className="text-white text-xl mb-1">{milestone.title}</h3>
                    <div className="text-white/60 text-sm">{milestone.month}</div>
                  </div>

                  {/* Arrow */}
                  <motion.div
                    animate={{ rotate: selectedMilestone === milestone.id ? 90 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronRight size={24} className="text-cyan-400" />
                  </motion.div>
                </button>

                {/* Expanded content */}
                {selectedMilestone === milestone.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-white/10"
                  >
                    <div className="p-6 grid md:grid-cols-2 gap-6">
                      {/* Deliverables */}
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <Target size={16} className="text-green-400" />
                          <div className="text-green-400 text-xs tracking-wider">DELIVERABLES</div>
                        </div>
                        <div className="space-y-3">
                          {milestone.deliverables.map((item, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              className="flex items-start gap-2"
                            >
                              <CheckCircle2 size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                              <span className="text-white/80 text-sm leading-relaxed">{item}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Success Metrics */}
                      <div>
                        <div className="flex items-center gap-2 mb-4">
                          <BarChart3 size={16} className="text-cyan-400" />
                          <div className="text-cyan-400 text-xs tracking-wider">SUCCESS METRICS</div>
                        </div>
                        <div className="space-y-3">
                          {milestone.metrics.map((metric, i) => (
                            <motion.div
                              key={i}
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: i * 0.05 }}
                              className="bg-black/40 border border-white/10 rounded-lg p-3"
                            >
                              <div className="flex items-center justify-between">
                                <div className="text-white/60 text-sm">{metric.label}</div>
                                <div className="text-cyan-400 text-sm font-mono">{metric.target}</div>
                              </div>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Expansion Opportunities */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/20 rounded-2xl p-8"
      >
        <div className="flex items-start gap-6 mb-8">
          <div className="p-4 bg-purple-500/20 border border-purple-500/30 rounded-xl flex-shrink-0">
            <Globe size={32} className="text-purple-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-white">Beyond Launch</h2>
              <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400 text-xs">
                Future Roadmap
              </div>
            </div>
            <p className="text-white/80 text-lg leading-relaxed">
              Post-scale expansion opportunities to 10x reach and revenue
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {expansionOpportunities.map((opp, index) => (
            <motion.div
              key={opp.title}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
              className="bg-black/40 border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-colors"
            >
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2 bg-purple-500/20 border border-purple-500/30 rounded-lg flex-shrink-0">
                  <TrendingUp size={20} className="text-purple-400" />
                </div>
                <div className="flex-1">
                  <h3 className="text-white mb-2">{opp.title}</h3>
                  <p className="text-white/60 text-sm mb-3 leading-relaxed">{opp.description}</p>
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                    <Target size={12} className="text-green-400" />
                    <span className="text-green-400 text-xs">{opp.impact}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Expansion timeline */}
        <div className="mt-8 pt-8 border-t border-white/10">
          <div className="text-white/60 text-xs tracking-wider mb-4 text-center">EXPANSION TIMELINE</div>
          <div className="flex items-center justify-between gap-3">
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Calendar size={20} className="text-purple-400" />
              </div>
              <div className="text-white text-sm mb-1">Month 9</div>
              <div className="text-white/40 text-xs">Platform expansion</div>
            </div>
            <ChevronRight size={16} className="text-purple-400" />
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Calendar size={20} className="text-purple-400" />
              </div>
              <div className="text-white text-sm mb-1">Month 12</div>
              <div className="text-white/40 text-xs">Division tiers</div>
            </div>
            <ChevronRight size={16} className="text-purple-400" />
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Calendar size={20} className="text-purple-400" />
              </div>
              <div className="text-white text-sm mb-1">Year 2</div>
              <div className="text-white/40 text-xs">International launch</div>
            </div>
            <ChevronRight size={16} className="text-purple-400" />
            <div className="flex-1 text-center">
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Calendar size={20} className="text-purple-400" />
              </div>
              <div className="text-white text-sm mb-1">Year 3</div>
              <div className="text-white/40 text-xs">Multi-show universe</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Critical Success Factors */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="space-y-6"
      >
        <div>
          <div className="text-green-400 text-xs tracking-wider mb-2">EXECUTION EXCELLENCE</div>
          <h2 className="text-white mb-2">Critical Success Factors</h2>
          <p className="text-white/60 text-sm">Key dependencies for successful activation</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Users size={20} className="text-green-400" />
              <div className="text-white">Partner Commitment</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Dedicated team, clear decision-making authority, and timely stakeholder engagement throughout build and launch.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Clock size={20} className="text-cyan-400" />
              <div className="text-white">Timeline Discipline</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Adherence to phase gates, rapid feedback cycles, and agile adaptation to learnings without scope creep.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <BarChart3 size={20} className="text-purple-400" />
              <div className="text-white">Data-Driven Iteration</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Continuous measurement, transparent reporting, and rapid optimization based on real user behavior and metrics.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Final CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        className="bg-gradient-to-br from-green-500/10 to-cyan-600/10 border border-green-500/20 rounded-2xl p-8 text-center"
      >
        <Rocket size={48} className="text-green-400 mx-auto mb-4" />
        <h2 className="text-white mb-3">Ready to Launch</h2>
        <p className="text-white/60 mb-6 max-w-2xl mx-auto">
          Structured 5-month activation plan from requirements to revenue. Partner-owned platform with proven growth mechanics and clear path to scale.
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-lg">
            <div className="text-green-400 text-xl mb-1">$1.525M</div>
            <div className="text-white/60 text-xs">Year 1 investment</div>
          </div>
          <div className="text-white/40">→</div>
          <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
            <div className="text-cyan-400 text-xl mb-1">100K+</div>
            <div className="text-white/60 text-xs">Target MAU at scale</div>
          </div>
          <div className="text-white/40">→</div>
          <div className="px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-lg">
            <div className="text-purple-400 text-xl mb-1">$500K+</div>
            <div className="text-white/60 text-xs">Revenue run rate</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
export default VaultActivationPlanPage;
