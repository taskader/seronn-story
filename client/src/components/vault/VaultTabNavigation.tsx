import React from 'react';
import { Lock, LayoutGrid, Network, Trophy, Video, Megaphone, DollarSign, FileText, LogOut } from 'lucide-react';

export type VaultSection = 
  | 'overview' 
  | 'ecosystem' 
  | 'tournament' 
  | 'content-factory' 
  | 'social-engine' 
  | 'economics' 
  | 'deal-terms';

interface VaultTabNavigationProps {
  currentSection: VaultSection;
  onSectionChange: (section: VaultSection) => void;
  onLogout: () => void;
  children: React.ReactNode;
}

const sections = [
  { id: 'overview', label: 'Overview', icon: LayoutGrid },
  { id: 'ecosystem', label: 'Ecosystem', icon: Network },
  { id: 'tournament', label: 'Tournament', icon: Trophy },
  { id: 'content-factory', label: 'Content Factory', icon: Video },
  { id: 'social-engine', label: 'Social Engine', icon: Megaphone },
  { id: 'economics', label: 'Economics', icon: DollarSign },
  { id: 'deal-terms', label: 'Deal Terms', icon: FileText }
] as const;

/**
 * VaultTabNavigation - Tab-based navigation for Vault pages
 * Horizontal tab layout with locked aesthetic
 */
export function VaultTabNavigation({ currentSection, onSectionChange, onLogout, children }: VaultTabNavigationProps) {
  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Top Bar with Vault Branding */}
      <header className="border-b border-white/10">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="h-16 flex items-center justify-between">
            {/* Vault Logo */}
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/50 rounded-lg flex items-center justify-center">
                <Lock size={18} className="text-cyan-400" />
              </div>
              <div>
                <div className="text-white font-medium">The Vault</div>
                <div className="text-white/40 text-xs">Confidential Access</div>
              </div>
            </div>

            {/* Status + Logout */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-emerald-400 text-xs uppercase tracking-wider">Authenticated</span>
              </div>
              
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-1.5 text-white/40 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-400/30 rounded-lg text-sm transition-all"
              >
                <LogOut size={14} />
                <span>Exit</span>
              </button>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {sections.map((section) => {
              const Icon = section.icon;
              const isActive = currentSection === section.id;
              
              return (
                <button
                  key={section.id}
                  onClick={() => onSectionChange(section.id as VaultSection)}
                  className={`relative flex items-center gap-2 px-4 py-3 text-sm whitespace-nowrap transition-all group ${
                    isActive
                      ? 'text-cyan-400'
                      : 'text-white/60 hover:text-white'
                  }`}
                >
                  <Icon 
                    size={16} 
                    className={`flex-shrink-0 transition-transform group-hover:scale-110 ${
                      isActive ? 'text-cyan-400' : ''
                    }`} 
                  />
                  <span className={isActive ? 'font-medium' : ''}>{section.label}</span>
                  
                  {/* Active underline */}
                  {isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />
                  )}
                  
                  {/* Hover underline */}
                  {!isActive && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-[1440px] mx-auto px-8 py-8">
          {children}
        </div>
      </main>

      {/* Footer Decoration */}
      <footer className="border-t border-white/10 py-4">
        <div className="max-w-[1440px] mx-auto px-8">
          <div className="flex items-center justify-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-cyan-400/30 animate-pulse" />
            <div className="w-1 h-1 rounded-full bg-purple-400/30 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <div className="w-1 h-1 rounded-full bg-emerald-400/30 animate-pulse" style={{ animationDelay: '0.6s' }} />
          </div>
        </div>
      </footer>
    </div>
  );
}
