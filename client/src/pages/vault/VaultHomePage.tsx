import { motion } from 'framer-motion';
import { Unlock, ChevronRight, Map, DollarSign, Blocks, Trophy, Zap, Server, Target, Clock } from 'lucide-react';

import { useLocation } from 'wouter';

interface VaultHomePageProps {
  isUnlocked?: boolean;
  onNavigate?: (page: string) => void;
}

const guidedPath = [
  {
    id: 'vault-journey',
    title: 'The Journey',
    step: 1,
    icon: Map,
    outcome: '15 stages from signal scraping to viral loop',
    preview: 'Content discovery → AI processing → Multi-platform distribution'
  },
  {
    id: 'vault-operations',
    title: 'Daily Operations',
    step: 2,
    icon: Clock,
    outcome: 'Market-day runbook & automation levels',
    preview: 'Pre-market → Live hours → Post-market → Overnight operations'
  },
  {
    id: 'vault-economics',
    title: 'Economics',
    step: 3,
    icon: DollarSign,
    outcome: 'Total operations efficiency analysis',
    preview: 'Complete cost transparency, 58% reduction, infinite scaling'
  },
  {
    id: 'vault-content-factory',
    title: 'Content Factory',
    step: 4,
    icon: Blocks,
    outcome: 'Zero-staff production at scale',
    preview: 'Automated scraping → AI episodes → Viral clips'
  },
  {
    id: 'vault-social-engine',
    title: 'Distribution Engine',
    step: 5,
    icon: Zap,
    outcome: '8+ platforms, auto-posted during market hours',
    preview: 'YouTube, TikTok, Instagram, X, Facebook, LinkedIn, Reddit, Discord'
  },
  {
    id: 'vault-live-tournaments',
    title: 'Live Tournaments',
    step: 6,
    icon: Trophy,
    outcome: 'Gamified engagement drives retention',
    preview: 'Real-time leaderboards, 3-tier divisions, rewards system'
  },
  {
    id: 'vault-tech-architecture',
    title: 'Tech Architecture',
    step: 7,
    icon: Server,
    outcome: 'Cloud-native, infinitely scalable infrastructure',
    preview: 'Microservices, real-time processing, cost-efficient design'
  },
  {
    id: 'vault-activation-plan',
    title: 'Activation Plan',
    step: 8,
    icon: Target,
    outcome: '5-month build roadmap',
    preview: 'Phase 1: Clean room → Phase 2: Scale operations'
  }
];

