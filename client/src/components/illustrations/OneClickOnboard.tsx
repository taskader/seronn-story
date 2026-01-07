import { motion } from "framer-motion";
import { Node } from "../Node";
import { MousePointerClick, Sparkles, Check, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function OneClickOnboard({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  const [isFocused, setIsFocused] = useState(false);
  const [clicked, setClicked] = useState(false);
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
      const timer = setTimeout(() => setClicked(true), 2000);
      return () => clearTimeout(timer);
    } else {
      setClicked(false);
    }
  }, [isFocused]);

  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div ref={ref} className="flex flex-col items-center gap-8">
        <div className="flex items-center gap-6">
          <div className="flex flex-col items-center gap-2">
            <div className="w-12 h-12 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
              <Check className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-cyan-400 text-xs">Verified</span>
          </div>
          
          <motion.div
            animate={isFocused && !clicked ? { x: [0, 10, 0] } : {}}
            transition={{ duration: 0.8, repeat: Infinity }}
          >
            <ArrowRight className="w-6 h-6 text-white/40" />
          </motion.div>
          
          <motion.div 
            className={`relative px-8 py-4 rounded-xl border-2 cursor-pointer transition-all ${
              clicked 
                ? 'bg-green-500/20 border-green-500' 
                : 'bg-cyan-500/10 border-cyan-500/50'
            }`}
            animate={isFocused && !clicked ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
            whileHover={{ scale: 1.05 }}
          >
            {clicked ? (
              <motion.div 
                className="flex items-center gap-2"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
              >
                <Check className="w-5 h-5 text-green-400" />
                <span className="text-green-400 font-semibold">Partner Client</span>
              </motion.div>
            ) : (
              <div className="flex items-center gap-2">
                <MousePointerClick className="w-5 h-5 text-cyan-400" />
                <span className="text-white font-semibold">Become Player</span>
              </div>
            )}
            
            {clicked && (
              <motion.div
                className="absolute -top-2 -right-2"
                initial={{ scale: 0, rotate: -45 }}
                animate={{ scale: 1, rotate: 0 }}
              >
                <Sparkles className="w-6 h-6 text-yellow-400" />
              </motion.div>
            )}
          </motion.div>
        </div>
        
        {clicked && (
          <motion.div 
            className="text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="text-green-400 text-sm font-semibold">Qualified Acquisition Event</div>
            <div className="text-white/40 text-xs mt-1">Exclusive handoff to partner</div>
          </motion.div>
        )}
      </div>
    </Node>
  );
}
