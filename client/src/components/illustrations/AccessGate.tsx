import { motion } from "framer-motion";
import { Node } from "../Node";
import { Lock, Key, Shield, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function AccessGate({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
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
        <div className="flex items-center gap-6">
          <motion.div 
            className="flex flex-col items-center gap-2"
            animate={isFocused ? { x: [0, 5, 0] } : {}}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <div className="w-12 h-12 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center">
              <Key className="w-6 h-6 text-cyan-400" />
            </div>
            <span className="text-white/40 text-xs">Request</span>
          </motion.div>
          
          <ArrowRight className="w-5 h-5 text-white/20" />
          
          <motion.div 
            className="flex flex-col items-center gap-2"
            animate={isFocused ? { scale: [1, 1.05, 1] } : {}}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          >
            <div className="w-12 h-12 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center">
              <Shield className="w-6 h-6 text-purple-400" />
            </div>
            <span className="text-white/40 text-xs">Verify</span>
          </motion.div>
          
          <ArrowRight className="w-5 h-5 text-white/20" />
          
          <motion.div 
            className="flex flex-col items-center gap-2"
            animate={isFocused ? { y: [0, -5, 0] } : {}}
            transition={{ duration: 1.5, repeat: Infinity, delay: 1 }}
          >
            <div className="w-12 h-12 rounded-lg bg-green-500/10 border border-green-500/30 flex items-center justify-center">
              <Lock className="w-6 h-6 text-green-400" />
            </div>
            <span className="text-white/40 text-xs">Access</span>
          </motion.div>
        </div>

        <motion.div 
          className="bg-white/5 border border-white/10 rounded-xl p-6 max-w-sm"
          animate={isFocused ? { borderColor: ['rgba(255,255,255,0.1)', 'rgba(6, 182, 212, 0.3)', 'rgba(255,255,255,0.1)'] } : {}}
          transition={{ duration: 3, repeat: Infinity }}
        >
          <div className="text-center">
            <div className="text-white font-semibold mb-2">Partner Vault</div>
            <div className="text-white/40 text-sm mb-4">Full journeys and term sheet</div>
            <div className="flex flex-col gap-2 text-left">
              {['Sponsorship inventory details', 'Employee offset breakdown', 'Full payment schedule', 'Buyout terms'].map((item, i) => (
                <motion.div 
                  key={item}
                  className="flex items-center gap-2 text-white/60 text-xs"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isFocused ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-1 h-1 rounded-full bg-cyan-400" />
                  {item}
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </Node>
  );
}
