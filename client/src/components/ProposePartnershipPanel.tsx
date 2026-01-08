import { motion } from 'motion/react';
import { Handshake, ChevronRight, Calendar } from 'lucide-react';

export function ProposePartnershipPanel() {
  const handlePropose = () => {
    window.open('https://cal.com/dayrade', '_blank');
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="sticky top-32 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl p-6 backdrop-blur-sm"
    >
      <div className="flex items-center gap-2 mb-4">
        <Handshake size={20} className="text-cyan-400" strokeWidth={1.5} />
        <div className="text-cyan-400 text-xs tracking-wider">PARTNERSHIP TERMS</div>
      </div>

      <h3 className="text-white mb-4">Propose Partnership</h3>

      {/* Deal Summary */}
      <div className="space-y-3 mb-6">
        <div className="flex justify-between items-start pb-3 border-b border-white/10">
          <span className="text-white/60 text-sm">Enterprise License</span>
          <span className="text-white text-sm">$1.65M</span>
        </div>
        <div className="pb-3 border-b border-white/10">
          <div className="text-white/60 text-sm mb-1">Phase 1</div>
          <div className="text-white text-xs">Clean room build (4 months)</div>
        </div>
        <div className="pb-3 border-b border-white/10">
          <div className="text-white/60 text-sm mb-1">Phase 2</div>
          <div className="text-white text-xs">Launch & scale (ongoing)</div>
        </div>
        <div className="flex justify-between items-start">
          <span className="text-white/60 text-sm">Royalty</span>
          <span className="text-cyan-400 text-sm">5% of revenue</span>
        </div>
      </div>

      {/* CTA */}
      <button
        onClick={handlePropose}
        className="w-full px-6 py-3 bg-white text-black rounded-lg hover:bg-white/90 transition-colors flex items-center justify-center gap-2"
      >
        <Calendar size={16} />
        <span>Book Meeting</span>
        <ChevronRight size={16} />
      </button>

      {/* Footer note */}
      <p className="text-white/40 text-xs mt-4 text-center">
        Single partner, exclusive territory
      </p>
    </motion.div>
  );
}