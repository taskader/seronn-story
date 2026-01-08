import { motion } from "framer-motion";
import { Zap, MessageCircle, Clock, TrendingUp } from "lucide-react";
import { SiYoutube, SiTiktok, SiInstagram, SiX, SiFacebook, SiReddit, SiDiscord, SiTwitch, SiBluesky, SiThreads } from "react-icons/si";
import VaultLayout from "./VaultLayout";

const platforms = [
  { name: "YouTube", icon: SiYoutube, color: "text-red-500", type: "Long-form + Shorts" },
  { name: "TikTok", icon: SiTiktok, color: "text-white", type: "Vertical shorts" },
  { name: "Instagram", icon: SiInstagram, color: "text-pink-500", type: "Reels + Stories" },
  { name: "X (Twitter)", icon: SiX, color: "text-white", type: "Clips + threads" },
  { name: "Facebook", icon: SiFacebook, color: "text-blue-500", type: "Video + groups" },
  { name: "Reddit", icon: SiReddit, color: "text-orange-500", type: "Community posts" },
  { name: "Discord", icon: SiDiscord, color: "text-indigo-400", type: "Community hub" },
  { name: "Twitch", icon: SiTwitch, color: "text-purple-500", type: "Live streaming" },
  { name: "Bluesky", icon: SiBluesky, color: "text-sky-400", type: "Short clips" },
  { name: "Threads", icon: SiThreads, color: "text-white", type: "Quick updates" }
];

const features = [
  {
    title: "Automated Scheduling",
    icon: Clock,
    description: "Content published during optimal engagement windows for each platform"
  },
  {
    title: "Engagement Monitoring",
    icon: MessageCircle,
    description: "Track replies and comments across all platforms in real-time"
  },
  {
    title: "Response Generation",
    icon: Zap,
    description: "AI generates responses with human-in-the-loop approval before posting"
  },
  {
    title: "Performance Analytics",
    icon: TrendingUp,
    description: "Cross-platform metrics and optimization recommendations"
  }
];

export default function VaultSocial() {
  return (
    <VaultLayout currentSection="social">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">MULTI-PLATFORM</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-social-title">
            <Zap className="w-8 h-8 text-cyan-400" />
            Distribution Engine
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-social-description">
            10+ platforms, auto-posted during market hours. Every piece of content points back to the league and partner. Continuous community interaction.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-white font-medium mb-4">Platform Distribution</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {platforms.map((platform, i) => {
              const Icon = platform.icon;
              return (
                <motion.div
                  key={platform.name}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.05 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-4 text-center hover:border-cyan-500/30 transition-colors"
                  data-testid={`platform-${platform.name.toLowerCase().replace(/[\s()]/g, "-")}`}
                >
                  <Icon className={`w-6 h-6 ${platform.color} mx-auto mb-2`} />
                  <div className="text-white text-sm font-medium mb-1">{platform.name}</div>
                  <div className="text-white/40 text-xs">{platform.type}</div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-white font-medium mb-4">Distribution Features</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-5"
                  data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                      <p className="text-white/60 text-sm">{feature.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-6"
          data-testid="card-human-in-loop"
        >
          <h3 className="text-cyan-400 font-medium mb-2">Human-in-the-Loop</h3>
          <p className="text-white/80">
            All engagement responses are AI-generated but require human approval before posting. This ensures brand safety while maintaining responsive community interaction across all platforms.
          </p>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
