import React, { useState } from 'react';
import { Lock, AlertCircle, ArrowRight } from 'lucide-react';
import { PrimaryButton } from '../ui';

interface VaultGateProps {
  onAuthenticate: (code: string) => void;
  onRequestAccess: () => void;
  error?: string;
}

/**
 * VaultGate - Premium password entry screen
 * Simple, secure aesthetic without gimmicks
 */
export function VaultGate({ onAuthenticate, onRequestAccess, error }: VaultGateProps) {
  const [code, setCode] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!code.trim()) return;

    setIsSubmitting(true);
    await onAuthenticate(code);
    setIsSubmitting(false);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-8">
      <div className="w-full max-w-md">
        {/* Lock Icon Header */}
        <div className="flex justify-center mb-8">
          <div className="relative">
            {/* Outer glow ring */}
            <div className="absolute inset-0 rounded-full bg-cyan-400/20 blur-2xl animate-pulse" />
            
            {/* Lock container */}
            <div className="relative w-20 h-20 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border-2 border-cyan-400/50 rounded-2xl flex items-center justify-center">
              <Lock size={32} className="text-cyan-400" />
            </div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-3 mb-12">
          <h1 className="text-white text-3xl">The Vault</h1>
          <p className="text-white/60">
            The Vault is reserved for qualified partners. Enter access code.
          </p>
        </div>

        {/* Password Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Input Field */}
          <div className="space-y-2">
            <input
              type="password"
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Access code"
              disabled={isSubmitting}
              className="w-full bg-white/5 border-2 border-white/20 rounded-xl px-6 py-4 text-white text-center text-lg font-mono tracking-wider placeholder:text-white/30 focus:border-cyan-400 focus:outline-none transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              autoFocus
            />
            
            {/* Error Message */}
            {error && (
              <div className="flex items-center gap-2 text-red-400 text-sm px-2">
                <AlertCircle size={14} />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Submit Button */}
          <PrimaryButton
            type="submit"
            size="lg"
            icon={ArrowRight}
            disabled={!code.trim() || isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Verifying...' : 'Enter Vault'}
          </PrimaryButton>
        </form>

        {/* Request Access Link */}
        <div className="mt-8 text-center">
          <button
            onClick={onRequestAccess}
            className="text-white/40 hover:text-cyan-400 text-sm transition-colors inline-flex items-center gap-2 group"
          >
            <span>Don't have access?</span>
            <span className="group-hover:translate-x-1 transition-transform">Request Access →</span>
          </button>
        </div>

        {/* Bottom Decoration */}
        <div className="mt-16 flex items-center justify-center gap-2">
          <div className="w-2 h-2 rounded-full bg-cyan-400/30" />
          <div className="w-2 h-2 rounded-full bg-purple-400/30" />
          <div className="w-2 h-2 rounded-full bg-emerald-400/30" />
        </div>
      </div>
    </div>
  );
}
