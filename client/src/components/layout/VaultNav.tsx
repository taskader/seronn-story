import React from 'react';
import { 
  Home,
  Network, 
  Trophy, 
  Video, 
  Users, 
  DollarSign, 
  FileText,
  Lock,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import { GhostButton } from '../ui';

export interface VaultNavItem {
  id: string;
  label: string;
  icon: React.ElementType;
  locked?: boolean;
}

export interface VaultNavProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  onBackToPublic: () => void;
}

const vaultPages: VaultNavItem[] = [
  { id: 'vault-overview', label: 'Overview', icon: Home },
  { id: 'vault-ecosystem', label: 'Ecosystem', icon: Network },
  { id: 'vault-tournament', label: 'Tournament', icon: Trophy },
  { id: 'vault-content', label: 'Content Factory', icon: Video },
  { id: 'vault-social', label: 'Social Engine', icon: Users },
  { id: 'vault-economics', label: 'Economics', icon: DollarSign },
  { id: 'vault-deal', label: 'Deal Terms', icon: FileText }
];

/**
 * Vault Navigation
 * 
 * Sidebar navigation for locked Vault content
 * Shows locked state for protected pages
 */
export function VaultNav({ currentPage, onNavigate, onLogout, onBackToPublic }: VaultNavProps) {
  return (
    <nav className="fixed top-0 left-0 bottom-0 w-64 bg-black border-r border-white/10 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
            <span className="text-black font-bold text-sm">D</span>
          </div>
          <span className="text-white text-lg tracking-tight">Dayrade V2</span>
        </div>
        
        <div className="flex items-center gap-2 px-3 py-2 bg-cyan-400/10 border border-cyan-400/30 rounded-lg">
          <Lock size={12} className="text-cyan-400" />
          <span className="text-cyan-400 text-xs uppercase tracking-wider">Vault Access</span>
        </div>
      </div>

      {/* Navigation Items */}
      <div className="flex-1 overflow-y-auto py-6">
        <div className="px-3 space-y-1">
          {vaultPages.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            const isLocked = item.locked;

            return (
              <button
                key={item.id}
                onClick={() => !isLocked && onNavigate(item.id)}
                disabled={isLocked}
                className={`
                  w-full flex items-center gap-3 px-3 py-2.5 rounded-lg
                  text-sm transition-all duration-200
                  ${isActive 
                    ? 'bg-cyan-400 text-black shadow-lg shadow-cyan-400/30' 
                    : isLocked
                      ? 'text-white/30 cursor-not-allowed'
                      : 'text-white/60 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                <Icon size={16} />
                <span className="flex-1 text-left">{item.label}</span>
                {isLocked && <Lock size={12} className="opacity-50" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Actions */}
      <div className="p-6 border-t border-white/10 space-y-3">
        <button
          onClick={onBackToPublic}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-white/60 hover:text-white hover:bg-white/5 rounded-lg transition-all"
        >
          <ArrowLeft size={14} />
          <span>Back to Public</span>
        </button>
        
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400/80 hover:text-red-400 hover:bg-red-500/5 rounded-lg transition-all"
        >
          <LogOut size={14} />
          <span>Lock Vault</span>
        </button>
      </div>
    </nav>
  );
}
