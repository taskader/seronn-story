import { motion } from 'motion/react';
import { Lock, ArrowRight } from 'lucide-react';
import { vaultPages } from './VaultNavigation';

interface VaultLockedViewProps {
  onNavigate: (page: string) => void;
}

export function VaultLockedView({ onNavigate }: VaultLockedViewProps) {
  return (
    <div className="min-h-screen pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-xs tracking-wider mb-6">
            <Lock size={14} />
            <span>VAULT LOCKED</span>
          </div>
          <h1 className="text-white mb-4">The Vault is currently locked</h1>
          <p className="text-white/60 text-lg mb-2">
            Enter the password or request access to view the complete Dayrade V2 pitch deck
          </p>
          <p className="text-white/40 text-sm">
            Demo password: "dayrade" or "vault"
          </p>
        </motion.div>

        {/* Locked Preview Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid md:grid-cols-3 gap-6 mb-16"
        >
          {vaultPages.map((page, index) => {
            const Icon = page.icon;
            
            return (
              <motion.div
                key={page.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.05 }}
                className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-cyan-500/20 transition-colors"
              >
                {/* Blurred thumbnail placeholder */}
                <div className="relative h-48 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 backdrop-blur-2xl">
                  {/* Grid pattern overlay */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
                    backgroundSize: '20px 20px'
                  }} />
                  
                  {/* Icon in center */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-black/60 backdrop-blur-sm border border-white/20 rounded-full p-4">
                      <Icon size={32} className="text-cyan-400/60" strokeWidth={1.5} />
                    </div>
                  </div>

                  {/* Blur effect */}
                  <div className="absolute inset-0 backdrop-blur-xl bg-black/20" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-white mb-2 text-lg">{page.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">
                    {page.outcome}
                  </p>
                </div>

                {/* Locked badge */}
                <div className="absolute top-4 right-4">
                  <div className="px-3 py-1 bg-black/60 backdrop-blur-sm border border-red-500/30 rounded-full text-red-400 text-xs flex items-center gap-1.5">
                    <Lock size={12} />
                    <span>Locked</span>
                  </div>
                </div>

                {/* Hover glow */}
                <div className="absolute inset-0 bg-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl p-8">
            <h2 className="text-white mb-4">Ready to unlock the Vault?</h2>
            <p className="text-white/60 mb-6">
              Book a meeting or request access to view the complete pitch deck, economics, and partnership terms.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => onNavigate('request-access')}
                className="px-8 py-4 bg-white text-black rounded-lg hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
              >
                <span>Request Access</span>
                <ArrowRight size={18} />
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-lg hover:bg-white/10 transition-colors"
              >
                Back to Home
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
