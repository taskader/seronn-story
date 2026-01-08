import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Users, Check, Zap, Trophy } from 'lucide-react';
import { HighlightBox } from '../MicroDemo';

export function OneClickJoinStatic() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/20 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white mb-1">Weekend Blitz Tournament</h3>
            <div className="text-white/60 text-sm">$500 Prize Pool • Starts in 2h</div>
          </div>
          <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <Trophy size={24} className="text-yellow-400" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-white text-lg mb-1">24/32</div>
            <div className="text-white/60 text-xs">Players</div>
          </div>
          <div className="text-center">
            <div className="text-white text-lg mb-1">$15</div>
            <div className="text-white/60 text-xs">Entry Fee</div>
          </div>
          <div className="text-center">
            <div className="text-white text-lg mb-1">3v3</div>
            <div className="text-white/60 text-xs">Format</div>
          </div>
        </div>

        <button className="w-full px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white transition-colors flex items-center justify-center gap-2">
          <Zap size={16} />
          <span>Join Tournament</span>
        </button>
      </div>
    </div>
  );
}

export function OneClickJoinHighlight() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/20 rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white mb-1">Weekend Blitz Tournament</h3>
            <div className="text-white/60 text-sm">$500 Prize Pool • Starts in 2h</div>
          </div>
          <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <Trophy size={24} className="text-yellow-400" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <div className="text-white text-lg mb-1">24/32</div>
            <div className="text-white/60 text-xs">Players</div>
          </div>
          <div className="text-center">
            <div className="text-white text-lg mb-1">$15</div>
            <div className="text-white/60 text-xs">Entry Fee</div>
          </div>
          <div className="text-center">
            <div className="text-white text-lg mb-1">3v3</div>
            <div className="text-white/60 text-xs">Format</div>
          </div>
        </div>

        <HighlightBox label="Instant registration" position="top" pulseColor="cyan">
          <button className="w-full px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white transition-colors flex items-center justify-center gap-2">
            <Zap size={16} />
            <span>Join Tournament</span>
          </button>
        </HighlightBox>
      </div>
    </div>
  );
}

export function OneClickJoinAnimated() {
  const [step, setStep] = useState(0);
  const [playerCount, setPlayerCount] = useState(24);

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 800);
      return () => clearTimeout(timer);
    }
    if (step === 2) {
      const timer = setTimeout(() => setStep(3), 1000);
      return () => clearTimeout(timer);
    }
    if (step === 3) {
      setPlayerCount(25);
      const timer = setTimeout(() => {
        setStep(0);
        setPlayerCount(24);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 border border-white/20 rounded-xl p-6 relative overflow-hidden">
        {/* Success wave effect */}
        {step === 3 && (
          <motion.div
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 3, opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 bg-cyan-500/20 rounded-xl"
          />
        )}

        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white mb-1">Weekend Blitz Tournament</h3>
            <div className="text-white/60 text-sm">$500 Prize Pool • Starts in 2h</div>
          </div>
          <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex items-center justify-center">
            <Trophy size={24} className="text-yellow-400" />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4">
          <div className="text-center">
            <motion.div 
              className="text-white text-lg mb-1"
              animate={step === 3 ? { scale: [1, 1.2, 1] } : {}}
            >
              {playerCount}/32
            </motion.div>
            <div className="text-white/60 text-xs">Players</div>
          </div>
          <div className="text-center">
            <div className="text-white text-lg mb-1">$15</div>
            <div className="text-white/60 text-xs">Entry Fee</div>
          </div>
          <div className="text-center">
            <div className="text-white text-lg mb-1">3v3</div>
            <div className="text-white/60 text-xs">Format</div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {step < 2 && (
            <motion.button
              key="join-button"
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white transition-colors flex items-center justify-center gap-2"
              animate={step === 1 ? { scale: [1, 1.02, 1] } : {}}
              transition={{ duration: 0.5 }}
              onClick={() => step === 1 && setStep(2)}
            >
              <Zap size={16} />
              <span>Join Tournament</span>
            </motion.button>
          )}

          {step === 2 && (
            <motion.div
              key="processing"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full px-6 py-3 bg-cyan-500/50 rounded-lg text-white flex items-center justify-center gap-2"
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              >
                <Zap size={16} />
              </motion.div>
              <span>Joining...</span>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-3"
            >
              <div className="w-full px-6 py-3 bg-green-500/20 border border-green-400 rounded-lg text-green-400 flex items-center justify-center gap-2">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", duration: 0.6 }}
                >
                  <Check size={16} />
                </motion.div>
                <span>You're in!</span>
              </div>

              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                transition={{ delay: 0.3 }}
                className="bg-white/5 border border-white/10 rounded-lg p-4"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full" />
                  <div>
                    <div className="text-white text-sm">You</div>
                    <div className="text-white/60 text-xs">Player #25</div>
                  </div>
                </div>
                <div className="text-white/60 text-xs">
                  Tournament bracket will be shared 30 minutes before start
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
