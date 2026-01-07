import { motion } from "framer-motion";
import { Node } from "../Node";
import { Shield, Check, Eye, UserCheck } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function ComplianceGate({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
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

  const checkItems = [
    { label: "Brand Safety", icon: Shield, delay: 0 },
    { label: "Compliance Check", icon: Check, delay: 0.2 },
    { label: "Human Review", icon: Eye, delay: 0.4 },
    { label: "Approval Gate", icon: UserCheck, delay: 0.6 },
  ];

  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div ref={ref} className="flex flex-col items-center gap-8">
        <div className="relative">
          <motion.div 
            className="w-24 h-24 rounded-full bg-green-500/10 border-2 border-green-500/50 flex items-center justify-center"
            animate={isFocused ? { scale: [1, 1.1, 1], borderColor: ['rgba(34, 197, 94, 0.5)', 'rgba(34, 197, 94, 0.8)', 'rgba(34, 197, 94, 0.5)'] } : {}}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Shield className="w-12 h-12 text-green-400" />
          </motion.div>
          
          {isFocused && (
            <motion.div 
              className="absolute inset-0 rounded-full border-2 border-green-400/30"
              initial={{ scale: 1, opacity: 0.8 }}
              animate={{ scale: 2, opacity: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 max-w-md">
          {checkItems.map((item, index) => (
            <motion.div
              key={item.label}
              className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3"
              initial={{ opacity: 0, x: -20 }}
              animate={isFocused ? { opacity: 1, x: 0 } : { opacity: 0.5, x: 0 }}
              transition={{ delay: item.delay, duration: 0.5 }}
            >
              <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center">
                <item.icon className="w-4 h-4 text-green-400" />
              </div>
              <span className="text-white/80 text-sm">{item.label}</span>
              {isFocused && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: item.delay + 0.5 }}
                >
                  <Check className="w-4 h-4 text-green-400" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </Node>
  );
}
