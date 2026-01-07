import { useState, useEffect, useRef, useCallback, ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Volume2, VolumeX, Play, X, Lock, ExternalLink } from "lucide-react";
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

export default function PitchLanding() {
  const [currentStep, setCurrentStep] = useState(0);
  const [industry, setIndustry] = useState<IndustryMode>('prop');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [termsUnlocked, setTermsUnlocked] = useState(() => {
    return localStorage.getItem('termsUnlocked') === 'true';
  });
  const [maxReachedStep, setMaxReachedStep] = useState(() => {
    const saved = localStorage.getItem('maxReachedStep');
    return saved ? parseInt(saved, 10) : 0;
  });
  
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const steps = SERONN_DAYRADE_LANDING.steps;
  const currentStepData = getStepContent(steps[currentStep], industry);
  const VisualComponent = VISUAL_REGISTRY[currentStepData.visualKey];

  const stopSpeech = useCallback(() => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  const speakNarration = useCallback((text: string) => {
    if (!audioEnabled || typeof window === 'undefined' || !window.speechSynthesis) return;
    
    stopSpeech();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 0.9;
    utterance.pitch = 1;
    utterance.volume = 0.8;
    
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    
    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [audioEnabled, stopSpeech]);

  useEffect(() => {
    if (audioEnabled && currentStepData.narration.text) {
      speakNarration(currentStepData.narration.text);
    }
    return () => stopSpeech();
  }, [currentStep, audioEnabled, currentStepData.narration.text, speakNarration, stopSpeech]);

  useEffect(() => {
    if (currentStep > maxReachedStep) {
      setMaxReachedStep(currentStep);
      localStorage.setItem('maxReachedStep', currentStep.toString());
    }
    if (currentStep >= 17 && !termsUnlocked) {
      localStorage.setItem('termsUnlocked', 'true');
      setTermsUnlocked(true);
    }
  }, [currentStep, termsUnlocked, maxReachedStep]);

  const goToStep = useCallback((stepIndex: number) => {
    if (stepIndex <= maxReachedStep) {
      setCurrentStep(stepIndex);
    }
  }, [maxReachedStep]);

  const goToNextStep = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(prev => prev + 1);
    }
  }, [currentStep, steps.length]);

  const goToPrevStep = useCallback(() => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  }, [currentStep]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === ' ') {
        e.preventDefault();
        goToNextStep();
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        goToPrevStep();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [goToNextStep, goToPrevStep]);

  const toggleAudio = () => {
    if (audioEnabled) {
      stopSpeech();
    }
    setAudioEnabled(!audioEnabled);
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <div 
      ref={containerRef} 
      className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white relative overflow-hidden"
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
        {steps.map((step, index) => {
          const isAccessible = index <= maxReachedStep;
          return (
            <button
              key={step.id}
              onClick={() => goToStep(index)}
              disabled={!isAccessible}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentStep 
                  ? 'bg-cyan-400 scale-150' 
                  : index <= maxReachedStep 
                    ? 'bg-cyan-400/40 cursor-pointer' 
                    : 'bg-white/10 cursor-not-allowed'
              }`}
              data-testid={`step-dot-${index}`}
            />
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-32"
        >
          <div className="max-w-4xl w-full text-center mb-8">
            <motion.div 
              className="text-white/40 text-sm font-mono mb-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              {currentStep + 1} / {steps.length}
            </motion.div>

            {currentStepData.bigLines.map((line, i) => (
              <motion.h1
                key={i}
                className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.1 }}
              >
                {line}
              </motion.h1>
            ))}
          </div>

          <motion.div 
            className="w-full max-w-3xl mb-8"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            {VisualComponent && (
              <VisualComponent scrollProgress={currentStep / steps.length} chapterProgress={1} />
            )}
          </motion.div>

          <motion.div 
            className="max-w-2xl grid gap-3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {currentStepData.bodyBullets.map((bullet, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-3 text-left"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              >
                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mt-2 shrink-0" />
                <span className="text-white/70 text-sm md:text-base">{bullet}</span>
              </motion.div>
            ))}
          </motion.div>

          {currentStepData.modal && (
            <motion.div
              className="mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              <Button 
                variant="outline" 
                onClick={() => setModalOpen(true)}
                className="border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                data-testid="button-view-example"
              >
                <Play className="w-4 h-4 mr-2" />
                {currentStepData.modal.label}
              </Button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      {isPlaying && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
          <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full border border-white/10">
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
            <span className="text-white/60 text-xs">Playing narration...</span>
          </div>
        </div>
      )}

      {currentStep < steps.length - 1 && (
        <motion.button
          onClick={goToNextStep}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 text-white/60 hover:text-white transition-colors"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          data-testid="button-next-step"
        >
          <span className="text-sm">Continue</span>
          <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center bg-white/5 backdrop-blur-md">
            <ChevronDown className="w-6 h-6" />
          </div>
        </motion.button>
      )}

      {currentStep === steps.length - 1 && (
        <motion.div
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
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
            <Link href="/terms">
              <Button variant="ghost" size="sm" className="text-white/60" data-testid="link-view-terms">
                Or view unlocked terms
              </Button>
            </Link>
          )}
        </motion.div>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-slate-900 border-white/10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">
              {currentStepData.modal?.label || "Example"}
            </DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-black/50 rounded-lg flex items-center justify-center border border-white/10">
            {currentStepData.modal?.type === 'video' ? (
              <div className="text-center">
                <Play className="w-16 h-16 text-white/40 mx-auto mb-4" />
                <p className="text-white/60 text-sm">Video placeholder</p>
                <p className="text-white/40 text-xs mt-1">{currentStepData.modal.src}</p>
              </div>
            ) : currentStepData.modal?.type === 'demo' ? (
              <div className="text-center">
                <div className="text-white/60 text-sm mb-2">Interactive Demo</div>
                <p className="text-white/40 text-xs">{currentStepData.modal.demoKey}</p>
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
