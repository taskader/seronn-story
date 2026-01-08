import { motion } from "framer-motion";
import { Video, Scissors, Share2, Mic, Image, FileText, Play, CheckCircle } from "lucide-react";

interface PipelineStageProps {
  icon: React.ComponentType<any>;
  title: string;
  count: number;
  status: "active" | "queued" | "complete";
  delay?: number;
}

function PipelineStage({ icon: Icon, title, count, status, delay = 0 }: PipelineStageProps) {
  const statusColors = {
    active: "border-cyan-500/40 bg-cyan-500/10",
    queued: "border-yellow-500/30 bg-yellow-500/5",
    complete: "border-green-500/30 bg-green-500/5"
  };
  
  const statusBadges = {
    active: <span className="px-2 py-0.5 bg-cyan-500/20 text-cyan-400 text-xs rounded">PROCESSING</span>,
    queued: <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-400 text-xs rounded">QUEUED</span>,
    complete: <span className="px-2 py-0.5 bg-green-500/20 text-green-400 text-xs rounded">COMPLETE</span>
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      className={`border ${statusColors[status]} rounded-xl p-4`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center">
            <Icon className="w-5 h-5 text-cyan-400" />
          </div>
          <div>
            <div className="text-white font-medium text-sm">{title}</div>
            <div className="text-white/40 text-xs">{count} items</div>
          </div>
        </div>
        {statusBadges[status]}
      </div>
    </motion.div>
  );
}

interface ContentCardProps {
  type: "episode" | "clip" | "podcast" | "social";
  title: string;
  duration?: string;
  platforms?: string[];
  delay?: number;
}

function ContentCard({ type, title, duration, platforms, delay = 0 }: ContentCardProps) {
  const typeConfig = {
    episode: { icon: Video, color: "purple", label: "Full Episode" },
    clip: { icon: Scissors, color: "cyan", label: "Viral Clip" },
    podcast: { icon: Mic, color: "orange", label: "Podcast" },
    social: { icon: Share2, color: "green", label: "Social Post" }
  };
  
  const config = typeConfig[type];
  const Icon = config.icon;
  
  const colorClasses = {
    purple: "border-purple-500/30 bg-purple-500/5",
    cyan: "border-cyan-500/30 bg-cyan-500/5",
    orange: "border-orange-500/30 bg-orange-500/5",
    green: "border-green-500/30 bg-green-500/5"
  };
  
  const iconColors = {
    purple: "text-purple-400",
    cyan: "text-cyan-400",
    orange: "text-orange-400",
    green: "text-green-400"
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`border ${colorClasses[config.color as keyof typeof colorClasses]} rounded-lg p-3`}
    >
      <div className="flex items-start gap-3">
        <div className="w-16 h-12 rounded bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
          <Play className="w-5 h-5 text-white/40" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Icon className={`w-3.5 h-3.5 ${iconColors[config.color as keyof typeof iconColors]}`} />
            <span className="text-white/50 text-xs">{config.label}</span>
          </div>
          <div className="text-white text-sm truncate">{title}</div>
          {duration && <div className="text-white/40 text-xs mt-0.5">{duration}</div>}
          {platforms && (
            <div className="flex gap-1 mt-2">
              {platforms.map((p, i) => (
                <span key={i} className="px-1.5 py-0.5 bg-white/10 rounded text-xs text-white/60">{p}</span>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function ContentFactoryVisual({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          <PipelineStage icon={FileText} title="Scripts" count={12} status="complete" delay={0.1} />
          <PipelineStage icon={Video} title="Videos" count={4} status="active" delay={0.2} />
          <PipelineStage icon={Scissors} title="Clips" count={28} status="queued" delay={0.3} />
          <PipelineStage icon={Share2} title="Posts" count={45} status="queued" delay={0.4} />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="bg-white/5 border border-white/10 rounded-xl p-4"
        >
          <div className="flex items-center justify-between gap-4 mb-4">
            <div className="flex items-center gap-2">
              <Video className="w-4 h-4 text-cyan-400" />
              <span className="text-white font-medium text-sm">Production Queue</span>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <span className="text-white/40">Today:</span>
              <span className="text-green-400">14 completed</span>
              <span className="text-white/20">|</span>
              <span className="text-cyan-400">3 processing</span>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <ContentCard 
              type="episode" 
              title="Morning Market Movers - Jan 8" 
              duration="12:34"
              delay={0.6}
            />
            <ContentCard 
              type="clip" 
              title="TSLA Breakout Analysis" 
              duration="0:45"
              platforms={["TikTok", "Reels", "Shorts"]}
              delay={0.7}
            />
            <ContentCard 
              type="podcast" 
              title="Weekly Wrap: Tech Sector" 
              duration="28:15"
              delay={0.8}
            />
            <ContentCard 
              type="social" 
              title="Market sentiment thread"
              platforms={["X", "Threads", "Bluesky"]}
              delay={0.9}
            />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="grid grid-cols-3 gap-4"
        >
          <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 border border-purple-500/20 rounded-xl p-4 text-center">
            <div className="text-2xl font-display font-bold text-purple-400">~40</div>
            <div className="text-white/60 text-xs mt-1">Clips per episode</div>
          </div>
          <div className="bg-gradient-to-br from-cyan-500/10 to-cyan-500/5 border border-cyan-500/20 rounded-xl p-4 text-center">
            <div className="text-2xl font-display font-bold text-cyan-400">6.5h</div>
            <div className="text-white/60 text-xs mt-1">Avg production time</div>
          </div>
          <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 border border-green-500/20 rounded-xl p-4 text-center">
            <div className="text-2xl font-display font-bold text-green-400">~25x</div>
            <div className="text-white/60 text-xs mt-1">Content multiplier</div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
