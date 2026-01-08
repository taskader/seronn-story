import React, { useState } from 'react';
import { Lock, LayoutGrid, Network, Trophy, Video, Megaphone, DollarSign, FileText, LogOut } from 'lucide-react';

export type VaultSection = 
  | 'overview' 
  | 'ecosystem' 
  | 'tournament' 
  | 'content-factory' 
  | 'social-engine' 
  | 'economics' 
  | 'deal-terms';

interface VaultLayoutProps {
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
 * VaultLayout - Navigation wrapper for Vault pages
 * Features sidebar navigation with locked aesthetic
 */
export function VaultLayout({ currentSection, onSectionChange, onLogout, children }: VaultLayoutProps) {
  return (
    <div className="min-h-screen bg-black flex">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-white/10 flex flex-col">
        {/* Vault Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/50 rounded-lg flex items-center justify-center">
              <Lock size={18} className="text-cyan-400" />
            </div>
            <div>
              <div className="text-white font-medium">The Vault</div>
              <div className="text-white/40 text-xs">Confidential Access</div>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-4 space-y-1">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = currentSection === section.id;
            
            return (
              <button
                key={section.id}
                onClick={() => onSectionChange(section.id as VaultSection)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition-all group ${
                  isActive
                    ? 'bg-cyan-500/20 border border-cyan-400/50 text-cyan-400'
                    : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                }`}
              >
                <Icon 
                  size={18} 
                  className={`flex-shrink-0 transition-transform group-hover:scale-110 ${
                    isActive ? 'text-cyan-400' : ''
                  }`} 
                />
                <span className={isActive ? 'font-medium' : ''}>{section.label}</span>
                
                {/* Active indicator */}
                {isActive && (
                  <div className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-white/10">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm text-white/40 hover:text-red-400 hover:bg-red-500/10 border border-transparent hover:border-red-400/30 transition-all group"
          >
            <LogOut size={18} className="flex-shrink-0 transition-transform group-hover:scale-110" />
            <span>Exit Vault</span>
          </button>
        </div>

        {/* Sidebar Footer Decoration */}
        <div className="p-4 border-t border-white/10">
          <div className="flex items-center justify-center gap-1.5">
            <div className="w-1 h-1 rounded-full bg-cyan-400/30 animate-pulse" />
            <div className="w-1 h-1 rounded-full bg-purple-400/30 animate-pulse" style={{ animationDelay: '0.3s' }} />
            <div className="w-1 h-1 rounded-full bg-emerald-400/30 animate-pulse" style={{ animationDelay: '0.6s' }} />
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto">
        {/* Top Bar */}
        <header className="h-16 border-b border-white/10 flex items-center justify-between px-8">
          <div className="flex items-center gap-4">
            {/* Section Indicator */}
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <Lock size={14} />
              <span className="uppercase tracking-wider">Vault</span>
              <span>/</span>
              <span className="text-cyan-400">
                {sections.find(s => s.id === currentSection)?.label}
              </span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 text-xs uppercase tracking-wider">Authenticated</span>
          </div>
        </header>

        {/* Content */}
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
