import { motion } from "framer-motion";
import { Node } from "../Node";
import { Radio, Users, Target, Megaphone, Crown } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const pillars = [
  { icon: Radio, label: "Sponsorship", color: "from-purple-500 to-purple-600" },
  { icon: Users, label: "Employee Offset", color: "from-orange-500 to-orange-600" },
  { icon: Target, label: "Acquisition", color: "from-cyan-500 to-cyan-600" },
  { icon: Megaphone, label: "Amplification", color: "from-green-500 to-green-600" },
  { icon: Crown, label: "Ownership", color: "from-yellow-500 to-yellow-600" },
];

export function ROIPillars({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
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
        <div className="flex items-end gap-3">
          {pillars.map((pillar, index) => {
            const height = 80 + (index % 2 === 0 ? 40 : 20) + (index * 10);
            return (
              <motion.div
                key={pillar.label}
                className="flex flex-col items-center gap-2"
                initial={{ opacity: 0, y: 20 }}
                animate={isFocused ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  className={`w-14 rounded-t-xl bg-gradient-to-t ${pillar.color} flex items-end justify-center pb-3`}
                  style={{ height: isFocused ? height : 60 }}
                  animate={isFocused ? { height } : { height: 60 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                >
                  <pillar.icon className="w-5 h-5 text-white" />
                </motion.div>
                <span className="text-white/60 text-[10px] text-center w-14 leading-tight">{pillar.label}</span>
              </motion.div>
            );
          })}
        </div>
        
        <motion.div 
          className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
          animate={isFocused ? { opacity: 1 } : { opacity: 0.5 }}
        >
          <span className="text-white/60 text-sm">Five independent ROI lanes</span>
        </motion.div>
      </div>
    </Node>
  );
}
