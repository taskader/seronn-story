import { useState, useEffect, useRef, useCallback, ComponentType } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX, Lock, ExternalLink, Play as PlayIcon, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { 
  SERONN_DAYRADE_LANDING, 
  type IndustryMode, 
  type LandingStep 
} from "@/content/pitch/seronnDayradeLanding";
import { HeroStadium, ComplianceGate, PodcastStudio, IdentityCard, VerificationGate, OneClickOnboard, LeagueLadder, RewardsLoop, ROIPillars, TermsLock, AccessGate } from "@/components/illustrations";
import { SourceCluster } from "@/components/SourceCluster";
import { AIEngine } from "@/components/AIEngine";
import { ViralClips } from "@/components/ViralClips";
import { PlatformCluster } from "@/components/PlatformCluster";
import { AutoEngagement } from "@/components/AutoEngagement";
import { GlobalAudience } from "@/components/GlobalAudience";
import { TournamentJoin } from "@/components/TournamentJoin";
import { Dashboard } from "@/components/Dashboard";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "wouter";

type VisualComponentProps = { scrollProgress: number; chapterProgress: number };

const VISUAL_REGISTRY: Record<string, ComponentType<VisualComponentProps>> = {
  HeroStadium,
  SourceCluster,
  ComplianceGate,
  AIEngine,
  PodcastStudio,
  ViralClips,
  PlatformCluster,
  AutoEngagement,
  GlobalAudience,
  TournamentJoin,
  IdentityCard,
  Dashboard,
  VerificationGate,
  OneClickOnboard,
  LeagueLadder,
  RewardsLoop,
  ROIPillars,
  TermsLock,
  AccessGate,
};

function getStepContent(step: LandingStep, industry: IndustryMode): LandingStep {
  if (!step.industryOverrides) return step;
  
  const override = step.industryOverrides[industry];
  if (!override) return step;
  
  return {
    ...step,
    bigLines: override.bigLines || step.bigLines,
    bodyBullets: override.bodyBullets || step.bodyBullets,
    narration: {
      ...step.narration,
      text: override.narrationText || step.narration.text,
    },
  };
}

