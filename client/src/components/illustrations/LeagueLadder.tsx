import { motion } from "framer-motion";
import { Node } from "../Node";
import { Trophy, Medal, Award, ChevronUp } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const divisions = [
  { name: "Pro", color: "from-yellow-500/30 to-orange-500/30", border: "border-yellow-500/50", icon: Trophy, textColor: "text-yellow-400" },
  { name: "Enthusiast", color: "from-cyan-500/30 to-blue-500/30", border: "border-cyan-500/50", icon: Medal, textColor: "text-cyan-400" },
  { name: "Novice", color: "from-purple-500/30 to-pink-500/30", border: "border-purple-500/50", icon: Award, textColor: "text-purple-400" },
];

export function LeagueLadder({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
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
        <div className="flex flex-col gap-4 w-72">
          {divisions.map((div, index) => (
            <motion.div
              key={div.name}
              className={`relative bg-gradient-to-r ${div.color} border ${div.border} rounded-xl p-4 backdrop-blur-md`}
              initial={{ opacity: 0, x: -20 }}
              animate={isFocused ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-lg bg-black/30 flex items-center justify-center`}>
                    <div.icon className={`w-5 h-5 ${div.textColor}`} />
                  </div>
                  <div>
                    <div className={`font-bold ${div.textColor}`}>{div.name}</div>
                    <div className="text-white/40 text-xs">Division {3 - index}</div>
                  </div>
                </div>
                
                {index > 0 && (
                  <motion.div
                    animate={isFocused ? { y: [0, -5, 0] } : {}}
                    transition={{ duration: 1, repeat: Infinity, delay: index * 0.3 }}
                  >
                    <ChevronUp className="w-5 h-5 text-white/40" />
                  </motion.div>
                )}
              </div>
              
              {isFocused && (
                <motion.div 
                  className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl"
                  style={{ background: `linear-gradient(to bottom, ${div.textColor === 'text-yellow-400' ? '#eab308' : div.textColor === 'text-cyan-400' ? '#06b6d4' : '#a855f7'}, transparent)` }}
                  initial={{ scaleY: 0 }}
                  animate={{ scaleY: 1 }}
                  transition={{ delay: index * 0.2 + 0.3 }}
                />
              )}
            </motion.div>
          ))}
        </div>
        
        <div className="text-center">
          <div className="text-white/60 text-sm">Progression through performance</div>
          <div className="text-white/40 text-xs mt-1">Seasons, broadcasts, storylines</div>
        </div>
      </div>
    </Node>
  );
}
