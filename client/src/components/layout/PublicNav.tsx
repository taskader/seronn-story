import React from 'react';
import { Lock, ArrowRight } from 'lucide-react';
import { GhostButton, PrimaryButton } from '../ui';

export interface PublicNavProps {
  currentPage?: string;
  onNavigate: (page: string) => void;
  onRequestAccess: () => void;
}

/**
 * Public Navigation
 * 
 * Top navigation for public pages (Home, Request Access, Legal)
 * Clean, minimal, premium aesthetic
 */
export function PublicNav({ currentPage, onNavigate, onRequestAccess }: PublicNavProps) {
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'request-access', label: 'Request Access' }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="text-white hover:text-cyan-400 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-cyan-400 rounded-lg flex items-center justify-center">
                <span className="text-black font-bold text-sm">D</span>
              </div>
              <span className="text-xl tracking-tight">Dayrade V2</span>
            </div>
          </button>

          {/* Nav Items */}
          <div className="flex items-center gap-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`
                  text-sm transition-colors
                  ${currentPage === item.id
                    ? 'text-white'
                    : 'text-white/60 hover:text-white'
                  }
                `}
              >
                {item.label}
              </button>
            ))}

            {/* Vault Entry */}
            <button
              onClick={() => onNavigate('vault-gate')}
              className="flex items-center gap-2 text-sm text-cyan-400/80 hover:text-cyan-400 transition-colors"
            >
              <Lock size={14} />
              <span>Vault</span>
            </button>

            {/* CTA */}
            <PrimaryButton size="sm" icon={ArrowRight} onClick={onRequestAccess}>
              Get Access
            </PrimaryButton>
          </div>
        </div>
      </div>
    </nav>
  );
}
