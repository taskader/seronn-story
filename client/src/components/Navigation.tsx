import { motion } from 'motion/react';
import { Lock, Menu, X, Calendar } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isVaultUnlocked: boolean;
  isVaultPage: boolean;
}

export function Navigation({ currentPage, onNavigate, isVaultUnlocked, isVaultPage }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (pageId: string) => {
    onNavigate(pageId);
    setIsOpen(false);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          {/* Left: Logo + Vault Badge */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => handleNavigate('home')}
              className="text-white text-sm tracking-[0.2em] hover:text-white/80 transition-colors"
            >
              DAYRADE V2
            </button>
            
            {isVaultPage && isVaultUnlocked && (
              <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-cyan-500/10 border border-cyan-500/20 rounded-full">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
                <span className="text-cyan-400 text-xs tracking-wider">VAULT</span>
              </div>
            )}
          </div>

          {/* Right: CTAs */}
          <div className="hidden md:flex items-center gap-3">
            {isVaultPage && isVaultUnlocked ? (
              <>
                <button
                  onClick={() => handleNavigate('home')}
                  className="px-4 py-2 text-white/60 hover:text-white text-sm transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => handleNavigate('vault-home')}
                  className="px-4 py-2 text-white/60 hover:text-white text-sm transition-colors"
                >
                  Vault Index
                </button>
                <button
                  onClick={() => window.open('https://cal.com/dayrade', '_blank')}
                  className="px-5 py-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm rounded-lg hover:bg-cyan-500/20 transition-all duration-200 flex items-center gap-2"
                >
                  <Calendar size={16} />
                  <span>Book Meeting</span>
                </button>
              </>
            ) : (
              <>
                <button
                  onClick={() => handleNavigate('home')}
                  className="px-4 py-2 text-white/60 hover:text-white text-sm transition-colors"
                >
                  Home
                </button>
                <button
                  onClick={() => handleNavigate('legal')}
                  className="px-4 py-2 text-white/60 hover:text-white text-sm transition-colors"
                >
                  Legal
                </button>
                <button
                  onClick={() => handleNavigate('request-access')}
                  className="px-6 py-2.5 bg-white text-black text-sm rounded-lg hover:bg-white/90 transition-all duration-200"
                >
                  Request Access
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-white/80 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed top-[73px] left-0 right-0 z-40 bg-black/95 backdrop-blur-2xl border-b border-white/5 md:hidden"
        >
          <div className="px-6 py-6 space-y-3">
            {isVaultPage && isVaultUnlocked && (
              <div className="flex items-center gap-2 px-3 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg mb-4">
                <div className="w-1.5 h-1.5 bg-cyan-400 rounded-full" />
                <span className="text-cyan-400 text-xs tracking-wider">VAULT ACCESS</span>
              </div>
            )}
            
            <button
              onClick={() => handleNavigate('home')}
              className="w-full text-left px-4 py-3 text-white/60 hover:text-white text-sm transition-colors"
            >
              Home
            </button>
            
            {isVaultPage && isVaultUnlocked && (
              <button
                onClick={() => handleNavigate('vault-home')}
                className="w-full text-left px-4 py-3 text-white/60 hover:text-white text-sm transition-colors"
              >
                Vault Sections
              </button>
            )}
            
            <div className="pt-3 space-y-2">
              {isVaultPage && isVaultUnlocked ? (
                <button
                  onClick={() => window.open('https://cal.com/dayrade', '_blank')}
                  className="w-full px-5 py-3 bg-white/5 border border-white/10 text-white text-sm rounded-lg hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar size={16} />
                  <span>Book Meeting</span>
                </button>
              ) : (
                <button
                  onClick={() => handleNavigate('request-access')}
                  className="w-full px-6 py-3 bg-white text-black text-sm rounded-lg hover:bg-white/90 transition-colors"
                >
                  Request Access
                </button>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}