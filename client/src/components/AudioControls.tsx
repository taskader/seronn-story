import { Volume2, VolumeX } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollytelling } from '@/context/ScrollytellingContext';
import { motion, AnimatePresence } from 'framer-motion';

export function AudioControls() {
  const { audioEnabled, isPlaying, toggleAudio, currentSection } = useScrollytelling();
  const hasAudio = currentSection?.narrationAudioSrc;

  return (
    <div className="flex items-center gap-2">
      <Button
        size="icon"
        variant="ghost"
        onClick={toggleAudio}
        className="text-white/60 hover:text-white"
        data-testid="button-audio-toggle"
      >
        {audioEnabled ? (
          <Volume2 className="w-4 h-4" />
        ) : (
          <VolumeX className="w-4 h-4" />
        )}
      </Button>
      
      <AnimatePresence>
        {audioEnabled && isPlaying && hasAudio && (
          <motion.div
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-2"
          >
            <div className="flex gap-0.5">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  className="w-0.5 h-3 bg-cyan-400 rounded-full"
                  animate={{ scaleY: [0.3, 1, 0.3] }}
                  transition={{
                    duration: 0.6,
                    repeat: Infinity,
                    delay: i * 0.2
                  }}
                />
              ))}
            </div>
            <span className="text-white/40 text-xs font-mono">Now playing</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
