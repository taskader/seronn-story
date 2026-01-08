import { motion } from "framer-motion";
import { Trophy, Users, Award, Radio, TrendingUp, Star } from "lucide-react";
import VaultLayout from "./VaultLayout";

type DivisionColor = "amber" | "cyan" | "purple";

interface Division {
  name: string;
  color: DivisionColor;
  description: string;
  features: string[];
}

const divisions: Division[] = [
  {
    name: "Novice",
    color: "amber",
    description: "Entry-level division for new players",
    features: ["Basic tournaments", "Learning resources", "Starter rewards"]
  },
  {
    name: "Enthusiast",
    color: "cyan",
    description: "Intermediate players with proven track record",
    features: ["Higher stakes", "Exclusive tournaments", "Enhanced rewards"]
  },
  {
    name: "Pro",
    color: "purple",
    description: "Top-tier competitive division",
    features: ["Premium tournaments", "Broadcast features", "Maximum rewards"]
  }
];

function getDivisionStyles(color: DivisionColor) {
  switch (color) {
    case "amber":
      return {
        bg: "bg-amber-500/5",
        border: "border-amber-500/20",
        title: "text-amber-400",
        dot: "bg-amber-400"
      };
    case "cyan":
      return {
        bg: "bg-cyan-500/5",
        border: "border-cyan-500/20",
        title: "text-cyan-400",
        dot: "bg-cyan-400"
      };
    case "purple":
      return {
        bg: "bg-purple-500/5",
        border: "border-purple-500/20",
        title: "text-purple-400",
        dot: "bg-purple-400"
      };
  }
}

const features = [
  {
    title: "Real-Time Leaderboards",
    icon: TrendingUp,
    description: "Live ranking updates during market hours with dynamic standings"
  },
  {
    title: "Division Progression",
    icon: Star,
    description: "Skill-based advancement between Novice, Enthusiast, and Pro tiers"
  },
  {
    title: "Live Broadcasts",
    icon: Radio,
    description: "Tournament coverage on Twitch and YouTube with AI commentators"
  },
  {
    title: "Rewards System",
    icon: Award,
    description: "Points earned through participation and performance unlock perks"
  }
];

export default function VaultTournament() {
  return (
    <VaultLayout currentSection="tournament">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">RETENTION ENGINE</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-tournament-title">
            <Trophy className="w-8 h-8 text-cyan-400" />
            Live Tournaments
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-tournament-description">
            Gamified engagement drives retention. Real-time leaderboards, 3-tier divisions, and a comprehensive rewards system keep players coming back.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            Division Structure
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            {divisions.map((division, i) => {
              const styles = getDivisionStyles(division.color);
              return (
                <motion.div
                  key={division.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className={`${styles.bg} border ${styles.border} rounded-xl p-5`}
                  data-testid={`division-${division.name.toLowerCase()}`}
                >
                  <div className={`${styles.title} font-display font-bold text-xl mb-2`}>
                    {division.name}
                  </div>
                  <p className="text-white/60 text-sm mb-4">{division.description}</p>
                  <ul className="space-y-2">
                    {division.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-white/70">
                        <div className={`w-1.5 h-1.5 rounded-full ${styles.dot}`} />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-white font-medium mb-4">Tournament Features</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {features.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-5"
                  data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-purple-400" />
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
          transition={{ delay: 1 }}
          className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-6"
          data-testid="card-expansion"
        >
          <h3 className="text-purple-400 font-medium mb-2">Expansion Potential</h3>
          <p className="text-white/80">
            Currently US equities market. The tournament system is replicable to Crypto, FX, and other asset classes with minimal modification. Multi-language support enables global market expansion.
          </p>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
