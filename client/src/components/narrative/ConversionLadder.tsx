import { motion } from 'framer-motion';
import { Eye, Lock, Mail, CheckCircle2, Zap } from 'lucide-react';

interface ConversionLadderProps {
  theme?: 'cyan' | 'purple' | 'green' | 'amber';
}

export function ConversionLadder({ theme = 'cyan' }: ConversionLadderProps) {
  const states = [
    {
      id: 'browse',
      label: 'Browse locked',
      icon: Eye,
      state: 'locked',
      ui: (
        <div className="bg-black/40 border border-white/10 rounded-lg p-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-16 h-10 bg-gradient-to-br from-purple-900/30 to-blue-900/30 rounded border border-white/10" />
            <div className="space-y-1">
              <div className="w-20 h-2 bg-white/10 rounded" />
              <div className="w-16 h-2 bg-white/5 rounded" />
            </div>
          </div>
          <Lock size={16} className="text-white/30" />
        </div>
      )
    },
    {
      id: 'signup',
      label: 'Signup unlocks',
      icon: Mail,
      state: 'input',
      ui: (
        <div className="bg-black/40 border border-cyan-500/30 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <Mail size={12} className="text-cyan-400" />
            <div className="flex-1 h-7 bg-white/5 border border-white/10 rounded px-2 flex items-center">
              <span className="text-white/40 text-xs">your@email.com</span>
            </div>
          </div>
          <div className={`h-7 bg-gradient-to-r from-${theme}-500 to-${theme}-600 rounded text-white text-xs flex items-center justify-center`}>
            Sign Up
          </div>
        </div>
      )
    },
    {
      id: 'verified',
      label: 'Verified unlocks',
      icon: CheckCircle2,
      state: 'success',
      ui: (
        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 border border-green-500/30 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle2 size={14} className="text-green-400" />
            <span className="text-white/80 text-xs">Email verified</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: '100%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gradient-to-r from-green-500 to-green-400"
              />
            </div>
            <span className="text-green-400 text-xs">100%</span>
          </div>
        </div>
      )
    },
    {
      id: 'join',
      label: 'One click join',
      icon: Zap,
      state: 'active',
      ui: (
        <div className={`bg-gradient-to-br from-${theme}-500/20 to-${theme}-600/20 border border-${theme}-500/40 rounded-lg p-3`}>
          <motion.div
            whileHover={{ scale: 1.02 }}
            className={`bg-gradient-to-r from-${theme}-500 to-${theme}-600 rounded-lg py-2 flex items-center justify-center gap-2 shadow-lg shadow-${theme}-500/30 cursor-pointer`}
          >
            <Zap size={14} className="text-white" fill="white" />
            <span className="text-white text-xs">Join Tournament</span>
          </motion.div>
          <div className="mt-2 text-center text-[10px] text-white/40">
            No download required
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="max-w-[420px] mx-auto py-6">
      <div className="relative">
        {/* Vertical connector line */}
        <div className="absolute left-8 top-12 bottom-12 w-px bg-gradient-to-b from-white/20 via-cyan-500/40 to-cyan-500/60" />

        {/* States */}
        <div className="relative space-y-4">
          {states.map((state, index) => {
            const Icon = state.icon;
            
            return (
              <motion.div
                key={state.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                className="relative"
              >
                {/* Step number and icon */}
                <div className="flex items-start gap-4 mb-2">
                  {/* Icon circle */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.15 + 0.1, type: 'spring' }}
                    className={`relative z-10 flex-shrink-0 w-16 h-16 rounded-xl bg-gradient-to-br ${
                      index === 3
                        ? `from-${theme}-500/20 to-${theme}-600/20 border-2 border-${theme}-500/40`
                        : 'from-black/60 to-black/40 border border-white/20'
                    } flex flex-col items-center justify-center`}
                  >
                    <Icon
                      size={18}
                      className={index === 3 ? `text-${theme}-400` : 'text-white/60'}
                      strokeWidth={1.5}
                    />
                    <span className={`text-[10px] mt-1 ${
                      index === 3 ? `text-${theme}-400` : 'text-white/40'
                    }`}>
                      {index + 1}
                    </span>
                  </motion.div>

                  {/* Content */}
                  <div className="flex-1 pt-1">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: index * 0.15 + 0.2 }}
                      className="mb-2"
                    >
                      <div className={`text-sm ${
                        index === 3 ? `text-${theme}-400` : 'text-white/80'
                      }`}>
                        {state.label}
                      </div>
                    </motion.div>

                    {/* Micro UI state */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.15 + 0.3 }}
                    >
                      {state.ui}
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
