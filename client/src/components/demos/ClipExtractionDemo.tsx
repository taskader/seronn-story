import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Scissors, Check, Download } from 'lucide-react';
import { HighlightBox } from '../MicroDemo';

export function ClipExtractionStatic() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl overflow-hidden">
        {/* Video Player Mock */}
        <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 relative flex items-center justify-center">
          <div className="text-white/40 text-sm">Live Tournament Stream</div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/10 rounded-full h-1">
                <div className="bg-cyan-400 h-1 rounded-full" style={{ width: '45%' }} />
              </div>
              <div className="text-white/60 text-xs">2:30 / 5:45</div>
            </div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="p-4 flex items-center justify-between">
          <div className="text-white text-sm">Epic 5K Clutch Moment</div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg transition-colors">
            <Scissors size={16} className="text-white/60" />
            <span className="text-white/80 text-sm">Create Clip</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export function ClipExtractionHighlight() {
  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl overflow-hidden">
        {/* Video Player Mock */}
        <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 relative flex items-center justify-center">
          <div className="text-white/40 text-sm">Live Tournament Stream</div>
          
          {/* Highlight Selection */}
          <HighlightBox label="AI detects highlight" position="top" pulseColor="yellow">
            <div className="absolute inset-0 bg-yellow-400/10 border-4 border-yellow-400 m-8 rounded-lg" />
          </HighlightBox>
          
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/10 rounded-full h-1 relative">
                <div className="bg-cyan-400 h-1 rounded-full" style={{ width: '45%' }} />
                {/* Selection range */}
                <div className="absolute top-0 h-1 bg-yellow-400 rounded-full" style={{ left: '40%', width: '10%' }} />
              </div>
              <div className="text-white/60 text-xs">2:30 / 5:45</div>
            </div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="p-4 flex items-center justify-between">
          <div className="text-white text-sm">Epic 5K Clutch Moment</div>
          <HighlightBox label="One-click extract" position="top" pulseColor="cyan">
            <button className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 rounded-lg transition-colors">
              <Scissors size={16} className="text-cyan-400" />
              <span className="text-cyan-400 text-sm">Create Clip</span>
            </button>
          </HighlightBox>
        </div>
      </div>
    </div>
  );
}

export function ClipExtractionAnimated() {
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 500);
      return () => clearTimeout(timer);
    }
    if (step === 2) {
      // Processing animation
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            clearInterval(interval);
            setTimeout(() => setStep(3), 500);
            return 100;
          }
          return p + 2;
        });
      }, 30);
      return () => clearInterval(interval);
    }
    if (step === 3) {
      const timer = setTimeout(() => {
        setStep(0);
        setProgress(0);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="bg-white/10 border border-white/20 rounded-xl overflow-hidden">
        {/* Video Player Mock */}
        <div className="aspect-video bg-gradient-to-br from-purple-900/50 to-blue-900/50 relative flex items-center justify-center">
          <div className="text-white/40 text-sm">Live Tournament Stream</div>
          
          {/* AI Detection Animation */}
          {step >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute inset-0 bg-yellow-400/10 border-4 border-yellow-400 m-8 rounded-lg"
            >
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-yellow-500/20 border border-yellow-400 rounded-full text-yellow-400 text-xs whitespace-nowrap"
              >
                AI Detected: 5-Kill Streak 🔥
              </motion.div>
            </motion.div>
          )}
          
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2">
              <div className="flex-1 bg-white/10 rounded-full h-1 relative">
                <div className="bg-cyan-400 h-1 rounded-full" style={{ width: '45%' }} />
                {step >= 1 && (
                  <motion.div
                    initial={{ opacity: 0, scaleX: 0 }}
                    animate={{ opacity: 1, scaleX: 1 }}
                    className="absolute top-0 h-1 bg-yellow-400 rounded-full origin-left"
                    style={{ left: '40%', width: '10%' }}
                  />
                )}
              </div>
              <div className="text-white/60 text-xs">2:30 / 5:45</div>
            </div>
          </div>
        </div>
        
        {/* Controls */}
        <div className="p-4 flex items-center justify-between">
          <div className="text-white text-sm">Epic 5K Clutch Moment</div>
          <motion.button 
            className="flex items-center gap-2 px-4 py-2 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400 rounded-lg transition-colors"
            animate={step === 1 ? { scale: [1, 1.05, 1] } : {}}
            onClick={() => step === 1 && setStep(2)}
          >
            <Scissors size={16} className="text-cyan-400" />
            <span className="text-cyan-400 text-sm">Create Clip</span>
          </motion.button>
        </div>
      </div>

      {/* Processing Panel */}
      {step >= 2 && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 border border-white/20 rounded-xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="text-white text-sm mb-1">Extracting Clip...</div>
              <div className="text-white/40 text-xs">Processing 5-second highlight</div>
            </div>
            {step === 3 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center"
              >
                <Check size={20} className="text-green-400" />
              </motion.div>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="relative bg-white/5 rounded-full h-2 overflow-hidden mb-4">
            <motion.div
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
            />
          </div>

          {step === 3 && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition-colors"
            >
              <Download size={16} className="text-white" />
              <span className="text-white text-sm">Download Clip</span>
            </motion.button>
          )}
        </motion.div>
      )}
    </div>
  );
}
