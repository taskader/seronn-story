import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, X, Play, Calendar } from 'lucide-react';

interface PresentationSlide {
  id: string;
  page: string;
  section?: string;
  title: string;
  duration: string;
}

const PRESENTATION_SLIDES: PresentationSlide[] = [
  {
    id: 'slide-1',
    page: 'home',
    section: 'hero-and-audit',
    title: 'Autonomous Engine + Cost Replacement',
    duration: '2 min'
  },
  {
    id: 'slide-2',
    page: 'vault-journey',
    section: 'scrollytelling',
    title: 'The Complete User Journey',
    duration: '2 min'
  },
  {
    id: 'slide-3',
    page: 'vault-economics',
    section: 'deal-module',
    title: 'Economics & Deal Structure',
    duration: '2 min'
  },
  {
    id: 'slide-4',
    page: 'vault-live-tournaments',
    section: 'broadcast-visual',
    title: '24/7 Broadcast Infrastructure',
    duration: '2 min'
  },
  {
    id: 'slide-5',
    page: 'vault-rewards-growth',
    section: 'growth-loops',
    title: 'Viral Growth Loops',
    duration: '2 min'
  }
];

interface PresentationModeProps {
  isActive: boolean;
  onNavigate: (page: string) => void;
  onClose: () => void;
  onBookMeeting: () => void;
  currentPage: string;
}

