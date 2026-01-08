import { motion } from 'framer-motion';
import { Lock, Home, Map, Factory, Share2, Globe, Trophy, Repeat, Palette, Grid3x3, Cpu, DollarSign, Rocket, HelpCircle, Shirt, Code, CheckCircle2, Layers, Clock, Package } from 'lucide-react';

interface VaultPage {
  id: string;
  title: string;
  icon: any;
  outcome: string;
}

export const vaultPages: VaultPage[] = [
  { id: 'vault-home', title: 'Vault Home', icon: Home, outcome: 'Executive overview & navigation' },
  { id: 'vault-journey', title: 'The Journey', icon: Map, outcome: '15 stages from signal to viral loop' },
  { id: 'vault-operations', title: 'Daily Operations', icon: Clock, outcome: 'Market-day runbook & automation levels' },
  { id: 'vault-content-factory', title: 'Content Factory', icon: Factory, outcome: 'Zero-staff autonomous production' },
  { id: 'vault-social-engine', title: 'Social Engine', icon: Share2, outcome: '8+ platforms, auto-posted during market hours' },
  { id: 'vault-website-conversion', title: 'Website Conversion', icon: Globe, outcome: 'Traffic → email → tournament funnel' },
  { id: 'vault-live-tournaments', title: 'Live Tournaments', icon: Trophy, outcome: 'Real-time prediction gameplay' },
  { id: 'vault-rewards-growth', title: 'Rewards & Growth', icon: Repeat, outcome: 'Viral loops & retention mechanics' },
  { id: 'vault-identity-merch', title: 'Identity & Merch', icon: Shirt, outcome: 'Player Cards + branded gear' },
  { id: 'vault-economics', title: 'Economics', icon: DollarSign, outcome: 'Total operations efficiency analysis' },
  { id: 'vault-tech-architecture', title: 'Tech Architecture', icon: Code, outcome: 'System design & infrastructure' },
  { id: 'vault-activation-plan', title: 'Activation Plan', icon: CheckCircle2, outcome: '5-month build roadmap' },
  { id: 'vault-feature-library', title: 'Feature Library', icon: Layers, outcome: '100+ features cataloged' },
  { id: 'vault-component-library', title: 'Component Library', icon: Package, outcome: 'Reusable narrative components' },
  { id: 'vault-faq', title: 'FAQ', icon: HelpCircle, outcome: 'Questions answered' }
];

interface VaultNavigationProps {
  currentPage: string;
  isUnlocked: boolean;
  onNavigate: (page: string) => void;
}

export function VaultNavigation({ currentPage, isUnlocked, onNavigate }: VaultNavigationProps) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-sm sticky top-32">
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-cyan-400 text-xs tracking-wider mb-1">VAULT</div>
          <h3 className="text-white">Navigation</h3>
        </div>
        {!isUnlocked && (
          <div className="px-3 py-1 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-xs flex items-center gap-1.5">
            <Lock size={12} />
            <span>Locked</span>
          </div>
        )}
      </div>

      <nav className="space-y-1">
        {vaultPages.map((page, index) => {
          const isActive = currentPage === page.id;
          const Icon = page.icon;

          return (
            <motion.button
              key={page.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
              onClick={() => isUnlocked && onNavigate(page.id)}
              disabled={!isUnlocked}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                isUnlocked
                  ? isActive
                    ? 'bg-cyan-500/20 border border-cyan-500/30 text-cyan-400'
                    : 'hover:bg-white/5 text-white/80 hover:text-white'
                  : 'opacity-50 cursor-not-allowed text-white/40'
              }`}
            >
              <Icon size={18} strokeWidth={1.5} className="flex-shrink-0" />
              <div className="flex-1 text-left">
                <div className="text-sm">{page.title}</div>
              </div>
              {!isUnlocked && <Lock size={14} className="flex-shrink-0" />}
            </motion.button>
          );
        })}
      </nav>
    </div>
  );
}