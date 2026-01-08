import { motion } from "framer-motion";
import { Clock, TrendingUp, Zap, CheckCircle, AlertCircle, Timer, Radio, BarChart3, Users } from "lucide-react";

interface StatCardProps {
  value: string;
  label: string;
  sublabel?: string;
  color?: string;
  delay?: number;
}

function StatCard({ value, label, sublabel, color = "cyan", delay = 0 }: StatCardProps) {
  const colorClasses = {
    cyan: "text-cyan-400 border-cyan-500/20",
    green: "text-green-400 border-green-500/20",
    yellow: "text-yellow-400 border-yellow-500/20",
    purple: "text-purple-400 border-purple-500/20"
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      className={`bg-white/5 border ${colorClasses[color as keyof typeof colorClasses] || colorClasses.cyan} rounded-xl p-4 text-center`}
    >
      <div className={`text-3xl md:text-4xl font-display font-bold ${colorClasses[color as keyof typeof colorClasses]?.split(' ')[0] || 'text-cyan-400'}`}>
        {value}
      </div>
      <div className="text-white/60 text-sm mt-1">{label}</div>
      {sublabel && <div className="text-white/40 text-xs mt-0.5">{sublabel}</div>}
    </motion.div>
  );
}

interface TimeSlotProps {
  time: string;
  title: string;
  status: "completed" | "active" | "upcoming";
  items: string[];
  delay?: number;
}

function TimeSlot({ time, title, status, items, delay = 0 }: TimeSlotProps) {
  const statusColors = {
    completed: "border-green-500/30 bg-green-500/5",
    active: "border-cyan-500/30 bg-cyan-500/10",
    upcoming: "border-white/10 bg-white/5"
  };
  
  const statusIcons = {
    completed: <CheckCircle className="w-4 h-4 text-green-400" />,
    active: <Radio className="w-4 h-4 text-cyan-400 animate-pulse" />,
    upcoming: <Timer className="w-4 h-4 text-white/40" />
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`border ${statusColors[status]} rounded-lg p-3`}
    >
      <div className="flex items-center gap-2 mb-2">
        {statusIcons[status]}
        <span className="text-white/80 text-sm font-medium">{time}</span>
        <span className="text-white/40 text-xs">-</span>
        <span className="text-white text-sm">{title}</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((item, i) => (
          <span
            key={i}
            className="px-2 py-0.5 bg-white/10 rounded text-xs text-white/70"
          >
            {item}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

interface TaskItemProps {
  title: string;
  priority: "high" | "medium" | "low";
  category: string;
  delay?: number;
}

function TaskItem({ title, priority, category, delay = 0 }: TaskItemProps) {
  const priorityColors = {
    high: "bg-red-500/20 text-red-400 border-red-500/30",
    medium: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    low: "bg-green-500/20 text-green-400 border-green-500/30"
  };
  
  const priorityLabels = {
    high: "HIGH PRIORITY",
    medium: "MEDIUM",
    low: "LOW"
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay }}
      className="flex items-center justify-between gap-3 py-2 border-b border-white/5 last:border-0"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className={`px-2 py-0.5 rounded text-xs font-medium border ${priorityColors[priority]}`}>
          {priorityLabels[priority]}
        </div>
        <span className="text-white/80 text-sm truncate">{title}</span>
      </div>
      <span className="text-white/40 text-xs flex-shrink-0">{category}</span>
    </motion.div>
  );
}

export function DailyOperationsVisual({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="space-y-6"
      >
        <div className="grid grid-cols-3 gap-4">
          <StatCard value="85%" label="Task Completion" sublabel="Daily average" color="green" delay={0.1} />
          <StatCard value="26" label="Daily Actions" sublabel="Automated tasks" color="cyan" delay={0.2} />
          <StatCard value="4" label="Human Reviews" sublabel="Per market day" color="yellow" delay={0.3} />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="bg-white/5 border border-white/10 rounded-xl p-4"
        >
          <div className="flex items-center gap-2 mb-4">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span className="text-white font-medium text-sm">Market Day Schedule</span>
          </div>
          <div className="space-y-3">
            <TimeSlot 
              time="4:00 AM" 
              title="Pre-Market Prep" 
              status="completed"
              items={["Signal scraping", "Script generation", "Content queue"]}
              delay={0.5}
            />
            <TimeSlot 
              time="9:30 AM" 
              title="Market Open Coverage" 
              status="active"
              items={["Live updates", "Social posting", "Engagement"]}
              delay={0.6}
            />
            <TimeSlot 
              time="4:00 PM" 
              title="Post-Market Wrap" 
              status="upcoming"
              items={["Episode production", "Highlights", "Distribution"]}
              delay={0.7}
            />
            <TimeSlot 
              time="8:00 PM" 
              title="Overnight Operations" 
              status="upcoming"
              items={["Analytics", "Next day prep", "Content scheduling"]}
              delay={0.8}
            />
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="bg-white/5 border border-white/10 rounded-xl p-4"
        >
          <div className="flex items-center gap-2 mb-3">
            <BarChart3 className="w-4 h-4 text-cyan-400" />
            <span className="text-white font-medium text-sm">Active Tasks</span>
          </div>
          <div>
            <TaskItem title="Morning signal analysis" priority="high" category="Content" delay={1.0} />
            <TaskItem title="Social platform monitoring" priority="medium" category="Engagement" delay={1.1} />
            <TaskItem title="Community moderation queue" priority="medium" category="Community" delay={1.2} />
            <TaskItem title="Partner content review" priority="low" category="Compliance" delay={1.3} />
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
