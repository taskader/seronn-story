import { motion } from "framer-motion";
import { Clock, Sun, Radio, Moon, Zap } from "lucide-react";
import VaultLayout from "./VaultLayout";

type PhaseColor = "yellow" | "cyan" | "purple" | "emerald";

interface SchedulePhase {
  phase: string;
  time: string;
  icon: typeof Sun;
  color: PhaseColor;
  items: { task: string; automation: string }[];
}

const schedule: SchedulePhase[] = [
  {
    phase: "Pre-Market",
    time: "6:00 AM - 9:30 AM",
    icon: Sun,
    color: "yellow",
    items: [
      { task: "Signal scraping from overnight activity", automation: "100%" },
      { task: "Script generation for market day", automation: "100%" },
      { task: "Thumbnail and title generation", automation: "100%" },
      { task: "Social queue preparation", automation: "100%" }
    ]
  },
  {
    phase: "Live Market Hours",
    time: "9:30 AM - 4:00 PM",
    icon: Radio,
    color: "cyan",
    items: [
      { task: "Live broadcast production", automation: "95%" },
      { task: "Real-time clip extraction", automation: "100%" },
      { task: "Social posting during market hours", automation: "100%" },
      { task: "Tournament leaderboard updates", automation: "100%" },
      { task: "Human-in-the-loop content review", automation: "Manual" }
    ]
  },
  {
    phase: "Post-Market",
    time: "4:00 PM - 8:00 PM",
    icon: Moon,
    color: "purple",
    items: [
      { task: "Highlight reel generation", automation: "100%" },
      { task: "Post-match analysis show", automation: "95%" },
      { task: "Daily recap distribution", automation: "100%" },
      { task: "Engagement response generation", automation: "90%" },
      { task: "Human approval of responses", automation: "Manual" }
    ]
  },
  {
    phase: "Overnight",
    time: "8:00 PM - 6:00 AM",
    icon: Zap,
    color: "emerald",
    items: [
      { task: "Scheduled social posts", automation: "100%" },
      { task: "Comment monitoring and flagging", automation: "100%" },
      { task: "Next-day prep and asset generation", automation: "100%" },
      { task: "Analytics and reporting", automation: "100%" }
    ]
  }
];

function getColorStyles(color: PhaseColor) {
  switch (color) {
    case "yellow":
      return {
        headerBg: "bg-yellow-500/10",
        headerBorder: "border-yellow-500/20",
        iconBg: "bg-yellow-500/20",
        iconText: "text-yellow-400"
      };
    case "cyan":
      return {
        headerBg: "bg-cyan-500/10",
        headerBorder: "border-cyan-500/20",
        iconBg: "bg-cyan-500/20",
        iconText: "text-cyan-400"
      };
    case "purple":
      return {
        headerBg: "bg-purple-500/10",
        headerBorder: "border-purple-500/20",
        iconBg: "bg-purple-500/20",
        iconText: "text-purple-400"
      };
    case "emerald":
      return {
        headerBg: "bg-emerald-500/10",
        headerBorder: "border-emerald-500/20",
        iconBg: "bg-emerald-500/20",
        iconText: "text-emerald-400"
      };
  }
}

export default function VaultOperations() {
  return (
    <VaultLayout currentSection="operations">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">DAILY RUNBOOK</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-operations-title">
            <Clock className="w-8 h-8 text-cyan-400" />
            Daily Operations
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-operations-description">
            Market-day runbook with 90%+ automation. Human-in-the-loop approval gates for outbound content ensure brand safety while maintaining scale.
          </p>
        </motion.div>

        <div className="grid gap-6">
          {schedule.map((phase, i) => {
            const Icon = phase.icon;
            const styles = getColorStyles(phase.color);
            const phaseId = phase.phase.toLowerCase().replace(/\s+/g, "-");
            return (
              <motion.div
                key={phase.phase}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
                data-testid={`phase-${phaseId}`}
              >
                <div className={`${styles.headerBg} border-b ${styles.headerBorder} p-4 flex items-center gap-4`}>
                  <div className={`w-10 h-10 rounded-lg ${styles.iconBg} flex items-center justify-center`}>
                    <Icon className={`w-5 h-5 ${styles.iconText}`} />
                  </div>
                  <div>
                    <h3 className="text-white font-medium">{phase.phase}</h3>
                    <p className="text-white/40 text-sm font-mono">{phase.time}</p>
                  </div>
                </div>
                
                <div className="p-4 space-y-3">
                  {phase.items.map((item, j) => (
                    <div key={j} className="flex items-center justify-between gap-4 flex-wrap">
                      <span className="text-white/70 text-sm">{item.task}</span>
                      <span className={`text-xs font-mono px-2 py-1 rounded ${
                        item.automation === "Manual" 
                          ? "bg-orange-500/20 text-orange-400" 
                          : "bg-emerald-500/20 text-emerald-400"
                      }`} data-testid={`automation-${phaseId}-${j}`}>
                        {item.automation}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-cyan-500/5 border border-cyan-500/20 rounded-xl p-6"
          data-testid="card-human-in-loop"
        >
          <h3 className="text-cyan-400 font-medium mb-2">Human-in-the-Loop</h3>
          <p className="text-white/80">
            All outbound social engagement and responses are generated by AI but require human approval before posting. This ensures brand safety while maintaining the speed and consistency of automation.
          </p>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
