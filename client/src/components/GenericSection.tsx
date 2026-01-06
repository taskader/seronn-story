import { motion } from 'framer-motion';
import { JourneySection } from '@/content/journeys/types';
import { useScrollytelling } from '@/context/ScrollytellingContext';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle } from 'lucide-react';

interface GenericSectionProps {
  section: JourneySection;
  scrollProgress: number;
  chapterProgress: number;
}

export function GenericSection({ section, scrollProgress, chapterProgress }: GenericSectionProps) {
  const { getStepContent } = useScrollytelling();
  const currentStep = section.steps[0];
  const content = currentStep ? getStepContent(currentStep) : null;

  const isInView = Math.abs(scrollProgress - chapterProgress) < 0.15;

  return (
    <motion.div
      className="relative py-16 md:py-24"
      initial={{ opacity: 0 }}
      animate={{ opacity: isInView ? 1 : 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <div className="max-w-3xl mx-auto text-center space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Badge variant="outline" className="text-cyan-400 border-cyan-400/30 mb-4">
            {section.shortSubtitle}
          </Badge>
        </motion.div>

        <motion.h2
          className="text-3xl md:text-5xl font-display font-bold text-white"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {section.title}
        </motion.h2>

        {content && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isInView ? 1 : 0, y: isInView ? 0 : 20 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h3 className="text-xl md:text-2xl font-display text-white/90">
              {content.headline}
            </h3>
            <p className="text-white/60 max-w-xl mx-auto leading-relaxed">
              {content.body}
            </p>
          </motion.div>
        )}

        {section.roiCallouts.length > 0 && (
          <motion.div
            className="flex flex-wrap justify-center gap-2 pt-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {section.roiCallouts.map((callout, i) => (
              <Badge key={i} variant="secondary" className="bg-white/5 text-white/60 text-xs">
                {callout.pillar}: {callout.text}
              </Badge>
            ))}
          </motion.div>
        )}

        {section.complianceNote && (
          <motion.div
            className="flex items-center justify-center gap-2 pt-4 text-amber-400/80 text-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: isInView ? 1 : 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>{section.complianceNote}</span>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
