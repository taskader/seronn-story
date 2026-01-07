import { motion } from "framer-motion";
import { Node } from "../Node";
import { Star, Gift, Shirt, Sparkles, Trophy, Palette } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const rewards = [
  { icon: Trophy, label: "Free Entry", color: "text-yellow-400" },
  { icon: Palette, label: "Avatar Upgrades", color: "text-purple-400" },
  { icon: Star, label: "Limited Badges", color: "text-cyan-400" },
  { icon: Shirt, label: "Merch Designs", color: "text-pink-400" },
  { icon: Sparkles, label: "Featured Perks", color: "text-green-400" },
];

export function RewardsLoop({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  const [isFocused, setIsFocused] = useState(false);
  const [activeReward, setActiveReward] = useState(0);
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
    if (!isFocused) return;
    const interval = setInterval(() => {
      setActiveReward((prev) => (prev + 1) % rewards.length);
    }, 1500);
    return () => clearInterval(interval);
  }, [isFocused]);

  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div ref={ref} className="flex flex-col items-center gap-8">
        <div className="relative">
          <motion.div 
            className="w-24 h-24 rounded-full bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/40 flex items-center justify-center"
            animate={isFocused ? { scale: [1, 1.1, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Star className="w-12 h-12 text-yellow-400" />
          </motion.div>
          
          <motion.div 
            className="absolute -top-2 -right-2 bg-cyan-500 text-black text-xs font-bold px-2 py-1 rounded-full"
            animate={isFocused ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
          >
            2,450
          </motion.div>
        </div>

        <div className="grid grid-cols-5 gap-3">
          {rewards.map((reward, index) => (
            <motion.div
              key={reward.label}
              className={`flex flex-col items-center gap-2 p-3 rounded-xl transition-all ${
                activeReward === index && isFocused
                  ? 'bg-white/10 border border-white/20'
                  : 'bg-white/5 border border-transparent'
              }`}
              animate={activeReward === index && isFocused ? { y: -5 } : { y: 0 }}
            >
              <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center`}>
                <reward.icon className={`w-5 h-5 ${reward.color}`} />
              </div>
              <span className="text-white/60 text-[10px] text-center leading-tight">{reward.label}</span>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
          animate={isFocused ? { opacity: [0.5, 1, 0.5] } : {}}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <Gift className="w-4 h-4 text-cyan-400" />
          <span className="text-white/60 text-sm">Points unlock real value</span>
        </motion.div>
      </div>
    </Node>
  );
}