export function VaultHomePage({ isUnlocked = true, onNavigate }: VaultHomePageProps) {
  const [, navigate] = useLocation();
  
  const handleNavigate = (pageId: string) => {
    if (onNavigate) {
      onNavigate(pageId);
    } else {
      const routeMap: Record<string, string> = {
        'vault-journey': '/vault/journey',
        'vault-operations': '/vault/operations',
        'vault-economics': '/vault/economics',
        'vault-content-factory': '/vault/content',
        'vault-social-engine': '/vault/social',
        'vault-live-tournaments': '/vault/tournament',
        'vault-tech-architecture': '/vault/tech',
        'vault-activation-plan': '/vault/activation',
        'vault-activation': '/vault/activation',
        'vault-player-cards': '/vault/identity',
        'vault-roadmap': '/vault/activation',
        'vault-metrics': '/vault/economics',
        'vault-team': '/vault/tech',
        'vault-legal': '/vault/faq',
      };
      navigate(routeMap[pageId] || '/vault');
    }
  };

  if (!isUnlocked) {
    return null;
  }

  return (
    <div className="space-y-12">
      {/* Welcome Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
          <Unlock size={14} />
          <span>VAULT UNLOCKED</span>
        </div>
        <h1 className="text-white mb-4">Executive Dashboard</h1>
        <p className="text-white/60 text-lg">
          Follow the recommended path to understand the complete Dayrade V2 ecosystem.
        </p>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid grid-cols-2 gap-6"
      >
        {[
          { label: 'Investment', value: '$1.65M', desc: 'Enterprise license' },
          { label: 'Cost Savings', value: '58%', desc: 'vs traditional team' },
          { label: 'Royalty', value: '5%', desc: 'Revenue share' },
          { label: 'Timeline', value: '90 days', desc: 'To activation' },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-8 text-center"
          >
            <div className="text-white/50 text-xs mb-3">{stat.label}</div>
            <div className="text-white text-4xl mb-2">{stat.value}</div>
            <div className="text-cyan-400 text-sm">{stat.desc}</div>
          </motion.div>
        ))}
      </motion.div>

      {/* Recommended Path Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-6"
      >
        {/* Section Header */}
        <div className="flex items-center justify-between">
          <div>
            <div className="text-cyan-400 text-xs tracking-wider mb-2">RECOMMENDED PATH</div>
            <h2 className="text-white">Guided Story Journey</h2>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
            <div className="text-white/60 text-sm">Progress:</div>
            <div className="text-cyan-400">0/{guidedPath.length}</div>
          </div>
        </div>

        {/* Progress Indicator */}
        <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
          <div className="flex items-center gap-3">
            {guidedPath.map((item, index) => (
              <div key={item.id} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-sm mb-2">
                    {item.step}
                  </div>
                  <div className="text-white/60 text-xs text-center">{item.title}</div>
                </div>
                {index < guidedPath.length - 1 && (
                  <div className="h-px bg-white/10 flex-1 mb-8" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Guided Path Cards */}
        <div className="space-y-4">
          {guidedPath.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                onClick={() => handleNavigate(item.id)}
                className="group w-full bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all"
              >
                <div className="flex items-start gap-6">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                      <span className="text-cyan-400 text-lg">{item.step}</span>
                    </div>
                  </div>

                  {/* Preview Image Placeholder */}
                  <div className="flex-shrink-0 w-48 h-32 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-white/10 rounded-lg overflow-hidden relative">
                    {/* Grid pattern */}
                    <div className="absolute inset-0 opacity-20" style={{
                      backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
                      backgroundSize: '12px 12px'
                    }} />
                    
                    {/* Icon overlay */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <Icon size={32} className="text-cyan-400/40" strokeWidth={1.5} />
                    </div>

                    {/* Subtle glow */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon size={20} className="text-cyan-400" strokeWidth={1.5} />
                      <h3 className="text-white text-xl group-hover:text-cyan-400 transition-colors">
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-cyan-400 mb-3 leading-relaxed">
                      {item.outcome}
                    </p>
                    <p className="text-white/60 text-sm leading-relaxed">
                      {item.preview}
                    </p>
                  </div>

                  {/* Arrow */}
                  <div className="flex-shrink-0 self-center">
                    <ChevronRight 
                      size={24} 
                      className="text-white/40 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" 
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* All Pages Quick Access */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.4 }}
        className="pt-8 border-t border-white/10"
      >
        <div className="text-center mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-2">FULL ACCESS</div>
          <h2 className="text-white mb-2">All Vault Pages</h2>
          <p className="text-white/60 text-sm">
            Jump directly to any section you need
          </p>
        </div>
        
        <div className="grid grid-cols-3 gap-4">
          {[
            { id: 'vault-player-cards', title: 'Player Cards', desc: 'Affiliate system' },
            { id: 'vault-roadmap', title: 'Product Roadmap', desc: 'Development timeline' },
            { id: 'vault-metrics', title: 'Success Metrics', desc: 'KPI dashboard' },
            { id: 'vault-team', title: 'Team & Execution', desc: 'Who builds it' },
            { id: 'vault-legal', title: 'Legal & IP', desc: 'Ownership structure' },
            { id: 'vault-activation', title: 'Activation Plan', desc: '90-day GTM' },
          ].map((page, i) => (
            <motion.button
              key={page.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 1.5 + i * 0.05 }}
              onClick={() => handleNavigate(page.id)}
              className="text-left p-4 bg-white/5 border border-white/10 rounded-lg hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all"
            >
              <div className="text-white mb-1 text-sm">{page.title}</div>
              <div className="text-white/60 text-xs">{page.desc}</div>
            </motion.button>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default VaultHomePage;