export function PresentationMode({ 
  isActive, 
  onNavigate, 
  onClose, 
  onBookMeeting,
  currentPage 
}: PresentationModeProps) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [showControls, setShowControls] = useState(true);

  // Navigate to slide
  const goToSlide = useCallback((index: number) => {
    if (index >= 0 && index < PRESENTATION_SLIDES.length) {
      setCurrentSlide(index);
      const slide = PRESENTATION_SLIDES[index];
      onNavigate(slide.page);
      
      // Scroll to specific section if defined
      if (slide.section) {
        setTimeout(() => {
          const element = document.getElementById(slide.section);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 300);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  }, [onNavigate]);

  // Keyboard navigation
  useEffect(() => {
    if (!isActive) return;

    const handleKeyPress = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          if (currentSlide < PRESENTATION_SLIDES.length - 1) {
            goToSlide(currentSlide + 1);
          }
          break;
        case 'ArrowLeft':
          e.preventDefault();
          if (currentSlide > 0) {
            goToSlide(currentSlide - 1);
          }
          break;
        case 'Escape':
          e.preventDefault();
          onClose();
          break;
        case 'Home':
          e.preventDefault();
          goToSlide(0);
          break;
        case 'End':
          e.preventDefault();
          goToSlide(PRESENTATION_SLIDES.length - 1);
          break;
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isActive, currentSlide, goToSlide, onClose]);

  // Auto-hide controls
  useEffect(() => {
    if (!isActive) return;

    let timeout: NodeJS.Timeout;
    const resetTimeout = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowControls(false), 3000);
    };

    resetTimeout();
    window.addEventListener('mousemove', resetTimeout);
    
    return () => {
      clearTimeout(timeout);
      window.removeEventListener('mousemove', resetTimeout);
    };
  }, [isActive]);

  // Start presentation from beginning
  useEffect(() => {
    if (isActive) {
      goToSlide(0);
    }
  }, [isActive, goToSlide]);

  if (!isActive) return null;

  const progress = ((currentSlide + 1) / PRESENTATION_SLIDES.length) * 100;
  const isLastSlide = currentSlide === PRESENTATION_SLIDES.length - 1;

  return (
    <>
      {/* Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 z-[60] pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className="h-1 bg-white/5">
          <motion.div
            className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </motion.div>

      {/* Controls Overlay */}
      <AnimatePresence>
        {showControls && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-x-0 bottom-0 z-[60] pointer-events-none"
          >
            <div className="max-w-7xl mx-auto px-8 pb-8">
              <div className="bg-black/90 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl pointer-events-auto">
                <div className="flex items-center justify-between gap-6">
                  {/* Left: Slide info */}
                  <div className="flex items-center gap-4 flex-1 min-w-0">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/20 border border-cyan-500/30 rounded-lg">
                      <Play size={14} className="text-cyan-400" />
                      <span className="text-cyan-400 text-sm">
                        {currentSlide + 1} / {PRESENTATION_SLIDES.length}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-white text-sm truncate">
                        {PRESENTATION_SLIDES[currentSlide].title}
                      </div>
                      <div className="text-white/40 text-xs">
                        {PRESENTATION_SLIDES[currentSlide].duration} • Use arrow keys to navigate
                      </div>
                    </div>
                  </div>

                  {/* Center: Navigation */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => goToSlide(currentSlide - 1)}
                      disabled={currentSlide === 0}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                      title="Previous (←)"
                    >
                      <ChevronLeft size={20} className="text-white" />
                    </button>

                    {/* Slide dots */}
                    <div className="flex items-center gap-1.5 px-3">
                      {PRESENTATION_SLIDES.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => goToSlide(index)}
                          className="group relative"
                        >
                          <div 
                            className={`w-2 h-2 rounded-full transition-all ${
                              index === currentSlide 
                                ? 'bg-cyan-400 w-8' 
                                : index < currentSlide
                                ? 'bg-white/40'
                                : 'bg-white/20'
                            }`}
                          />
                          {/* Tooltip */}
                          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-black border border-white/20 rounded text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            {PRESENTATION_SLIDES[index].title}
                          </div>
                        </button>
                      ))}
                    </div>

                    <button
                      onClick={() => {
                        if (isLastSlide) {
                          onBookMeeting();
                        } else {
                          goToSlide(currentSlide + 1);
                        }
                      }}
                      className={`p-2 rounded-lg transition-colors ${
                        isLastSlide 
                          ? 'bg-cyan-500 hover:bg-cyan-600' 
                          : 'hover:bg-white/10'
                      }`}
                      title={isLastSlide ? "Book Meeting" : "Next (→)"}
                    >
                      {isLastSlide ? (
                        <Calendar size={20} className="text-white" />
                      ) : (
                        <ChevronRight size={20} className="text-white" />
                      )}
                    </button>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center gap-2">
                    {isLastSlide && (
                      <motion.button
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onClick={onBookMeeting}
                        className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded-lg text-white text-sm transition-colors flex items-center gap-2"
                      >
                        <Calendar size={16} />
                        <span>Book Meeting</span>
                      </motion.button>
                    )}
                    <button
                      onClick={onClose}
                      className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                      title="Exit Presentation (ESC)"
                    >
                      <X size={20} className="text-white/60" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Keyboard Shortcuts Hint */}
      <AnimatePresence>
        {showControls && currentSlide === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ delay: 1 }}
            className="fixed top-24 right-8 z-[60] pointer-events-none"
          >
            <div className="bg-black/90 backdrop-blur-xl border border-white/20 rounded-xl p-4 shadow-2xl max-w-xs">
              <div className="text-white/60 text-xs mb-2">Keyboard Shortcuts</div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center justify-between">
                  <span className="text-white/40">Next slide</span>
                  <span className="text-white/80 bg-white/10 px-2 py-0.5 rounded">→ or Space</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/40">Previous slide</span>
                  <span className="text-white/80 bg-white/10 px-2 py-0.5 rounded">←</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/40">Exit</span>
                  <span className="text-white/80 bg-white/10 px-2 py-0.5 rounded">ESC</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini Progress Indicator (top-right, always visible) */}
      <div className="fixed top-6 right-8 z-[60] pointer-events-none">
        <div className="bg-black/90 backdrop-blur-xl border border-white/20 rounded-full px-3 py-1.5 shadow-lg">
          <div className="flex items-center gap-2">
            <Play size={12} className="text-cyan-400" />
            <span className="text-white text-xs">
              {currentSlide + 1}/{PRESENTATION_SLIDES.length}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}

// Button to enter presentation mode
export function PresentationModeButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      onClick={onClick}
      className="fixed bottom-8 right-8 z-50 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-xl shadow-2xl transition-all flex items-center gap-2 group"
    >
      <Play size={18} className="group-hover:scale-110 transition-transform" />
      <div className="text-left">
        <div className="text-sm">Start Presentation</div>
        <div className="text-xs opacity-80">10-minute exec walkthrough</div>
      </div>
    </motion.button>
  );
}