function KeyboardArrows({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div 
        className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${
          isHovered ? 'border-white/30 bg-white/5' : 'border-transparent'
        }`}
      >
        {isHovered && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2L10 8H2L6 2Z" fill="currentColor" className="text-white/30" />
          </svg>
        )}
      </div>
      
      <div className="flex gap-1">
        <div 
          className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${
            isHovered ? 'border-white/30 bg-white/5' : 'border-transparent'
          }`}
        >
          {isHovered && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6L8 2V10L2 6Z" fill="currentColor" className="text-white/30" />
            </svg>
          )}
        </div>
        
        <div 
          className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${
            isHovered 
              ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400' 
              : 'border-white/20 bg-white/5 text-white/60'
          }`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 10L2 4H10L6 10Z" fill="currentColor" />
          </svg>
        </div>
        
        <div 
          className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${
            isHovered ? 'border-white/30 bg-white/5' : 'border-transparent'
          }`}
        >
          {isHovered && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M10 6L4 10V2L10 6Z" fill="currentColor" className="text-white/30" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

export default function PitchLanding() {
  const [industry, setIndustry] = useState<IndustryMode>('prop');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [autoMode, setAutoMode] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState<LandingStep | null>(null);
  const [currentSection, setCurrentSection] = useState(0);
  const [buttonHovered, setButtonHovered] = useState(false);
  const [termsUnlocked, setTermsUnlocked] = useState(() => {
    return localStorage.getItem('termsUnlocked') === 'true';
  });
  
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);
  const voicesRef = useRef<SpeechSynthesisVoice[]>([]);
  
  const steps = SERONN_DAYRADE_LANDING.steps;

  useEffect(() => {
    const loadVoices = () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        voicesRef.current = window.speechSynthesis.getVoices();
      }
    };
    loadVoices();
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
  }, []);

  const getMaleVoice = useCallback(() => {
    const voices = voicesRef.current;
    const maleKeywords = ['male', 'guy', 'david', 'james', 'daniel', 'mark', 'google uk english male', 'microsoft david'];
    const englishVoices = voices.filter(v => v.lang.startsWith('en'));
    
    for (const keyword of maleKeywords) {
      const found = englishVoices.find(v => v.name.toLowerCase().includes(keyword));
      if (found) return found;
    }
    
    const deepVoice = englishVoices.find(v => 
      v.name.toLowerCase().includes('uk') || 
      v.name.toLowerCase().includes('gb') ||
      v.name.toLowerCase().includes('daniel')
    );
    if (deepVoice) return deepVoice;
    
    return englishVoices[0] || voices[0] || null;
  }, []);

  const stopSpeech = useCallback(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
      debounceRef.current = null;
    }
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  const scrollToSection = useCallback((index: number) => {
    const section = sectionRefs.current[index];
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const speakNarration = useCallback((text: string, sectionIndex: number, immediate = false) => {
    if (!audioEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    
    stopSpeech();
    
    const startSpeaking = () => {
      const utterance = new SpeechSynthesisUtterance(text);
      
      const voice = getMaleVoice();
      if (voice) {
        utterance.voice = voice;
      }
      
      utterance.rate = 0.95;
      utterance.pitch = 0.9;
      utterance.volume = 0.9;
      
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => {
        setIsPlaying(false);
        if (autoMode && sectionIndex < steps.length - 1) {
          setTimeout(() => scrollToSection(sectionIndex + 1), 500);
        }
      };
      utterance.onerror = () => setIsPlaying(false);
      
      speechRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    };
    
    if (immediate) {
      startSpeaking();
    } else {
      debounceRef.current = setTimeout(startSpeaking, 400);
    }
  }, [audioEnabled, autoMode, stopSpeech, scrollToSection, steps.length, getMaleVoice]);

  const replayNarration = useCallback(() => {
    if (currentSection >= 0 && currentSection < steps.length) {
      const stepData = getStepContent(steps[currentSection], industry);
      if (stepData.narration.text) {
        speakNarration(stepData.narration.text, currentSection, true);
      }
    }
  }, [currentSection, steps, industry, speakNarration]);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = containerRef.current?.scrollTop || window.scrollY;
      const windowHeight = window.innerHeight;
      
      for (let i = 0; i < sectionRefs.current.length; i++) {
        const section = sectionRefs.current[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
            if (currentSection !== i) {
              setCurrentSection(i);
              
              if (i >= 17 && !termsUnlocked) {
                localStorage.setItem('termsUnlocked', 'true');
                setTermsUnlocked(true);
              }
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSection, termsUnlocked]);

  useEffect(() => {
    if (audioEnabled && currentSection >= 0 && currentSection < steps.length) {
      const stepData = getStepContent(steps[currentSection], industry);
      if (stepData.narration.text) {
        speakNarration(stepData.narration.text, currentSection);
      }
    }
    return () => stopSpeech();
  }, [currentSection, audioEnabled, industry, steps, speakNarration, stopSpeech]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentSection < steps.length - 1) {
          scrollToSection(currentSection + 1);
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentSection > 0) {
          scrollToSection(currentSection - 1);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, steps.length, scrollToSection]);

  const toggleAudio = () => {
    if (audioEnabled) {
      stopSpeech();
    }
    setAudioEnabled(!audioEnabled);
  };

  const toggleAutoMode = () => {
    setAutoMode(!autoMode);
  };

  const handleContinueClick = () => {
    if (currentSection < steps.length - 1) {
      scrollToSection(currentSection + 1);
    }
  };

  const openModal = (step: LandingStep) => {
    setModalStep(step);
    setModalOpen(true);
  };

  const progress = ((currentSection + 1) / steps.length) * 100;

  return (
    <div 
      ref={containerRef} 
      className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white"
    >
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
        <motion.div 
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <header className="fixed top-2 left-0 right-0 z-40 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-white/80 font-display text-lg tracking-wide">
              <span className="text-cyan-400">Seronn</span> / Dayrade
            </div>
            
            <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10">
              {SERONN_DAYRADE_LANDING.industries.map((ind) => (
                <button
                  key={ind}
                  onClick={() => setIndustry(ind)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    industry === ind 
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' 
                      : 'text-white/40 hover:text-white/60'
                  }`}
                  data-testid={`button-industry-${ind}`}
                >
                  {ind === 'prop' ? 'Prop Firm' : ind === 'broker' ? 'Broker' : 'Casino'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleAutoMode}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                autoMode 
                  ? 'bg-purple-500/20 text-purple-400 border-purple-500/30' 
                  : 'text-white/40 border-white/10 hover:text-white/60'
              }`}
              data-testid="button-auto-mode"
            >
              Auto
            </button>
            
            <Button 
              size="icon" 
              variant="ghost" 
              onClick={toggleAudio}
              className="text-white/60 hover:text-white"
              data-testid="button-audio-toggle"
            >
              {audioEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </Button>
            
            {termsUnlocked ? (
              <Link href="/terms">
                <Button variant="outline" size="sm" className="text-white border-white/20" data-testid="link-terms">
                  View Terms
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-1 text-white/40 text-xs">
                <Lock className="w-3 h-3" />
                <span>Terms locked</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-2">
        {steps.map((step, index) => (
          <button
            key={step.id}
            onClick={() => scrollToSection(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSection 
                ? 'bg-cyan-400 scale-150' 
                : index < currentSection 
                  ? 'bg-cyan-400/40' 
                  : 'bg-white/20'
            }`}
            data-testid={`step-dot-${index}`}
          />
        ))}
      </div>

      {steps.map((step, index) => {
        const stepData = getStepContent(step, industry);
        const VisualComponent = VISUAL_REGISTRY[stepData.visualKey];
        
        return (
          <section
            key={step.id}
            id={`section-${index}`}
            ref={el => { sectionRefs.current[index] = el; }}
            className="min-h-screen flex flex-col items-center justify-center px-4 py-20"
          >
            <motion.div 
              className="max-w-4xl w-full"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              <div className="text-center mb-8">
                <div className="text-white/40 text-sm font-mono mb-4">
                  {index + 1} / {steps.length}
                </div>

                {stepData.bigLines.map((line, i) => (
                  <h2
                    key={i}
                    className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-4"
                  >
                    {line}
                  </h2>
                ))}
              </div>

              <div className="w-full max-w-3xl mx-auto mb-8">
                {VisualComponent && (
                  <VisualComponent scrollProgress={index / steps.length} chapterProgress={1} />
                )}
              </div>

              <div className="max-w-2xl mx-auto grid gap-3">
                {stepData.bodyBullets.map((bullet, i) => (
                  <div key={i} className="flex items-start gap-3 text-left">
                    <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                    <span className="text-white/70 text-sm md:text-base">{bullet}</span>
                  </div>
                ))}
              </div>

              {stepData.modal && (
                <div className="mt-8 text-center">
                  <Button 
                    variant="outline" 
                    onClick={() => openModal(stepData)}
                    className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                    data-testid={`button-view-example-${index}`}
                  >
                    <PlayIcon className="w-4 h-4 mr-2" />
                    {stepData.modal.label}
                  </Button>
                </div>
              )}
            </motion.div>
          </section>
        );
      })}

      <section className="min-h-[50vh] flex flex-col items-center justify-center px-4 pb-20">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link href="/apply">
            <Button 
              size="lg" 
              className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0"
              data-testid="button-request-access"
            >
              <ExternalLink className="w-4 h-4 mr-2" />
              Request Partner Vault Access
            </Button>
          </Link>
          {termsUnlocked && (
            <div className="mt-4">
              <Link href="/terms">
                <Button variant="ghost" size="sm" className="text-white/60" data-testid="link-view-terms">
                  Or view unlocked terms
                </Button>
              </Link>
            </div>
          )}
        </motion.div>
      </section>

      {audioEnabled && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
          <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
            {isPlaying ? (
              <div className="flex gap-0.5">
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-cyan-400 rounded-full"
                    animate={{ height: [4, 12, 4] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                  />
                ))}
              </div>
            ) : (
              <div className="w-4 h-4 rounded-full border border-cyan-400/50" />
            )}
            <div className="flex flex-col">
              <span className="text-white/80 text-xs font-medium">
                {steps[currentSection]?.title || 'Section'}
              </span>
              <span className="text-white/40 text-[10px]">
                {isPlaying ? (autoMode ? 'Auto-playing' : 'Now playing') : 'Audio ready'}
              </span>
            </div>
            {!isPlaying && (
              <Button
                size="icon"
                variant="ghost"
                onClick={replayNarration}
                className="h-7 w-7 text-cyan-400 hover:text-cyan-300"
                data-testid="button-replay-narration"
              >
                <RotateCcw className="w-3 h-3" />
              </Button>
            )}
          </div>
        </div>
      )}

      {currentSection < steps.length - 1 && (
        <button
          onClick={handleContinueClick}
          onMouseEnter={() => setButtonHovered(true)}
          onMouseLeave={() => setButtonHovered(false)}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors group"
          data-testid="button-continue"
        >
          <KeyboardArrows isHovered={buttonHovered} />
          <span className={`text-xs transition-opacity ${buttonHovered ? 'opacity-100' : 'opacity-60'}`}>
            click now to continue
          </span>
        </button>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-slate-900 border-white/10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">
              {modalStep?.modal?.label || "Example"}
            </DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-black/50 rounded-lg flex items-center justify-center border border-white/10">
            {modalStep?.modal?.type === 'video' ? (
              <div className="text-center">
                <PlayIcon className="w-16 h-16 text-white/40 mx-auto mb-4" />
                <p className="text-white/60 text-sm">Video placeholder</p>
                <p className="text-white/40 text-xs mt-1">{modalStep.modal.src}</p>
              </div>
            ) : modalStep?.modal?.type === 'demo' ? (
              <div className="text-center">
                <div className="text-white/60 text-sm mb-2">Interactive Demo</div>
                <p className="text-white/40 text-xs">{modalStep.modal.demoKey}</p>
              </div>
            ) : (
              <div className="text-white/40">Image placeholder</div>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
