import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Zap, TrendingUp, Users, MessageCircle, Gift } from 'lucide-react';
import { HighlightBox } from '../MicroDemo';

export function LiveStreamOverlayStatic() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="relative aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl overflow-hidden border border-white/20">
        {/* Stream content placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/40 text-sm">Live Tournament Stream</div>
        </div>

        {/* Top overlay - Stream info */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-red-500 rounded text-white text-xs flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              <span>LIVE</span>
            </div>
            <div className="px-3 py-1 bg-black/60 backdrop-blur rounded text-white/80 text-xs flex items-center gap-1.5">
              <Users size={12} />
              <span>1.2K watching</span>
            </div>
          </div>
        </div>

        {/* Bottom overlay - Chat preview */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-black/60 backdrop-blur rounded-lg p-3 space-y-2">
            <div className="text-white/80 text-xs">
              <span className="text-cyan-400">@Viewer1:</span> Amazing play! 🔥
            </div>
            <div className="text-white/80 text-xs">
              <span className="text-purple-400">@Viewer2:</span> Let's go!
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LiveStreamOverlayHighlight() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="relative aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl overflow-hidden border border-white/20">
        {/* Stream content placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/40 text-sm">Live Tournament Stream</div>
        </div>

        {/* Top overlay - Stream info */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-red-500 rounded text-white text-xs flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              <span>LIVE</span>
            </div>
            <div className="px-3 py-1 bg-black/60 backdrop-blur rounded text-white/80 text-xs flex items-center gap-1.5">
              <Users size={12} />
              <span>1.2K watching</span>
            </div>
          </div>
        </div>

        {/* Highlight moment alert */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <HighlightBox label="AI detects epic moment" position="top" pulseColor="yellow">
            <div className="px-6 py-4 bg-yellow-500/20 backdrop-blur border border-yellow-400 rounded-xl flex items-center gap-3">
              <Zap size={24} className="text-yellow-400" />
              <div>
                <div className="text-white text-sm">Triple Kill Streak!</div>
                <div className="text-yellow-400 text-xs">Clip auto-generated</div>
              </div>
            </div>
          </HighlightBox>
        </div>

        {/* Bottom overlay - Chat preview */}
        <div className="absolute bottom-4 left-4 right-4">
          <HighlightBox label="Real-time engagement" position="bottom" pulseColor="cyan">
            <div className="bg-black/60 backdrop-blur rounded-lg p-3 space-y-2">
              <div className="text-white/80 text-xs">
                <span className="text-cyan-400">@Viewer1:</span> Amazing play! 🔥
              </div>
              <div className="text-white/80 text-xs">
                <span className="text-purple-400">@Viewer2:</span> Let's go!
              </div>
            </div>
          </HighlightBox>
        </div>
      </div>
    </div>
  );
}

export function LiveStreamOverlayAnimated() {
  const [step, setStep] = useState(0);
  const [viewers, setViewers] = useState(1200);
  const [messages, setMessages] = useState<Array<{ user: string; text: string; color: string }>>([
    { user: '@Viewer1', text: 'Amazing play! 🔥', color: 'text-cyan-400' },
    { user: '@Viewer2', text: "Let's go!", color: 'text-purple-400' },
  ]);

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 1000);
      return () => clearTimeout(timer);
    }
    if (step === 1) {
      // Epic moment detected
      const timer = setTimeout(() => setStep(2), 2500);
      return () => clearTimeout(timer);
    }
    if (step === 2) {
      // Viewer spike
      const interval = setInterval(() => {
        setViewers(v => Math.min(v + 50, 1500));
      }, 50);
      
      // Add chat messages
      setTimeout(() => {
        setMessages(prev => [...prev, { user: '@Viewer3', text: 'INSANE!!! 🤯', color: 'text-green-400' }]);
      }, 300);
      setTimeout(() => {
        setMessages(prev => [...prev, { user: '@Viewer4', text: 'Clip that!', color: 'text-yellow-400' }]);
      }, 600);
      setTimeout(() => {
        setMessages(prev => [...prev, { user: '@Viewer5', text: '200 IQ play', color: 'text-blue-400' }]);
      }, 900);

      const timer = setTimeout(() => setStep(3), 2000);
      return () => {
        clearInterval(interval);
        clearTimeout(timer);
      };
    }
    if (step === 3) {
      const timer = setTimeout(() => {
        setStep(0);
        setViewers(1200);
        setMessages([
          { user: '@Viewer1', text: 'Amazing play! 🔥', color: 'text-cyan-400' },
          { user: '@Viewer2', text: "Let's go!", color: 'text-purple-400' },
        ]);
      }, 2500);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="relative aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 rounded-xl overflow-hidden border border-white/20">
        {/* Stream content placeholder */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-white/40 text-sm">Live Tournament Stream</div>
        </div>

        {/* Flash effect for epic moment */}
        {step === 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 0.3, times: [0, 0.5, 1] }}
            className="absolute inset-0 bg-yellow-400"
          />
        )}

        {/* Top overlay - Stream info */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <div className="flex items-center gap-2">
            <div className="px-3 py-1 bg-red-500 rounded text-white text-xs flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
              <span>LIVE</span>
            </div>
            <motion.div 
              className="px-3 py-1 bg-black/60 backdrop-blur rounded text-white/80 text-xs flex items-center gap-1.5"
              animate={step >= 2 ? { scale: [1, 1.1, 1] } : {}}
            >
              <Users size={12} />
              <span>{(viewers / 1000).toFixed(1)}K watching</span>
              {step >= 2 && (
                <motion.div
                  initial={{ opacity: 0, x: -5 }}
                  animate={{ opacity: 1, x: 0 }}
                >
                  <TrendingUp size={12} className="text-green-400" />
                </motion.div>
              )}
            </motion.div>
          </div>
        </div>

        {/* Epic moment alert */}
        <AnimatePresence>
          {step >= 1 && step <= 2 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: -20 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
            >
              <div className="px-6 py-4 bg-yellow-500/20 backdrop-blur-xl border-2 border-yellow-400 rounded-xl flex items-center gap-3 shadow-2xl">
                <motion.div
                  animate={{ rotate: [0, -10, 10, -10, 0], scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5 }}
                >
                  <Zap size={24} className="text-yellow-400" />
                </motion.div>
                <div>
                  <div className="text-white">Triple Kill Streak!</div>
                  <div className="text-yellow-400 text-xs">Clip auto-generated</div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gift/donation notification */}
        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            className="absolute top-20 right-4"
          >
            <div className="px-4 py-3 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur border border-purple-400 rounded-lg flex items-center gap-3">
              <Gift size={20} className="text-purple-400" />
              <div>
                <div className="text-white text-sm">@MegaFan sent $50!</div>
                <div className="text-white/60 text-xs">"Epic moment!"</div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Bottom overlay - Chat */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="bg-black/60 backdrop-blur rounded-lg p-3 space-y-2 max-h-32 overflow-hidden">
            <AnimatePresence mode="popLayout">
              {messages.slice(-4).map((msg, i) => (
                <motion.div
                  key={`${msg.user}-${i}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="text-white/80 text-xs"
                >
                  <span className={msg.color}>{msg.user}:</span> {msg.text}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
