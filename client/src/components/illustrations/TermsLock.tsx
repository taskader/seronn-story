import { motion } from "framer-motion";
import { Node } from "../Node";
import { Lock, Unlock, FileText, Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function TermsLock({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  const [isFocused, setIsFocused] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const nodeCenter = rect.top + rect.height / 2;
      const distanceFromCenter = Math.abs(nodeCenter - viewportCenter);
      const threshold = window.innerHeight * 0.4;
      setIsFocused(distanceFromCenter < threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isFocused) {
      const timer = setTimeout(() => setUnlocking(true), 1000);
      return () => clearTimeout(timer);
    } else {
      setUnlocking(false);
    }
  }, [isFocused]);

  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div ref={ref} className="flex flex-col items-center gap-8">
        <motion.div 
          className={`relative w-48 h-56 rounded-xl border-2 backdrop-blur-md overflow-hidden transition-all duration-500 ${
            unlocking 
              ? 'bg-cyan-500/10 border-cyan-500' 
              : 'bg-white/5 border-white/20'
          }`}
          animate={unlocking ? { 
            boxShadow: ['0 0 20px rgba(6, 182, 212, 0.2)', '0 0 40px rgba(6, 182, 212, 0.4)', '0 0 20px rgba(6, 182, 212, 0.2)']
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="absolute top-4 left-0 right-0 flex justify-center">
            <FileText className={`w-8 h-8 ${unlocking ? 'text-cyan-400' : 'text-white/40'}`} />
          </div>
          
          <div className="absolute top-16 left-4 right-4 space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                className={`h-2 rounded-full ${unlocking ? 'bg-cyan-500/30' : 'bg-white/10'}`}
                style={{ width: `${80 - i * 10}%` }}
                animate={unlocking ? { opacity: 1 } : { opacity: 0.5 }}
                transition={{ delay: i * 0.1 }}
              />
            ))}
          </div>
          
          <motion.div 
            className="absolute inset-0 flex items-center justify-center"
            animate={unlocking ? { opacity: 0 } : { opacity: 1 }}
          >
            <div className="w-16 h-16 rounded-full bg-black/50 flex items-center justify-center backdrop-blur-md">
              <Lock className="w-8 h-8 text-white/60" />
            </div>
          </motion.div>
          
          {unlocking && (
            <motion.div 
              className="absolute bottom-4 left-4 right-4 flex items-center justify-center gap-2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Unlock className="w-4 h-4 text-cyan-400" />
              <span className="text-cyan-400 text-sm font-semibold">Terms Unlocked</span>
            </motion.div>
          )}
        </motion.div>
        
        <div className="flex items-center gap-3">
          {['Full Walkthrough', 'Context First', 'Then Terms'].map((label, i) => (
            <motion.div
              key={label}
              className="flex items-center gap-1"
              initial={{ opacity: 0 }}
              animate={isFocused ? { opacity: 1 } : { opacity: 0.5 }}
              transition={{ delay: i * 0.2 }}
            >
              <Check className="w-3 h-3 text-green-400" />
              <span className="text-white/60 text-xs">{label}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </Node>
  );
}
