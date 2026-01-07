import { motion } from "framer-motion";
import { Node } from "../Node";
import { Mic, Radio, Users, Headphones } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function PodcastStudio({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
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
      <div ref={ref} className="flex flex-col items-center gap-8">
        <div className="relative bg-black/50 border border-white/10 rounded-2xl p-8 backdrop-blur-md">
          <div className="flex items-center gap-8">
            <motion.div 
              className="flex flex-col items-center gap-4"
              animate={isFocused ? { y: [0, -5, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-cyan-400" />
                </div>
              </div>
              <div className="text-white/60 text-xs font-mono">Host A</div>
            </motion.div>
            
            <div className="flex flex-col items-center gap-2">
              <Radio className="w-8 h-8 text-orange-400" />
              {isFocused && (
                <motion.div 
                  className="flex gap-1"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  {[1, 2, 3, 4, 5].map((i) => (
                    <motion.div
                      key={i}
                      className="w-1 bg-cyan-400 rounded-full"
                      animate={{ height: [8, 20, 8] }}
                      transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                    />
                  ))}
                </motion.div>
              )}
              <div className="text-white/40 text-xs">LIVE</div>
            </div>
            
            <motion.div 
              className="flex flex-col items-center gap-4"
              animate={isFocused ? { y: [0, -5, 0] } : {}}
              transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
            >
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Mic className="w-5 h-5 text-purple-400" />
                </div>
              </div>
              <div className="text-white/60 text-xs font-mono">Host B</div>
            </motion.div>
          </div>
          
          <div className="mt-6 flex items-center justify-center gap-4">
            <div className="flex items-center gap-2 text-white/40 text-xs">
              <Headphones className="w-4 h-4" />
              <span>12.4k listening</span>
            </div>
            <div className="flex items-center gap-2 text-white/40 text-xs">
              <Users className="w-4 h-4" />
              <span>Character Brands</span>
            </div>
          </div>
        </div>
      </div>
    </Node>
  );
}
