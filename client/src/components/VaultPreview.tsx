import { motion } from 'motion/react';
import { Lock } from 'lucide-react';
import { LucideIcon } from 'lucide-react';

interface VaultPreviewProps {
  title: string;
  description: string;
  icon: LucideIcon;
  onClick: () => void;
}

export function VaultPreview({ title, description, icon: Icon, onClick }: VaultPreviewProps) {
  return (
    <motion.button
      onClick={onClick}
      className="relative group w-full"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      {/* Blurred background content */}
      <div className="absolute inset-0 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-sm overflow-hidden">
        <div className="absolute inset-0 backdrop-blur-xl bg-black/40" />
        <div className="relative p-6 blur-sm">
          <Icon size={24} className="text-white/40 mb-3" />
          <div className="h-4 w-3/4 bg-white/20 rounded mb-2" />
          <div className="h-3 w-1/2 bg-white/10 rounded" />
        </div>
      </div>

      {/* Lock overlay */}
      <div className="relative flex flex-col items-center justify-center h-full min-h-[180px] gap-3">
        <div className="w-12 h-12 bg-white/10 border border-white/20 rounded-xl flex items-center justify-center group-hover:border-cyan-500/30 transition-colors">
          <Lock size={20} className="text-white/60 group-hover:text-cyan-400 transition-colors" strokeWidth={1.5} />
        </div>
        <div className="text-center">
          <div className="text-white/90 text-sm mb-1">{title}</div>
          <div className="text-white/50 text-xs">{description}</div>
        </div>
      </div>

      {/* Hover glow */}
      <div className="absolute inset-0 rounded-2xl bg-cyan-500/0 group-hover:bg-cyan-500/5 transition-colors pointer-events-none" />
    </motion.button>
  );
}
