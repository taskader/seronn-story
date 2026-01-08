import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Bell, Share2, Check } from 'lucide-react';
import { HighlightBox } from '../MicroDemo';
import { TwitterGlyph, FacebookGlyph, LinkedInGlyph } from '../Icons';

export function NotificationShareStatic() {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Bell size={20} className="text-cyan-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm mb-2">
              <span className="opacity-100">@ProGamer123</span> just hit a 5-kill streak in your tournament
            </p>
            <div className="text-white/40 text-xs">2 minutes ago</div>
          </div>
          <button className="p-2 hover:bg-white/5 rounded-lg transition-colors flex-shrink-0">
            <Share2 size={16} className="text-white/60" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function NotificationShareHighlight() {
  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Bell size={20} className="text-cyan-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm mb-2">
              <span className="opacity-100">@ProGamer123</span> just hit a 5-kill streak in your tournament
            </p>
            <div className="text-white/40 text-xs">2 minutes ago</div>
          </div>
          <HighlightBox label="One-tap share" position="top" pulseColor="cyan">
            <button className="p-2 hover:bg-white/5 rounded-lg transition-colors flex-shrink-0">
              <Share2 size={16} className="text-cyan-400" />
            </button>
          </HighlightBox>
        </div>
      </div>
    </div>
  );
}

export function NotificationShareAnimated() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timer1 = setTimeout(() => setStep(1), 500);
    const timer2 = setTimeout(() => setStep(2), 1500);
    const timer3 = setTimeout(() => setStep(3), 3000);
    const timer4 = setTimeout(() => setStep(0), 4500);
    
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [step]);

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-cyan-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
            <Bell size={20} className="text-cyan-400" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white text-sm mb-2">
              <span className="opacity-100">@ProGamer123</span> just hit a 5-kill streak in your tournament
            </p>
            <div className="text-white/40 text-xs">2 minutes ago</div>
          </div>
          <motion.button 
            className="p-2 hover:bg-white/5 rounded-lg transition-colors flex-shrink-0 relative"
            animate={step === 1 ? { scale: [1, 1.1, 1] } : {}}
            onClick={() => setStep(2)}
          >
            <Share2 size={16} className="text-cyan-400" />
          </motion.button>
        </div>
      </div>

      {/* Share Menu */}
      {step >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="mt-4 bg-white/10 border border-white/20 rounded-xl p-4"
        >
          <div className="text-white/60 text-xs mb-3">Share highlight to:</div>
          <div className="grid grid-cols-3 gap-2">
            {[
              { icon: TwitterGlyph, label: 'Twitter', color: 'text-blue-400' },
              { icon: FacebookGlyph, label: 'Facebook', color: 'text-blue-500' },
              { icon: LinkedInGlyph, label: 'LinkedIn', color: 'text-blue-600' },
            ].map((platform, i) => (
              <motion.button
                key={platform.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex flex-col items-center gap-2 p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg transition-colors"
              >
                <platform.icon size={24} className={platform.color} />
                <span className="text-white/60 text-xs">{platform.label}</span>
              </motion.button>
            ))}
          </div>
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-3 flex items-center justify-center gap-2 text-green-400 text-sm"
            >
              <Check size={16} />
              <span>Shared!</span>
            </motion.div>
          )}
        </motion.div>
      )}
    </div>
  );
}
