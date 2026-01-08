import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface VaultContentPageProps {
  title: string;
  description: string;
  icon: LucideIcon;
  outcomes: string[];
}

export function VaultContentPage({ title, description, icon: Icon, outcomes }: VaultContentPageProps) {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Header */}
          <div className="flex items-start gap-6 mb-12">
            <div className="w-20 h-20 bg-cyan-500/10 border border-cyan-500/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Icon size={36} className="text-cyan-400" strokeWidth={1.5} />
            </div>
            <div>
              <h1 className="text-white mb-3">{title}</h1>
              <p className="text-white/60 text-lg">{description}</p>
            </div>
          </div>

          {/* Outcomes */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
            <h3 className="text-white mb-6">Key Outcomes</h3>
            
            <div className="space-y-4">
              {outcomes.map((outcome, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <div className="w-6 h-6 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                  </div>
                  <p className="text-white/80">{outcome}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Placeholder for detailed content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="mt-8 bg-white/5 border border-white/10 rounded-2xl p-12 backdrop-blur-sm text-center"
          >
            <div className="text-white/40 text-sm">
              Detailed content, diagrams, and metrics would appear here
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
