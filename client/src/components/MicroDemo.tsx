import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Square } from 'lucide-react';

export type DemoState = 'static' | 'highlight' | 'animated';

interface MicroDemoProps {
  title: string;
  description: string;
  renderStatic: () => React.ReactNode;
  renderHighlight: () => React.ReactNode;
  renderAnimated: () => React.ReactNode;
  autoPlayDuration?: number; // Duration in ms for animated state before looping
  className?: string;
}

export function MicroDemo({
  title,
  description,
  renderStatic,
  renderHighlight,
  renderAnimated,
  autoPlayDuration,
  className = '',
}: MicroDemoProps) {
  const [currentState, setCurrentState] = useState<DemoState>('static');
  const [isPlaying, setIsPlaying] = useState(false);

  const handlePlay = () => {
    setCurrentState('animated');
    setIsPlaying(true);
  };

  const handlePause = () => {
    setIsPlaying(false);
  };

  const handleReset = () => {
    setCurrentState('static');
    setIsPlaying(false);
  };

  const handleStateChange = (state: DemoState) => {
    setCurrentState(state);
    if (state === 'animated') {
      setIsPlaying(true);
    } else {
      setIsPlaying(false);
    }
  };

  return (
    <div className={`bg-white/5 border border-white/10 rounded-2xl overflow-hidden ${className}`}>
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <h3 className="text-white mb-2">{title}</h3>
            <p className="text-white/60 text-sm">{description}</p>
          </div>
          
          {/* State Indicator */}
          <div className="flex items-center gap-2 px-3 py-1.5 bg-black/40 border border-white/10 rounded-full">
            <div className={`w-2 h-2 rounded-full transition-colors ${
              currentState === 'static' ? 'bg-white/40' :
              currentState === 'highlight' ? 'bg-yellow-400' :
              'bg-cyan-400 animate-pulse'
            }`} />
            <span className="text-white/60 text-xs capitalize">{currentState}</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2">
          {/* State Toggles */}
          <div className="flex items-center gap-1 bg-black/40 border border-white/10 rounded-lg p-1">
            <button
              onClick={() => handleStateChange('static')}
              className={`px-3 py-1.5 rounded text-xs transition-all ${
                currentState === 'static'
                  ? 'bg-white/10 text-white'
                  : 'text-white/40 hover:text-white/60'
              }`}
            >
              Static
            </button>
            <button
              onClick={() => handleStateChange('highlight')}
              className={`px-3 py-1.5 rounded text-xs transition-all ${
                currentState === 'highlight'
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'text-white/40 hover:text-white/60'
              }`}
            >
              Highlight
            </button>
            <button
              onClick={() => handleStateChange('animated')}
              className={`px-3 py-1.5 rounded text-xs transition-all ${
                currentState === 'animated'
                  ? 'bg-cyan-500/20 text-cyan-400'
                  : 'text-white/40 hover:text-white/60'
              }`}
            >
              Animated
            </button>
          </div>

          {/* Playback Controls */}
          <div className="flex items-center gap-1">
            {currentState === 'animated' && (
              <>
                {isPlaying ? (
                  <button
                    onClick={handlePause}
                    className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                    title="Pause"
                  >
                    <Pause size={16} className="text-white/60" />
                  </button>
                ) : (
                  <button
                    onClick={handlePlay}
                    className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                    title="Play"
                  >
                    <Play size={16} className="text-cyan-400" />
                  </button>
                )}
                <button
                  onClick={handleReset}
                  className="p-2 hover:bg-white/5 rounded-lg transition-colors"
                  title="Reset"
                >
                  <RotateCcw size={16} className="text-white/60" />
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Demo Canvas */}
      <div className="relative bg-black/20 p-8 min-h-[400px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          {currentState === 'static' && (
            <motion.div
              key="static"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {renderStatic()}
            </motion.div>
          )}
          {currentState === 'highlight' && (
            <motion.div
              key="highlight"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {renderHighlight()}
            </motion.div>
          )}
          {currentState === 'animated' && (
            <motion.div
              key="animated"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full"
            >
              {renderAnimated()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

// Helper component for highlight overlays
export function HighlightBox({ 
  children, 
  label,
  position = 'top',
  pulseColor = 'yellow'
}: { 
  children: React.ReactNode; 
  label?: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
  pulseColor?: 'yellow' | 'cyan' | 'green';
}) {
  const colorClasses = {
    yellow: 'border-yellow-400 shadow-yellow-400/50',
    cyan: 'border-cyan-400 shadow-cyan-400/50',
    green: 'border-green-400 shadow-green-400/50',
  };

  const labelColorClasses = {
    yellow: 'bg-yellow-500/20 border-yellow-400 text-yellow-400',
    cyan: 'bg-cyan-500/20 border-cyan-400 text-cyan-400',
    green: 'bg-green-500/20 border-green-400 text-green-400',
  };

  return (
    <div className="relative">
      <motion.div
        animate={{ 
          boxShadow: [
            '0 0 0 0 rgba(250, 204, 21, 0)',
            '0 0 0 8px rgba(250, 204, 21, 0.1)',
            '0 0 0 0 rgba(250, 204, 21, 0)',
          ]
        }}
        transition={{ 
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className={`border-2 rounded-lg ${colorClasses[pulseColor]}`}
      >
        {children}
      </motion.div>
      
      {label && (
        <motion.div
          initial={{ opacity: 0, y: position === 'top' ? 10 : -10 }}
          animate={{ opacity: 1, y: 0 }}
          className={`absolute left-1/2 -translate-x-1/2 px-3 py-1.5 border rounded-full text-xs whitespace-nowrap ${labelColorClasses[pulseColor]} ${
            position === 'top' ? '-top-10' : 
            position === 'bottom' ? '-bottom-10' : 
            position === 'left' ? 'left-0 top-1/2 -translate-y-1/2' :
            'right-0 top-1/2 -translate-y-1/2'
          }`}
        >
          {label}
        </motion.div>
      )}
    </div>
  );
}

// Helper component for animated sequences
export function AnimatedSequence({ 
  children,
  onComplete,
}: { 
  children: React.ReactNode;
  onComplete?: () => void;
}) {
  return (
    <motion.div
      onAnimationComplete={onComplete}
    >
      {children}
    </motion.div>
  );
}
