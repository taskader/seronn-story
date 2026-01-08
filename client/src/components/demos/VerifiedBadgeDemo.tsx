import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Check, Shield, Zap, Star } from 'lucide-react';
import { HighlightBox } from '../MicroDemo';

export function VerifiedBadgeStatic() {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white">ProGamer2024</span>
            </div>
            <div className="text-white/60 text-sm">Level 45 • 1,234 followers</div>
          </div>
        </div>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">Tournament Wins</span>
            <span className="text-white">12</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">Total Earnings</span>
            <span className="text-white">$5,420</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">Win Rate</span>
            <span className="text-white">68%</span>
          </div>
        </div>

        <button className="w-full px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white text-sm transition-colors">
          Unlock Verified Badge
        </button>
      </div>
    </div>
  );
}

export function VerifiedBadgeHighlight() {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full" />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white">ProGamer2024</span>
            </div>
            <div className="text-white/60 text-sm">Level 45 • 1,234 followers</div>
          </div>
        </div>
        
        <HighlightBox label="Auto-qualifies at 10 wins" position="top" pulseColor="green">
          <div className="space-y-2 mb-4 p-3 bg-white/5 rounded-lg">
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/60">Tournament Wins</span>
              <span className="text-green-400">12 ✓</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/60">Total Earnings</span>
              <span className="text-white">$5,420</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-white/60">Win Rate</span>
              <span className="text-white">68%</span>
            </div>
          </div>
        </HighlightBox>

        <HighlightBox label="One-click verification" position="top" pulseColor="cyan">
          <button className="w-full px-4 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 rounded-lg text-cyan-400 text-sm transition-colors">
            Unlock Verified Badge
          </button>
        </HighlightBox>
      </div>
    </div>
  );
}

export function VerifiedBadgeAnimated() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 800);
      return () => clearTimeout(timer);
    }
    if (step === 2) {
      const timer = setTimeout(() => setStep(3), 1200);
      return () => clearTimeout(timer);
    }
    if (step === 3) {
      const timer = setTimeout(() => {
        setStep(0);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-6 relative overflow-hidden">
        {/* Celebration particles */}
        {step === 3 && (
          <>
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  opacity: 1, 
                  scale: 0,
                  x: '50%',
                  y: '50%'
                }}
                animate={{ 
                  opacity: 0, 
                  scale: 1,
                  x: `${50 + Math.cos(i * 30 * Math.PI / 180) * 200}%`,
                  y: `${50 + Math.sin(i * 30 * Math.PI / 180) * 200}%`
                }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="absolute w-2 h-2 bg-cyan-400 rounded-full"
                style={{ left: 0, top: 0 }}
              />
            ))}
          </>
        )}

        <div className="flex items-center gap-4 mb-4">
          <div className="relative w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full">
            {step >= 3 && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", duration: 0.6 }}
                className="absolute -bottom-1 -right-1 w-6 h-6 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center border-2 border-black"
              >
                <Check size={12} className="text-white" />
              </motion.div>
            )}
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-white">ProGamer2024</span>
              {step >= 3 && (
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", duration: 0.6, delay: 0.1 }}
                  className="flex items-center gap-1 px-2 py-0.5 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400 rounded-full"
                >
                  <Shield size={12} className="text-cyan-400" />
                  <span className="text-cyan-400 text-xs">Verified</span>
                </motion.div>
              )}
            </div>
            <div className="text-white/60 text-sm">Level 45 • 1,234 followers</div>
          </div>
        </div>
        
        <motion.div
          animate={step === 1 ? { 
            boxShadow: ['0 0 0 0 rgba(34, 197, 94, 0)', '0 0 0 4px rgba(34, 197, 94, 0.2)', '0 0 0 0 rgba(34, 197, 94, 0)']
          } : {}}
          transition={{ duration: 1.5, repeat: step === 1 ? Infinity : 0 }}
          className="space-y-2 mb-4 p-3 bg-white/5 rounded-lg"
        >
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">Tournament Wins</span>
            <motion.span 
              className="text-green-400"
              animate={step === 1 ? { scale: [1, 1.1, 1] } : {}}
              transition={{ duration: 0.5 }}
            >
              12 ✓
            </motion.span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">Total Earnings</span>
            <span className="text-white">$5,420</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-white/60">Win Rate</span>
            <span className="text-white">68%</span>
          </div>
        </motion.div>

        {step < 3 && (
          <motion.button
            className="w-full px-4 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 rounded-lg text-cyan-400 text-sm transition-colors"
            animate={step === 1 ? { scale: [1, 1.02, 1] } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
            onClick={() => step === 1 && setStep(2)}
          >
            {step === 2 ? (
              <span className="flex items-center justify-center gap-2">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                >
                  <Zap size={16} />
                </motion.div>
                <span>Verifying...</span>
              </span>
            ) : (
              'Unlock Verified Badge'
            )}
          </motion.button>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            <div className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400 rounded-lg p-4 text-center">
              <div className="flex items-center justify-center gap-2 text-cyan-400 mb-2">
                <Star size={16} />
                <span className="text-sm">Badge Unlocked!</span>
              </div>
              <p className="text-white/60 text-xs">
                Your profile now shows verified status
              </p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
