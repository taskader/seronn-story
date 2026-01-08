import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Cpu,
  Brain,
  Video,
  Factory,
  Megaphone,
  Trophy,
  MousePointerClick,
  ArrowRight,
  Database,
  Radio,
  Link2,
  UserCheck,
  Lock,
  FileCode,
  Sparkles,
  ChevronRight,
  Zap
} from 'lucide-react';

interface Module {
  id: string;
  title: string;
  icon: any;
  analogy: string;
  description: string;
  color: string;
}

const coreModules: Module[] = [
  {
    id: 'newsroom-brain',
    title: 'Newsroom Brain',
    icon: Brain,
    analogy: 'Editorial intelligence that never sleeps',
    description: 'Monitors signals, identifies patterns, and decides what becomes content',
    color: 'from-purple-500/20 to-purple-600/20'
  },
  {
    id: 'director',
    title: 'Director',
    icon: Video,
    analogy: 'Creative decision-maker',
    description: 'Orchestrates content creation, manages editorial flow and quality',
    color: 'from-blue-500/20 to-blue-600/20'
  },
  {
    id: 'content-factory',
    title: 'Content Factory',
    icon: Factory,
    analogy: 'Production line that runs 24/7',
    description: 'Transforms raw signals into finished episodes and viral clips',
    color: 'from-cyan-500/20 to-cyan-600/20'
  },
  {
    id: 'social-engine',
    title: 'Social Engine',
    icon: Megaphone,
    analogy: 'Distribution network',
    description: 'Publishes content across all platforms with optimal formatting',
    color: 'from-green-500/20 to-green-600/20'
  },
  {
    id: 'tournament-broadcast',
    title: 'Tournament Broadcast',
    icon: Trophy,
    analogy: 'Live scoreboard system',
    description: 'Real-time competition tracking and leaderboard updates',
    color: 'from-yellow-500/20 to-yellow-600/20'
  },
  {
    id: 'website-conversion',
    title: 'Website Conversion',
    icon: MousePointerClick,
    analogy: 'Funnel optimization engine',
    description: 'Guides visitors from discovery to verified participation',
    color: 'from-orange-500/20 to-orange-600/20'
  }
];

const integrationPoints = [
  {
    id: 'data-in',
    title: 'Data In',
    icon: Database,
    description: 'Partner feeds signals, preferences, and custom datasets',
    color: 'text-cyan-400'
  },
  {
    id: 'stream-out',
    title: 'Stream Out',
    icon: Radio,
    description: 'Live content feed delivered via API or embed',
    color: 'text-green-400'
  },
  {
    id: 'partner-embed',
    title: 'Partner Embed',
    icon: Link2,
    description: 'White-label widget for partner properties',
    color: 'text-purple-400'
  },
  {
    id: 'account-linking',
    title: 'Account Linking',
    icon: UserCheck,
    description: 'Optional identity verification for verified tier',
    color: 'text-yellow-400'
  }
];

