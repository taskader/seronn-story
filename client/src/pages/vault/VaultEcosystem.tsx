import { motion } from "framer-motion";
import { Map, Search, Cpu, Video, Scissors, Share2, Eye, Users, Trophy, Award, TrendingUp, MessageCircle, Radio, BadgeCheck, Repeat } from "lucide-react";
import VaultLayout from "./VaultLayout";

const ecosystemStages = [
  { id: 1, title: "Signal Discovery", icon: Search, description: "AI monitors public trading conversations across social platforms", phase: "content" },
  { id: 2, title: "AI Analysis", icon: Cpu, description: "Extract topics, tickers, catalysts, and sentiment in real-time", phase: "content" },
  { id: 3, title: "Full Episode Production", icon: Video, description: "Automated show assembly with AI commentators", phase: "content" },
  { id: 4, title: "Highlight Detection", icon: Eye, description: "Identify key moments for clip extraction", phase: "content" },
  { id: 5, title: "Clip Extraction", icon: Scissors, description: "Generate platform-optimized shorts automatically", phase: "content" },
  { id: 6, title: "Multi-Platform Distribution", icon: Share2, description: "Publish to 10+ social platforms simultaneously", phase: "content" },
  { id: 7, title: "Social Traffic", icon: TrendingUp, description: "Drive viewers to the Dayrade platform", phase: "conversion" },
  { id: 8, title: "Landing Conversion", icon: Users, description: "Convert viewers into registered users", phase: "conversion" },
  { id: 9, title: "Email Nurture", icon: MessageCircle, description: "Automated engagement and retention sequences", phase: "conversion" },
  { id: 10, title: "Tournament Entry", icon: Trophy, description: "Users enter tournaments through partner", phase: "conversion" },
  { id: 11, title: "Live Gameplay", icon: Radio, description: "Real-time tournament participation", phase: "advocacy" },
  { id: 12, title: "Rewards Unlock", icon: Award, description: "Points earned through engagement and performance", phase: "advocacy" },
  { id: 13, title: "Identity Creation", icon: BadgeCheck, description: "Spirit animal avatars and player cards", phase: "advocacy" },
  { id: 14, title: "Social Sharing", icon: Repeat, description: "Users share achievements organically", phase: "advocacy" },
  { id: 15, title: "Advocate Loop", icon: TrendingUp, description: "Users become brand ambassadors", phase: "advocacy" }
];

function getPhaseStyles(phase: string) {
  switch (phase) {
    case "content":
      return {
        bg: "bg-cyan-500/10",
        border: "border-cyan-500/30",
        text: "text-cyan-400"
      };
    case "conversion":
      return {
        bg: "bg-purple-500/10",
        border: "border-purple-500/30",
        text: "text-purple-400"
      };
    case "advocacy":
      return {
        bg: "bg-emerald-500/10",
        border: "border-emerald-500/30",
        text: "text-emerald-400"
      };
    default:
      return {
        bg: "bg-white/10",
        border: "border-white/30",
        text: "text-white/60"
      };
  }
}

export default function VaultEcosystem() {
  return (
    <VaultLayout currentSection="ecosystem">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">VIRAL ENGINE</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-ecosystem-title">
            <Map className="w-8 h-8 text-cyan-400" />
            The Ecosystem
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-ecosystem-description">
            AI scrapes signals → auto-edits clips → multi-platform distribution → organic reach → user conversion → tournament engagement → viral advocacy loop
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-emerald-500/50" />
          
          <div className="space-y-6">
            {ecosystemStages.map((stage, i) => {
              const Icon = stage.icon;
              const styles = getPhaseStyles(stage.phase);
              
              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="relative pl-16"
                  data-testid={`stage-${stage.id}`}
                >
                  <div className={`absolute left-0 w-12 h-12 rounded-xl ${styles.bg} ${styles.border} border flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${styles.text}`} />
                  </div>
                  
                  <div className="bg-white/5 border border-white/10 rounded-xl p-4">
                    <div className="flex items-center gap-3 mb-1">
                      <span className={`${styles.text} font-mono text-sm`}>#{stage.id}</span>
                      <h3 className="text-white font-medium">{stage.title}</h3>
                    </div>
                    <p className="text-white/60 text-sm">{stage.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-6"
          data-testid="card-key-outcome"
        >
          <h3 className="text-cyan-400 font-medium mb-2">Key Outcome</h3>
          <p className="text-white/80">
            A self-sustaining content and engagement engine that converts social viewers into tournament players and brand advocates—all without manual intervention.
          </p>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
