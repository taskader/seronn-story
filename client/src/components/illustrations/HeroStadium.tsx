import { motion } from "framer-motion";
import { Node } from "../Node";
import { Trophy, TrendingUp, Users, Radio, Zap } from "lucide-react";

export function HeroStadium({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div className="flex flex-col items-center gap-8">
        <div className="relative w-72 h-72 md:w-96 md:h-96">
          <motion.div 
            className="absolute inset-0 rounded-full border border-cyan-500/20"
            animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div 
            className="absolute inset-4 rounded-full border border-white/10"
            animate={{ rotate: 360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
          />
          <motion.div 
            className="absolute inset-8 rounded-full border border-cyan-500/30"
            animate={{ rotate: -360 }}
            transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
          />
          
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              className="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-white/20 flex items-center justify-center backdrop-blur-md"
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Trophy className="w-16 h-16 md:w-20 md:h-20 text-cyan-400" strokeWidth={1} />
            </motion.div>
          </div>
          
          <motion.div 
            className="absolute top-4 left-1/2 -translate-x-1/2"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-green-400" />
            </div>
          </motion.div>
          
          <motion.div 
            className="absolute bottom-4 left-1/2 -translate-x-1/2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-purple-400" />
            </div>
          </motion.div>
          
          <motion.div 
            className="absolute left-4 top-1/2 -translate-y-1/2"
            animate={{ x: [0, -8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
          >
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Radio className="w-5 h-5 text-orange-400" />
            </div>
          </motion.div>
          
          <motion.div 
            className="absolute right-4 top-1/2 -translate-y-1/2"
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          >
            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-yellow-400" />
            </div>
          </motion.div>
          
          <div className="absolute inset-0 bg-gradient-radial from-cyan-500/10 via-transparent to-transparent rounded-full blur-2xl" />
        </div>
      </div>
    </Node>
  );
}
