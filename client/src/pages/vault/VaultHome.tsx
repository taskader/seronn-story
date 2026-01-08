import { motion } from "framer-motion";
import { Unlock, ChevronRight, Map, DollarSign, Trophy, Zap, Video, Users, FileText, Clock } from "lucide-react";
import { Link } from "wouter";
import VaultLayout from "./VaultLayout";

const guidedPath = [
  {
    id: "ecosystem",
    route: "/vault/ecosystem",
    title: "The Ecosystem",
    step: 1,
    icon: Map,
    outcome: "15 stages from signal scraping to viral loop",
    preview: "Content discovery → AI processing → Multi-platform distribution"
  },
  {
    id: "operations",
    route: "/vault/operations",
    title: "Daily Operations",
    step: 2,
    icon: Clock,
    outcome: "Market-day runbook & automation levels",
    preview: "Pre-market → Live hours → Post-market → Overnight operations"
  },
  {
    id: "economics",
    route: "/vault/economics",
    title: "Economics",
    step: 3,
    icon: DollarSign,
    outcome: "Total operations efficiency analysis",
    preview: "Complete cost transparency, employee offset, infinite scaling"
  },
  {
    id: "content",
    route: "/vault/content",
    title: "Content Factory",
    step: 4,
    icon: Video,
    outcome: "Zero-staff production at scale",
    preview: "Automated scraping → AI episodes → Viral clips"
  },
  {
    id: "social",
    route: "/vault/social",
    title: "Distribution Engine",
    step: 5,
    icon: Zap,
    outcome: "10+ platforms, auto-posted during market hours",
    preview: "YouTube, TikTok, Instagram, X, Facebook, Reddit, Discord, Twitch, Bluesky"
  },
  {
    id: "tournament",
    route: "/vault/tournament",
    title: "Live Tournaments",
    step: 6,
    icon: Trophy,
    outcome: "Gamified engagement drives retention",
    preview: "Real-time leaderboards, 3-tier divisions, rewards system"
  },
  {
    id: "community",
    route: "/vault/community",
    title: "Community Engine",
    step: 7,
    icon: Users,
    outcome: "Users become advocates through viral loops",
    preview: "Spirit animals, player cards, badges, referral rewards"
  },
  {
    id: "terms",
    route: "/vault/deal-terms",
    title: "Deal Terms",
    step: 8,
    icon: FileText,
    outcome: "Partnership structure and commercial model",
    preview: "Mobilization → Monthly ops → Performance → Buyout option"
  }
];

const quickStats = [
  { id: "offset", label: "Employee Offset", value: "6+ FTE", desc: "Roles automated" },
  { id: "platforms", label: "Social Platforms", value: "10+", desc: "Distribution channels" },
  { id: "divisions", label: "Divisions", value: "3", desc: "League tiers" },
  { id: "buyout", label: "Buyout Option", value: "3-4x", desc: "TTM valuation" }
];

export default function VaultHome() {
  return (
    <VaultLayout currentSection="home">
      <div className="space-y-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6" data-testid="badge-vault-unlocked">
            <Unlock size={14} />
            <span>VAULT UNLOCKED</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4" data-testid="text-dashboard-title">
            Executive Dashboard
          </h1>
          <p className="text-white/60 text-lg max-w-2xl" data-testid="text-dashboard-description">
            Follow the recommended path to understand the complete Dayrade ecosystem and partnership opportunity.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {quickStats.map((stat, i) => (
            <motion.div
              key={stat.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
              data-testid={`stat-${stat.id}`}
            >
              <div className="text-white/50 text-xs mb-2">{stat.label}</div>
              <div className="text-white text-3xl font-display font-bold mb-1" data-testid={`text-stat-value-${stat.id}`}>{stat.value}</div>
              <div className="text-cyan-400 text-sm">{stat.desc}</div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <div className="text-cyan-400 text-xs tracking-wider mb-2">RECOMMENDED PATH</div>
              <h2 className="text-2xl font-display font-semibold text-white">Guided Story Journey</h2>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
              <span className="text-white/60 text-sm">Sections:</span>
              <span className="text-cyan-400 font-mono" data-testid="text-section-count">{guidedPath.length}</span>
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-4 md:p-6 overflow-x-auto">
            <div className="flex items-center gap-2 min-w-max">
              {guidedPath.map((item, index) => (
                <div key={item.id} className="flex items-center">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 text-sm mb-2">
                      {item.step}
                    </div>
                    <div className="text-white/60 text-xs text-center whitespace-nowrap">{item.title}</div>
                  </div>
                  {index < guidedPath.length - 1 && (
                    <div className="h-px w-6 md:w-10 bg-white/10 mb-8" />
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {guidedPath.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.1 }}
                >
                  <Link href={item.route}>
                    <div
                      className="group w-full bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all cursor-pointer"
                      data-testid={`link-vault-${item.id}`}
                    >
                      <div className="flex items-start gap-4 md:gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                            <span className="text-cyan-400 text-lg">{item.step}</span>
                          </div>
                        </div>

                        <div className="hidden md:block flex-shrink-0 w-40 h-24 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-white/10 rounded-lg overflow-hidden relative">
                          <div
                            className="absolute inset-0 opacity-20"
                            style={{
                              backgroundImage:
                                "linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)",
                              backgroundSize: "12px 12px"
                            }}
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Icon size={28} className="text-cyan-400/40" strokeWidth={1.5} />
                          </div>
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-3 mb-2">
                            <Icon size={20} className="text-cyan-400 flex-shrink-0" strokeWidth={1.5} />
                            <h3 className="text-white text-lg md:text-xl font-display group-hover:text-cyan-400 transition-colors truncate">
                              {item.title}
                            </h3>
                          </div>
                          <p className="text-cyan-400 mb-2 text-sm md:text-base">{item.outcome}</p>
                          <p className="text-white/60 text-sm">{item.preview}</p>
                        </div>

                        <div className="flex-shrink-0 self-center">
                          <ChevronRight
                            size={24}
                            className="text-white/40 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all"
                            strokeWidth={1.5}
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
