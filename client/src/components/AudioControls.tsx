import { Volume2, VolumeX, Loader2, AlertCircle, Settings2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useScrollytelling } from '@/context/ScrollytellingContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuLabel,
  DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

const VOICES = [
  { id: 'onyx', name: 'Onyx (Deep/Authoritative)' },
  { id: 'alloy', name: 'Alloy (Neutral/Clean)' },
  { id: 'echo', name: 'Echo (Warm/Balanced)' },
  { id: 'fable', name: 'Fable (British/Distinct)' },
];

export function AudioControls() {
  const {
    audioEnabled,
    isPlaying,
    isLoadingAudio,
    audioError,
    toggleAudio,
    currentSection,
    voice,
    setVoice
  } = useScrollytelling();

  const hasScript = currentSection?.narrationScript;

  return (
    <div className="flex items-center gap-2">
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="text-white/40 hover:text-white h-8 w-8">
            <Settings2 className="w-4 h-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="bg-slate-900 border-white/10 text-white">
          <DropdownMenuLabel>Narration Voice</DropdownMenuLabel>
          <DropdownMenuSeparator className="bg-white/10" />
          {VOICES.map((v) => (
            <DropdownMenuItem
              key={v.id}
              onClick={() => setVoice(v.id)}
              className={`cursor-pointer hover:bg-white/10 ${voice === v.id ? 'text-cyan-400 bg-cyan-500/10' : 'text-white/70'}`}
            >
              {v.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>

      <Tooltip>
        <TooltipTrigger asChild>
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
        </TooltipTrigger>
        <TooltipContent>
          <p>{audioEnabled ? 'Disable narration' : 'Enable AI narration'}</p>
        </TooltipContent>
      </Tooltip>

      <AnimatePresence mode="wait">
        {audioEnabled && isLoadingAudio && hasScript && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-2"
          >
            <Loader2 className="w-3 h-3 text-cyan-400 animate-spin" />
            <span className="text-white/40 text-xs font-mono">Generating...</span>
          </motion.div>
        )}
        {audioEnabled && audioError && (
          <motion.div
            key="error"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-2"
          >
            <AlertCircle className="w-3 h-3 text-red-400" />
            <span className="text-red-400/80 text-xs font-mono">Audio unavailable</span>
          </motion.div>
        )}
        {audioEnabled && isPlaying && !isLoadingAudio && !audioError && hasScript && (
          <motion.div
            key="playing"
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
        {audioEnabled && !isPlaying && !isLoadingAudio && !audioError && (
          <motion.div
            key="ready"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            className="flex items-center gap-2"
          >
            <span className="text-white/40 text-xs font-mono">Audio on</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
