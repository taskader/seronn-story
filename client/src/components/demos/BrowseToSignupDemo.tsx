import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lock, Unlock, Eye, Mail, ArrowRight } from 'lucide-react';
import { HighlightBox } from '../MicroDemo';

export function BrowseToSignupStatic() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="relative aspect-video bg-white/10 border border-white/20 rounded-lg overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-blue-900/30" />
            <div className="absolute inset-0 backdrop-blur-md flex items-center justify-center">
              <Lock size={24} className="text-white/40" />
            </div>
            <div className="absolute bottom-2 left-2 right-2">
              <div className="text-white/60 text-xs truncate">Tournament Clip #{i}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BrowseToSignupHighlight() {
  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <HighlightBox key={i} label={i === 2 ? "Content teaser" : undefined} position="top" pulseColor="yellow">
            <div className="relative aspect-video bg-white/10 border border-white/20 rounded-lg overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-blue-900/30" />
              <div className="absolute inset-0 backdrop-blur-md flex items-center justify-center">
                <Lock size={24} className="text-white/40" />
              </div>
              <div className="absolute bottom-2 left-2 right-2">
                <div className="text-white/60 text-xs truncate">Tournament Clip #{i}</div>
              </div>
            </div>
          </HighlightBox>
        ))}
      </div>
      
      <HighlightBox label="Frictionless unlock" position="top" pulseColor="cyan">
        <div className="bg-white/10 border border-cyan-400 rounded-xl p-6 text-center">
          <div className="text-white mb-2">Sign up to unlock premium content</div>
          <button className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white text-sm transition-colors">
            Continue with Email
          </button>
        </div>
      </HighlightBox>
    </div>
  );
}

export function BrowseToSignupAnimated() {
  const [step, setStep] = useState(0);
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 1000);
      return () => clearTimeout(timer);
    }
    if (step === 2) {
      // Simulate email typing
      const emailText = "player@example.com";
      let currentIndex = 0;
      const typingInterval = setInterval(() => {
        if (currentIndex <= emailText.length) {
          setEmail(emailText.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
        }
      }, 80);
      return () => clearInterval(typingInterval);
    }
    if (step === 3) {
      const timer = setTimeout(() => setStep(4), 1500);
      return () => clearTimeout(timer);
    }
    if (step === 4) {
      const timer = setTimeout(() => {
        setStep(0);
        setEmail('');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="grid grid-cols-3 gap-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <motion.div
            key={i}
            animate={step === 1 && i === 2 ? { scale: [1, 1.05, 1] } : {}}
            className="relative aspect-video bg-white/10 border border-white/20 rounded-lg overflow-hidden cursor-pointer"
            onClick={() => step === 1 && i === 2 && setStep(2)}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 to-blue-900/30" />
            {step < 4 ? (
              <div className="absolute inset-0 backdrop-blur-md flex items-center justify-center">
                <Lock size={24} className="text-white/40" />
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Unlock size={24} className="text-cyan-400" />
              </motion.div>
            )}
            <div className="absolute bottom-2 left-2 right-2">
              <div className="text-white/60 text-xs truncate">Tournament Clip #{i}</div>
            </div>
            {step === 1 && i === 2 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 border-2 border-yellow-400 rounded-lg"
              />
            )}
          </motion.div>
        ))}
      </div>
      
      <AnimatePresence>
        {step >= 2 && step < 4 && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="bg-white/10 border border-white/20 rounded-xl p-6"
          >
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Eye size={24} className="text-cyan-400" />
              </div>
              <h3 className="text-white mb-2">Unlock Premium Content</h3>
              <p className="text-white/60 text-sm">Sign up to access exclusive tournament highlights</p>
            </div>

            <div className="space-y-3">
              <div className="relative">
                <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/40" />
                <input
                  type="email"
                  value={email}
                  readOnly
                  placeholder="Enter your email"
                  className="w-full bg-white/5 border border-white/20 rounded-lg pl-10 pr-4 py-3 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-cyan-400"
                />
              </div>
              
              <motion.button
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white transition-colors"
                animate={step === 3 ? { scale: [1, 0.98, 1] } : {}}
                onClick={() => step === 2 && email && setStep(3)}
                disabled={!email}
              >
                <span>Continue</span>
                <ArrowRight size={16} />
              </motion.button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-400 rounded-xl p-6 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: 360 }}
              transition={{ type: "spring", duration: 0.6 }}
              className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-3"
            >
              <Unlock size={32} className="text-cyan-400" />
            </motion.div>
            <h3 className="text-white mb-2">Welcome! 🎉</h3>
            <p className="text-white/60 text-sm">All content unlocked</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
