import { motion } from "framer-motion";
import { Video, Search, Cpu, Scissors, Type, Grid3X3, CheckCircle2, Eye } from "lucide-react";
import VaultLayout from "./VaultLayout";

const pipelineStages = [
  {
    id: 1,
    title: "Signal Scraping",
    icon: Search,
    description: "Monitor active trading conversations across X, Reddit, Discord, and other platforms",
    output: "Topics, tickers, catalysts, sentiment"
  },
  {
    id: 2,
    title: "AI Commentary",
    icon: Cpu,
    description: "Generate show scripts with AI commentators as persistent influencer brands",
    output: "Full episode scripts, segment beats"
  },
  {
    id: 3,
    title: "Full Episode Assembly",
    icon: Video,
    description: "Automated video production with virtual commentators and graphics",
    output: "30-60 min daily shows"
  },
  {
    id: 4,
    title: "Highlight Detection",
    icon: Eye,
    description: "AI identifies key moments, dramatic plays, and shareable segments",
    output: "Timestamp markers, clip boundaries"
  },
  {
    id: 5,
    title: "Clip Extraction",
    icon: Scissors,
    description: "Generate platform-optimized shorts from highlights",
    output: "15-60 second clips per platform"
  },
  {
    id: 6,
    title: "Caption Generation",
    icon: Type,
    description: "Create captions, hooks, and hashtags optimized per platform",
    output: "Platform-specific copy"
  },
  {
    id: 7,
    title: "Thumbnail Creation",
    icon: Grid3X3,
    description: "Generate attention-grabbing thumbnails with text overlays",
    output: "Multiple thumbnail variants"
  },
  {
    id: 8,
    title: "Quality Check",
    icon: CheckCircle2,
    description: "Human-in-the-loop review before publishing",
    output: "Approved content queue"
  }
];

export default function VaultContent() {
  return (
    <VaultLayout currentSection="content">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">DISTRIBUTION</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-content-title">
            <Video className="w-8 h-8 text-cyan-400" />
            Content Factory
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-content-description">
            Market day broadcasts → clip factory → automated publishing. Zero-staff production at scale with AI-powered pipeline.
          </p>
        </motion.div>

        <div className="space-y-4">
          {pipelineStages.map((stage, i) => {
            const Icon = stage.icon;
            return (
              <motion.div
                key={stage.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 rounded-xl p-5 hover:border-cyan-500/30 transition-colors"
                data-testid={`pipeline-stage-${stage.id}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-cyan-400 font-mono text-sm">Stage {stage.id}</span>
                      <h3 className="text-white font-medium">{stage.title}</h3>
                    </div>
                    <p className="text-white/60 text-sm mb-2">{stage.description}</p>
                    <div className="inline-flex items-center px-2 py-1 bg-white/5 rounded text-xs text-white/50">
                      Output: {stage.output}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="grid md:grid-cols-3 gap-4"
        >
          <div className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-5 text-center" data-testid="stat-clips">
            <div className="text-purple-400 text-3xl font-display font-bold mb-1">50+</div>
            <div className="text-white/60 text-sm">Clips per market day</div>
          </div>
          <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-5 text-center" data-testid="stat-platforms">
            <div className="text-cyan-400 text-3xl font-display font-bold mb-1">10+</div>
            <div className="text-white/60 text-sm">Platforms served</div>
          </div>
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-5 text-center" data-testid="stat-staff">
            <div className="text-emerald-400 text-3xl font-display font-bold mb-1">0</div>
            <div className="text-white/60 text-sm">Production staff required</div>
          </div>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
