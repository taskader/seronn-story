import { createContext, useContext, useState, useCallback, useRef, useEffect, ReactNode } from 'react';
import { JourneyData, JourneySection, JourneyStep, IndustryType } from '@/content/journeys/dayradePitch';

interface ScrollytellingState {
  currentSectionIndex: number;
  currentStepIndex: number;
  audioEnabled: boolean;
  isPlaying: boolean;
  isLoadingAudio: boolean;
  audioError: string | null;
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
    isLoadingAudio: false,
    audioError: null,
    industry: 'propFirm'
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioCache = useRef<Record<string, string>>({});

  const currentSection = journey.sections[state.currentSectionIndex] || null;
  const currentStep = currentSection?.steps[state.currentStepIndex] || null;
  const totalSections = journey.sections.length;
  const totalSteps = currentSection?.steps.length || 0;

  const generateAndPlayAudio = useCallback(async (section: JourneySection, isEnabled: boolean) => {
    if (!isEnabled || !section.narrationScript) return;

    const sectionId = section.id;
    
    if (audioRef.current) {
      audioRef.current.pause();
    }

    if (audioCache.current[sectionId]) {
      const audio = new Audio(audioCache.current[sectionId]);
      audioRef.current = audio;
      setState(prev => ({ ...prev, isPlaying: true, isLoadingAudio: false, audioError: null }));
      audio.play().catch(() => {});
      audio.onended = () => setState(prev => ({ ...prev, isPlaying: false }));
      return;
    }

    setState(prev => ({ ...prev, isLoadingAudio: true, isPlaying: false, audioError: null }));

    try {
      const response = await fetch('/api/audio/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sectionId: section.id,
          script: section.narrationScript,
          voice: 'onyx'
        })
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || 'Failed to generate audio');
      }

      const data = await response.json();
      const audioUrl = data.url;
      audioCache.current[sectionId] = audioUrl;

      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onerror = () => {
        setState(prev => ({ ...prev, isPlaying: false, audioError: 'Audio playback failed' }));
      };
      
      setState(prev => ({ ...prev, isPlaying: true, isLoadingAudio: false, audioError: null }));
      audio.play().catch(() => {
        setState(prev => ({ ...prev, isPlaying: false, audioError: 'Audio playback failed' }));
      });
      audio.onended = () => setState(prev => ({ ...prev, isPlaying: false }));
    } catch (err) {
      console.error('Audio generation error:', err);
      const message = err instanceof Error ? err.message : 'Audio generation failed';
      setState(prev => ({ ...prev, isLoadingAudio: false, audioError: message }));
    }
  }, []);

  useEffect(() => {
    if (state.audioEnabled && currentSection?.narrationScript) {
      generateAndPlayAudio(currentSection, state.audioEnabled);
    }
  }, [state.currentSectionIndex, state.audioEnabled, currentSection, generateAndPlayAudio]);

  const next = useCallback(() => {
    setState(prev => {
      const section = journey.sections[prev.currentSectionIndex];
      if (!section) return prev;

      if (prev.currentStepIndex < section.steps.length - 1) {
        return { ...prev, currentStepIndex: prev.currentStepIndex + 1 };
      }

      if (prev.currentSectionIndex < journey.sections.length - 1) {
        return { 
          ...prev, 
          currentSectionIndex: prev.currentSectionIndex + 1, 
          currentStepIndex: 0 
        };
      }

      return prev;
    });
  }, [journey]);

  const back = useCallback(() => {
    setState(prev => {
      if (prev.currentStepIndex > 0) {
        return { ...prev, currentStepIndex: prev.currentStepIndex - 1 };
      }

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
      setState(prev => ({ 
        ...prev, 
        currentSectionIndex: index, 
        currentStepIndex: 0 
      }));
    }
  }, [journey]);

  const toggleAudio = useCallback(() => {
    setState(prev => {
      if (prev.audioEnabled && audioRef.current) {
        audioRef.current.pause();
      }
      return { ...prev, audioEnabled: !prev.audioEnabled, isPlaying: false, isLoadingAudio: false, audioError: null };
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
