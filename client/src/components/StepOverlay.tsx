import { motion, AnimatePresence } from 'framer-motion';
import { useScrollytelling } from '@/context/ScrollytellingContext';
import { ChevronUp, ChevronDown, Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useState } from 'react';
import { SponsorshipPopup } from '@/components/popups/SponsorshipPopup';
import { EmployeeOffsetPopup } from '@/components/popups/EmployeeOffsetPopup';
import { ConversionJourneyPopup } from '@/components/popups/ConversionJourneyPopup';

export function StepOverlay() {
  const { 
    currentSection, 
    currentStep, 
    currentSectionIndex,
    currentStepIndex,
    totalSections,
    totalSteps,
    next, 
    back,
    getStepContent
  } = useScrollytelling();

  const [sponsorshipOpen, setSponsorshipOpen] = useState(false);
  const [employeeOffsetOpen, setEmployeeOffsetOpen] = useState(false);
  const [conversionOpen, setConversionOpen] = useState(false);

  if (!currentSection || !currentStep) return null;

  const content = getStepContent(currentStep);
  const canGoBack = currentSectionIndex > 0 || currentStepIndex > 0;
  const canGoForward = currentSectionIndex < totalSections - 1 || currentStepIndex < totalSteps - 1;

  const handlePopupTrigger = () => {
    if (!currentStep.optionalPopupId) return;
    
    switch (currentStep.optionalPopupId) {
      case 'sponsorship':
        setSponsorshipOpen(true);
        break;
      case 'employeeOffset':
        setEmployeeOffsetOpen(true);
        break;
      case 'conversionJourney':
        setConversionOpen(true);
        break;
    }
  };

  return (
    <>
      <motion.div 
        className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4"
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <div className="bg-black/90 backdrop-blur-lg border border-white/10 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-white/40 text-xs font-mono">
                {currentSectionIndex + 1}/{totalSections}
              </span>
              <span className="text-white/20">|</span>
              <span className="text-cyan-400 text-xs font-mono">
                Step {currentStepIndex + 1}/{totalSteps}
              </span>
            </div>
            
            {currentSection.complianceNote && (
              <Badge variant="outline" className="text-xs border-amber-500/30 text-amber-400/80">
                Human-in-the-Loop
              </Badge>
            )}
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={`${currentSectionIndex}-${currentStepIndex}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <h4 className="text-white font-display text-lg mb-1">{content.headline}</h4>
              <p className="text-white/50 text-sm leading-relaxed">{content.body}</p>
            </motion.div>
          </AnimatePresence>

          {currentStep.optionalPopupId && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handlePopupTrigger}
              className="mt-3 text-cyan-400 hover:text-cyan-300"
              data-testid="button-view-details"
            >
              <Info className="w-4 h-4 mr-2" />
              View Details
            </Button>
          )}

          {currentSection.roiCallouts.length > 0 && (
            <div className="mt-3 pt-3 border-t border-white/10">
              <div className="flex flex-wrap gap-1">
                {currentSection.roiCallouts.map((callout, idx) => (
                  <Badge 
                    key={idx}
                    variant="secondary"
                    className="text-xs bg-white/5 text-white/60 border-none"
                  >
                    {callout.pillar}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/10">
            <Button
              variant="ghost"
              size="sm"
              onClick={back}
              disabled={!canGoBack}
              className="text-white/60"
              data-testid="button-back"
            >
              <ChevronUp className="w-4 h-4 mr-1" />
              Back
            </Button>
            
            <Button
              variant="default"
              size="sm"
              onClick={next}
              disabled={!canGoForward}
              className="bg-cyan-500/20 text-cyan-400 hover:bg-cyan-500/30"
              data-testid="button-next"
            >
              Next
              <ChevronDown className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </motion.div>

      <SponsorshipPopup open={sponsorshipOpen} onOpenChange={setSponsorshipOpen} />
      <EmployeeOffsetPopup open={employeeOffsetOpen} onOpenChange={setEmployeeOffsetOpen} />
      <ConversionJourneyPopup open={conversionOpen} onOpenChange={setConversionOpen} />
    </>
  );
}
