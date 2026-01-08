import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface ScrollStep {
  id: string;
  label: string;
  sectionId: string;
}

interface ScrollStepperProps {
  steps: ScrollStep[];
}

export function ScrollStepper({ steps }: ScrollStepperProps) {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    // Create IntersectionObserver to track which section is 55% in view
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '0px',
      threshold: 0.55, // Trigger when section is 55% visible
    };

    const observerCallback: IntersectionObserverCallback = (entries) => {
      // Process entries to find which section should be active
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.55) {
          const stepIndex = steps.findIndex(
            (step) => step.sectionId === entry.target.id
          );
          if (stepIndex !== -1) {
            setActiveStep(stepIndex);
          }
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    // Observe all section elements
    steps.forEach((step) => {
      const element = document.getElementById(step.sectionId);
      if (element) {
        observer.observe(element);
      }
    });

    return () => {
      observer.disconnect();
    };
  }, [steps]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Arrow key navigation
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (activeStep < steps.length - 1) {
          handleStepClick(activeStep + 1);
        }
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (activeStep > 0) {
          handleStepClick(activeStep - 1);
        }
      }
      // Number key navigation (1-5)
      else if (e.key >= '1' && e.key <= '5') {
        const stepIndex = parseInt(e.key) - 1;
        if (stepIndex >= 0 && stepIndex < steps.length) {
          handleStepClick(stepIndex);
        }
      }
      // Home/End keys
      else if (e.key === 'Home') {
        e.preventDefault();
        handleStepClick(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        handleStepClick(steps.length - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeStep, steps.length]);

  const handleStepClick = (index: number) => {
    const section = document.getElementById(steps[index].sectionId);
    if (section) {
      // Use smooth scroll with center alignment
      section.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center',
        inline: 'nearest'
      });
      // Immediately update active step to prevent stuck state
      setActiveStep(index);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 pointer-events-auto"
      role="navigation"
      aria-label="Slide navigation"
    >
      <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 shadow-xl">
        <div className="flex items-center gap-3">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            const isPast = index < activeStep;

            return (
              <div key={step.id} className="flex items-center gap-3">
                <button
                  onClick={() => handleStepClick(index)}
                  className="group relative flex items-center gap-2 transition-all"
                  aria-label={`Go to ${step.label}`}
                >
                  {/* Step Circle */}
                  <div
                    className={`relative w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${
                      isActive
                        ? 'border-cyan-400 bg-cyan-500/20 scale-110'
                        : isPast
                        ? 'border-cyan-500/60 bg-cyan-500/10'
                        : 'border-white/30 bg-white/5'
                    }`}
                  >
                    <span
                      className={`text-xs transition-colors ${
                        isActive
                          ? 'text-cyan-400'
                          : isPast
                          ? 'text-cyan-400/80'
                          : 'text-white/60'
                      }`}
                    >
                      {index + 1}
                    </span>

                    {/* Active pulse */}
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 rounded-full border-2 border-cyan-400"
                        initial={{ scale: 1, opacity: 1 }}
                        animate={{ scale: 1.5, opacity: 0 }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: 'easeOut',
                        }}
                      />
                    )}
                  </div>

                  {/* Label - show on hover or when active */}
                  <motion.span
                    initial={{ opacity: 0, width: 0 }}
                    animate={{
                      opacity: isActive ? 1 : 0,
                      width: isActive ? 'auto' : 0,
                    }}
                    className={`text-xs whitespace-nowrap overflow-hidden transition-all ${
                      isActive ? 'text-cyan-400' : 'text-white/60'
                    }`}
                  >
                    {step.label}
                  </motion.span>

                  {/* Tooltip on hover */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 bg-black border border-white/20 rounded-lg text-white text-xs whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {step.label}
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-white/20" />
                  </div>
                </button>

                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div
                    className={`w-8 h-0.5 transition-all ${
                      index < activeStep
                        ? 'bg-cyan-500/60'
                        : 'bg-white/20'
                    }`}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Progress Bar underneath */}
      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-500 to-blue-500"
          initial={{ width: '0%' }}
          animate={{
            width: `${((activeStep + 1) / steps.length) * 100}%`,
          }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}