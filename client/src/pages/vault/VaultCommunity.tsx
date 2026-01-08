import { motion } from "framer-motion";
import { Users, Award, BadgeCheck, Repeat, Gift, Sparkles } from "lucide-react";
import VaultLayout from "./VaultLayout";

const identityFeatures = [
  {
    title: "Spirit Animal Avatars",
    icon: Sparkles,
    description: "Each user receives a unique spirit animal that reflects their trading style and personality. Avatars can be upgraded with points."
  },
  {
    title: "Player Cards",
    icon: BadgeCheck,
    description: "Personal dayra.de profile pages that display badges, stats, and achievements. Shareable across social platforms."
  },
  {
    title: "Badge System",
    icon: Award,
    description: "Verified, Player of the Day, Best Post, Funniest Comment, Best Risk Management, Biggest Comeback, Most Helpful"
  },
  {
    title: "Viral Sharing",
    icon: Repeat,
    description: "Users share achievements organically, driving new viewers into the funnel"
  }
];

const redemptionOptions = [
  "Free or discounted tournament entry",
  "Avatar generation, upgrades, and variants",
  "Profile cosmetics and limited badges",
  "Merch design unlocks (user pays materials, printing, shipping)",
  "Highlight boosts and featured placement perks"
];

export default function VaultCommunity() {
  return (
    <VaultLayout currentSection="community">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">COMMUNITY OPS</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-community-title">
            <Users className="w-8 h-8 text-cyan-400" />
            Community Engine
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-community-description">
            Users become advocates through identity systems, rewards, and viral loops. Self-sustaining community growth without traditional community management overhead.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-white font-medium mb-4">Identity & Rewards System</h3>
          <div className="grid md:grid-cols-2 gap-4">
            {identityFeatures.map((feature, i) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-5"
                  data-testid={`feature-${feature.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-orange-400" />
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
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <Gift className="w-5 h-5 text-emerald-400" />
            Points Redemption Options
          </h3>
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6" data-testid="card-redemption">
            <ul className="space-y-3">
              {redemptionOptions.map((option, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + i * 0.1 }}
                  className="flex items-center gap-3 text-white/80"
                  data-testid={`redemption-option-${i}`}
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                  {option}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-6"
          data-testid="card-viral-growth"
        >
          <h3 className="text-cyan-400 font-medium mb-2">Viral Growth Loop</h3>
          <p className="text-white/80">
            The identity system creates emotional connection to the platform. When users earn badges or achievements, they naturally share them on social media—driving new viewers into the funnel without paid acquisition costs.
          </p>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
