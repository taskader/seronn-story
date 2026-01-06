import { createContext, useContext, useState, useCallback, useRef, ReactNode } from 'react';
import { JourneyData, JourneySection, JourneyStep, IndustryType } from '@/content/journeys/dayradePitch';

interface ScrollytellingState {
  currentSectionIndex: number;
  currentStepIndex: number;
  audioEnabled: boolean;
  isPlaying: boolean;
  industry: IndustryType;
}

interface ScrollytellingContextValue extends ScrollytellingState {
  journey: JourneyData | null;
  currentSection: JourneySection | null;
  currentStep: JourneyStep | null;
  totalSections: number;
  totalSteps: number;
  next: () => void;
  back: () => void;
  goToSection: (index: number) => void;
  toggleAudio: () => void;
  setIndustry: (industry: IndustryType) => void;
  getStepContent: (step: JourneyStep) => { headline: string; body: string };
}

const ScrollytellingContext = createContext<ScrollytellingContextValue | null>(null);

interface ScrollytellingProviderProps {
  children: ReactNode;
  journey: JourneyData;
}

export function ScrollytellingProvider({ children, journey }: ScrollytellingProviderProps) {
  const [state, setState] = useState<ScrollytellingState>({
    currentSectionIndex: 0,
    currentStepIndex: 0,
    audioEnabled: false,
    isPlaying: false,
    industry: 'propFirm'
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentSection = journey.sections[state.currentSectionIndex] || null;
  const currentStep = currentSection?.steps[state.currentStepIndex] || null;
  const totalSections = journey.sections.length;
  const totalSteps = currentSection?.steps.length || 0;

  const playAudio = useCallback((src: string) => {
    if (!state.audioEnabled || !src) return;
    
    try {
      if (audioRef.current) {
        audioRef.current.pause();
      }
      audioRef.current = new Audio(src);
      audioRef.current.play().catch(() => {
        // Silently fail if audio can't play
      });
      setState(prev => ({ ...prev, isPlaying: true }));
      audioRef.current.onended = () => {
        setState(prev => ({ ...prev, isPlaying: false }));
      };
    } catch {
      // Don't block on audio errors
    }
  }, [state.audioEnabled]);

  const next = useCallback(() => {
    setState(prev => {
      const section = journey.sections[prev.currentSectionIndex];
      if (!section) return prev;

      // If there are more steps in current section
      if (prev.currentStepIndex < section.steps.length - 1) {
        return { ...prev, currentStepIndex: prev.currentStepIndex + 1 };
      }

      // Move to next section
      if (prev.currentSectionIndex < journey.sections.length - 1) {
        const nextSection = journey.sections[prev.currentSectionIndex + 1];
        if (nextSection?.narrationAudioSrc) {
          playAudio(nextSection.narrationAudioSrc);
        }
        return { 
          ...prev, 
          currentSectionIndex: prev.currentSectionIndex + 1, 
          currentStepIndex: 0 
        };
      }

      return prev;
    });
  }, [journey, playAudio]);

  const back = useCallback(() => {
    setState(prev => {
      // If there are previous steps in current section
      if (prev.currentStepIndex > 0) {
        return { ...prev, currentStepIndex: prev.currentStepIndex - 1 };
      }

      // Move to previous section (last step)
      if (prev.currentSectionIndex > 0) {
        const prevSection = journey.sections[prev.currentSectionIndex - 1];
        return { 
          ...prev, 
          currentSectionIndex: prev.currentSectionIndex - 1, 
          currentStepIndex: prevSection ? prevSection.steps.length - 1 : 0 
        };
      }

      return prev;
    });
  }, [journey]);

  const goToSection = useCallback((index: number) => {
    if (index >= 0 && index < journey.sections.length) {
      const section = journey.sections[index];
      if (section?.narrationAudioSrc && state.audioEnabled) {
        playAudio(section.narrationAudioSrc);
      }
      setState(prev => ({ 
        ...prev, 
        currentSectionIndex: index, 
        currentStepIndex: 0 
      }));
    }
  }, [journey, state.audioEnabled, playAudio]);

  const toggleAudio = useCallback(() => {
    setState(prev => {
      if (prev.audioEnabled && audioRef.current) {
        audioRef.current.pause();
      }
      return { ...prev, audioEnabled: !prev.audioEnabled, isPlaying: false };
    });
  }, []);

  const setIndustry = useCallback((industry: IndustryType) => {
    setState(prev => ({ ...prev, industry }));
  }, []);

  const getStepContent = useCallback((step: JourneyStep): { headline: string; body: string } => {
    const industryCopy = step.industryCopy?.[state.industry];
    return {
      headline: industryCopy?.headline || step.headline,
      body: industryCopy?.body || step.body
    };
  }, [state.industry]);

  const value: ScrollytellingContextValue = {
    ...state,
    journey,
    currentSection,
    currentStep,
    totalSections,
    totalSteps,
    next,
    back,
    goToSection,
    toggleAudio,
    setIndustry,
    getStepContent
  };

  return (
    <ScrollytellingContext.Provider value={value}>
      {children}
    </ScrollytellingContext.Provider>
  );
}

export function useScrollytelling() {
  const context = useContext(ScrollytellingContext);
  if (!context) {
    throw new Error('useScrollytelling must be used within a ScrollytellingProvider');
  }
  return context;
}