export function VaultTechArchitecturePage() {
  const [selectedModule, setSelectedModule] = useState<string | null>(null);

  const selectedModuleData = coreModules.find(m => m.id === selectedModule);

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
          <Cpu size={14} />
          <span>SYSTEM OVERVIEW</span>
        </div>
        <h1 className="text-white mb-4">Tech Architecture</h1>
        <p className="text-white/60 text-lg">
          Modular black-box system designed for scale and partner flexibility
        </p>
      </motion.div>

      {/* Black Box Diagram */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border border-cyan-500/20 rounded-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-2">SYSTEM ARCHITECTURE</div>
          <h2 className="text-white mb-2">6 Core Modules</h2>
          <p className="text-white/60 text-sm">Black-box design for maximum flexibility</p>
        </div>

        {/* Module Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {coreModules.map((module, index) => {
            const Icon = module.icon;
            
            return (
              <motion.button
                key={module.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                onClick={() => setSelectedModule(module.id)}
                className={`group relative bg-gradient-to-br ${module.color} backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all text-left`}
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-4">
                  <Icon size={24} className="text-cyan-400" strokeWidth={1.5} />
                </div>

                {/* Title */}
                <h3 className="text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {module.title}
                </h3>

                {/* Analogy */}
                <p className="text-cyan-400 text-sm mb-3">
                  {module.analogy}
                </p>

                {/* Description */}
                <p className="text-white/60 text-sm leading-relaxed">
                  {module.description}
                </p>

                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
                  backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />

                {/* Arrow indicator */}
                <ChevronRight size={16} className="absolute top-6 right-6 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </motion.button>
            );
          })}
        </div>

        {/* Data Flow Visualization */}
        <div className="bg-black/40 border border-white/10 rounded-xl p-6">
          <div className="text-white/60 text-xs tracking-wider mb-4 text-center">SIMPLIFIED DATA FLOW</div>
          <div className="flex items-center justify-between gap-3">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
              className="flex-1 text-center"
            >
              <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Database size={20} className="text-purple-400" />
              </div>
              <div className="text-white text-sm">Signals</div>
              <div className="text-white/40 text-xs">Raw data</div>
            </motion.div>

            <ArrowRight size={20} className="text-cyan-400 flex-shrink-0" />

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
              className="flex-1 text-center"
            >
              <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Cpu size={20} className="text-cyan-400" />
              </div>
              <div className="text-white text-sm">Black Box</div>
              <div className="text-white/40 text-xs">Processing</div>
            </motion.div>

            <ArrowRight size={20} className="text-cyan-400 flex-shrink-0" />

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 }}
              className="flex-1 text-center"
            >
              <div className="w-12 h-12 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Radio size={20} className="text-green-400" />
              </div>
              <div className="text-white text-sm">Content</div>
              <div className="text-white/40 text-xs">Distribution</div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Clean Room Build Callout */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="bg-gradient-to-br from-green-500/10 to-cyan-600/10 border border-green-500/20 rounded-2xl p-8"
      >
        <div className="flex items-start gap-6">
          <div className="p-4 bg-green-500/20 border border-green-500/30 rounded-xl flex-shrink-0">
            <Lock size={32} className="text-green-400" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <h2 className="text-white">Clean Room Build</h2>
              <div className="px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-xs">
                Partner-First
              </div>
            </div>
            <p className="text-white/80 mb-6 text-lg leading-relaxed">
              Partner owns V2 source code and digital personalities. Full control, zero lock-in.
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <FileCode size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white text-sm mb-1">Source Code Ownership</div>
                    <div className="text-white/60 text-xs">
                      Partner receives complete V2 codebase with full rights
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Sparkles size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white text-sm mb-1">Digital Personalities</div>
                    <div className="text-white/60 text-xs">
                      All AI models, brand assets, and show IP transfer to partner
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Zap size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white text-sm mb-1">Zero Lock-In</div>
                    <div className="text-white/60 text-xs">
                      Partner can operate independently or expand relationship
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-lg p-4">
                <div className="flex items-start gap-3">
                  <Lock size={20} className="text-green-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-white text-sm mb-1">Clean Room Process</div>
                    <div className="text-white/60 text-xs">
                      Built to spec with partner governance from day one
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Integration Points */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="space-y-6"
      >
        <div>
          <div className="text-cyan-400 text-xs tracking-wider mb-2">PARTNER INTEGRATION</div>
          <h2 className="text-white mb-2">4 Integration Points</h2>
          <p className="text-white/60 text-sm">Flexible connection options for any partner environment</p>
        </div>

        <div className="grid md:grid-cols-2 gap-4">
          {integrationPoints.map((point, index) => {
            const Icon = point.icon;
            
            return (
              <motion.div
                key={point.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 transition-colors"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg flex-shrink-0">
                    <Icon size={24} className={point.color} strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white mb-2">{point.title}</h3>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Integration Flow Diagram */}
        <div className="bg-gradient-to-br from-cyan-500/10 to-purple-600/10 border border-cyan-500/20 rounded-xl p-8">
          <div className="text-center mb-6">
            <div className="text-cyan-400 text-xs tracking-wider mb-2">INTEGRATION FLOW</div>
            <h3 className="text-white">Partner Connection Model</h3>
          </div>

          <div className="relative">
            {/* Partner Box */}
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-32 bg-purple-500/20 border-2 border-purple-500/30 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-purple-400 text-xs mb-1">Partner</div>
                <div className="text-white text-sm">Systems</div>
              </div>
            </div>

            {/* Dayrade Box */}
            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500/20 border-2 border-cyan-500/30 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <div className="text-cyan-400 text-xs mb-1">Dayrade</div>
                <div className="text-white text-sm">Platform</div>
              </div>
            </div>

            {/* Connection Lines */}
            <div className="mx-32 py-16 space-y-3">
              {integrationPoints.map((point, index) => {
                const Icon = point.icon;
                const isInbound = point.id === 'data-in';
                
                return (
                  <motion.div
                    key={point.id}
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    transition={{ delay: 0.8 + index * 0.1 }}
                    className="relative"
                  >
                    <div className="flex items-center gap-3">
                      {/* Arrow line */}
                      <div className={`flex-1 h-0.5 bg-gradient-to-r ${
                        isInbound 
                          ? 'from-purple-500/30 to-cyan-500/30' 
                          : 'from-cyan-500/30 to-purple-500/30'
                      }`} />
                      
                      {/* Icon badge */}
                      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-black border border-white/20 rounded-full flex items-center gap-2">
                        <Icon size={14} className={point.color} />
                        <span className="text-white text-xs">{point.title}</span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>

      {/* System Principles */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="space-y-6"
      >
        <div>
          <div className="text-cyan-400 text-xs tracking-wider mb-2">DESIGN PRINCIPLES</div>
          <h2 className="text-white mb-2">Built for Partners</h2>
          <p className="text-white/60 text-sm">Every decision optimizes for partner success</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="text-cyan-400 text-2xl mb-3">Modular</div>
            <p className="text-white/60 text-sm">
              Each module operates independently. Partner can replace, extend, or remove any component.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="text-cyan-400 text-2xl mb-3">Scalable</div>
            <p className="text-white/60 text-sm">
              Architecture handles 10 users or 10 million. Auto-scaling infrastructure with no manual intervention.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="text-cyan-400 text-2xl mb-3">Transparent</div>
            <p className="text-white/60 text-sm">
              Black-box design with clear inputs and outputs. No hidden dependencies or vendor lock-in.
            </p>
          </motion.div>
        </div>
      </motion.div>

      {/* Module Detail Modal */}
      {selectedModuleData && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedModule(null)}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 flex items-center justify-center p-8"
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-black border border-white/10 rounded-2xl p-8 max-w-2xl w-full"
          >
            <div className="flex items-start gap-6 mb-6">
              <div className={`p-4 bg-gradient-to-br ${selectedModuleData.color} border border-cyan-500/30 rounded-xl`}>
                {(() => {
                  const Icon = selectedModuleData.icon;
                  return <Icon size={32} className="text-cyan-400" strokeWidth={1.5} />;
                })()}
              </div>
              <div className="flex-1">
                <h2 className="text-white mb-2">{selectedModuleData.title}</h2>
                <p className="text-cyan-400 mb-3">{selectedModuleData.analogy}</p>
                <p className="text-white/60">{selectedModuleData.description}</p>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-xl p-6 mb-6">
              <div className="text-white/60 text-xs tracking-wider mb-3">BLACK BOX APPROACH</div>
              <p className="text-white/80 text-sm leading-relaxed">
                This module operates as an independent black box. Partner can integrate via API, 
                replace with custom implementation, or extend functionality without touching other modules.
              </p>
            </div>

            <button
              onClick={() => setSelectedModule(null)}
              className="w-full px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
export default VaultTechArchitecturePage;
