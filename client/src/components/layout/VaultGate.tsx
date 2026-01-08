import React, { useState } from 'react';
import { Lock, ArrowRight, AlertCircle, Eye, EyeOff } from 'lucide-react';
import { PrimaryButton, SecondaryButton, SectionTitle, Footnote, Card } from '../ui';

export interface VaultGateProps {
  onUnlock: (password: string) => void;
  onCancel: () => void;
  error?: string;
}

/**
 * Vault Gate - Password Protection Screen
 * 
 * Velvet rope gating pattern with blurred preview and lock icons
 * Premium feel: Bloomberg Terminal meets exclusive access
 */
export function VaultGate({ onUnlock, onCancel, error }: VaultGateProps) {
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate async password check
    setTimeout(() => {
      onUnlock(password);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center relative overflow-hidden">
      {/* Background Pattern - Blurred */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 via-transparent to-transparent blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-400/5 rounded-full blur-3xl" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-md px-8">
        <div className="space-y-8">
          {/* Lock Icon */}
          <div className="flex justify-center">
            <div className="w-20 h-20 bg-cyan-400/10 border border-cyan-400/30 rounded-2xl flex items-center justify-center">
              <Lock size={40} className="text-cyan-400" />
            </div>
          </div>

          {/* Title */}
          <SectionTitle 
            eyebrow="Restricted Access"
            title="Vault Entry"
            subtitle="13 detailed breakdowns of the entire system"
            align="center"
          />

          {/* Password Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <Card>
              <div className="space-y-4">
                {/* Password Input */}
                <div className="space-y-2">
                  <label htmlFor="password" className="text-sm text-white/60 block">
                    Access Password
                  </label>
                  <div className="relative">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your vault password"
                      className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 transition-all"
                      autoFocus
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/60 transition-colors"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="flex items-start gap-2 px-4 py-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                    <AlertCircle size={16} className="text-red-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-red-400">{error}</p>
                  </div>
                )}
              </div>
            </Card>

            {/* Actions */}
            <div className="flex gap-3">
              <SecondaryButton 
                onClick={onCancel}
                fullWidth
                type="button"
                disabled={isLoading}
              >
                Cancel
              </SecondaryButton>
              <PrimaryButton 
                type="submit"
                fullWidth
                icon={ArrowRight}
                disabled={!password || isLoading}
              >
                {isLoading ? 'Unlocking...' : 'Unlock Vault'}
              </PrimaryButton>
            </div>
          </form>

          {/* Info Cards */}
          <div className="grid grid-cols-2 gap-3">
            <Card className="text-center p-4">
              <div className="text-cyan-400 text-2xl mb-1">13</div>
              <div className="text-xs text-white/60">Pages</div>
            </Card>
            <Card className="text-center p-4">
              <div className="text-cyan-400 text-2xl mb-1">$2.16M</div>
              <div className="text-xs text-white/60">Deal Value</div>
            </Card>
          </div>

          {/* Footnote */}
          <div className="text-center space-y-2">
            <Footnote>
              Password access provided after meeting booking
            </Footnote>
            <button
              onClick={() => window.open('https://calendly.com', '_blank')}
              className="text-sm text-cyan-400/80 hover:text-cyan-400 transition-colors"
            >
              Schedule the Architect →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
