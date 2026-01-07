import { motion } from "framer-motion";
import { Node } from "../Node";
import { Star, Award, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function IdentityCard({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  const [isFocused, setIsFocused] = useState(false);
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

  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div ref={ref} className="flex flex-col items-center gap-6">
        <motion.div 
          className="relative bg-gradient-to-br from-cyan-900/30 to-purple-900/30 border border-white/20 rounded-2xl p-6 w-72 backdrop-blur-md"
          animate={isFocused ? { 
            boxShadow: ['0 0 20px rgba(6, 182, 212, 0.2)', '0 0 40px rgba(6, 182, 212, 0.4)', '0 0 20px rgba(6, 182, 212, 0.2)']
          } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="absolute top-3 right-3">
            <motion.div
              animate={isFocused ? { rotate: 360 } : {}}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-5 h-5 text-yellow-400" />
            </motion.div>
          </div>
          
          <div className="flex items-start gap-4">
            <motion.div 
              className="w-20 h-20 rounded-xl bg-gradient-to-br from-cyan-500/30 to-purple-500/30 border border-white/20 flex items-center justify-center overflow-hidden"
              animate={isFocused ? { scale: [1, 1.05, 1] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="text-4xl">🦊</div>
            </motion.div>
            
            <div className="flex-1">
              <div className="text-white font-bold text-lg">@TradingFox</div>
              <div className="text-cyan-400 text-sm">Spirit Animal: Fox</div>
              <div className="flex items-center gap-1 mt-2">
                <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                <span className="text-white/60 text-xs">2,450 pts</span>
              </div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Award className="w-4 h-4 text-cyan-400" />
                <span className="text-white/60 text-sm">New Player</span>
              </div>
              <div className="text-white/40 text-xs">Joined today</div>
            </div>
          </div>
          
          <motion.div 
            className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-b-2xl"
            animate={isFocused ? { opacity: [0.5, 1, 0.5] } : { opacity: 0.5 }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </motion.div>
      </div>
    </Node>
  );
}
