import { motion } from "framer-motion";
import { Node } from "../Node";
import { BadgeCheck, Lock, Unlock, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function VerificationGate({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  const [isFocused, setIsFocused] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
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
      const timer = setTimeout(() => setUnlocked(true), 1500);
      return () => clearTimeout(timer);
    } else {
      setUnlocked(false);
    }
  }, [isFocused]);

  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div ref={ref} className="flex flex-col items-center gap-8">
        <div className="flex items-center gap-8">
          <motion.div 
            className="flex flex-col items-center gap-3"
            animate={isFocused && !unlocked ? { x: [0, 5, 0] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center">
              <Lock className="w-8 h-8 text-white/40" />
            </div>
            <span className="text-white/40 text-sm">User</span>
          </motion.div>
          
          <div className="flex items-center gap-2">
            <motion.div
              animate={isFocused ? { x: [0, 10, 0] } : {}}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <ArrowRight className="w-6 h-6 text-cyan-400" />
            </motion.div>
          </div>
          
          <motion.div 
            className="flex flex-col items-center gap-3"
            animate={unlocked ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 0.5 }}
          >
            <motion.div 
              className={`w-16 h-16 rounded-full border-2 flex items-center justify-center ${
                unlocked 
                  ? 'bg-cyan-500/20 border-cyan-500' 
                  : 'bg-white/5 border-white/10'
              }`}
              animate={unlocked ? { borderColor: ['rgb(6, 182, 212)', 'rgb(34, 197, 94)', 'rgb(6, 182, 212)'] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {unlocked ? (
                <BadgeCheck className="w-8 h-8 text-cyan-400" />
              ) : (
                <Unlock className="w-8 h-8 text-white/40" />
              )}
            </motion.div>
            <span className={`text-sm ${unlocked ? 'text-cyan-400' : 'text-white/40'}`}>Verified</span>
          </motion.div>
        </div>
        
        {unlocked && (
          <motion.div 
            className="flex flex-wrap justify-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {['Higher Rewards', 'Side Challenges', 'Player Eligible'].map((perk, i) => (
              <motion.div
                key={perk}
                className="px-3 py-1 bg-cyan-500/10 border border-cyan-500/30 rounded-full text-cyan-400 text-xs"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.2 }}
              >
                {perk}
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </Node>
  );
}
