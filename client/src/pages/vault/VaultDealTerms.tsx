import { motion } from "framer-motion";
import { FileText, DollarSign, Calendar, TrendingUp, Building2, Handshake } from "lucide-react";
import VaultLayout from "./VaultLayout";

const paymentStructure = [
  {
    title: "Mobilization Fee",
    description: "One-time implementation and setup cost",
    timing: "Due at contract signing",
    icon: Building2
  },
  {
    title: "Monthly Operations",
    description: "Platform licensing and operational costs",
    timing: "Billed monthly in advance",
    icon: Calendar
  },
  {
    title: "Performance Component",
    description: "Qualified Acquisition Event (QAE) fees",
    timing: "Billed monthly in arrears",
    icon: TrendingUp
  }
];

const sponsorshipModel = [
  { label: "Partner Share", value: "70%", description: "Of third-party sponsor revenue" },
  { label: "Seronn Share", value: "30%", description: "Platform operations overhead" }
];

const buyoutTerms = [
  "Option to acquire full platform ownership",
  "Valuation: 3-4x trailing twelve months (TTM) revenue",
  "Transition support and training included",
  "Full IP transfer and licensing rights"
];

export default function VaultDealTerms() {
  return (
    <VaultLayout currentSection="terms">
      <div className="space-y-12">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="text-cyan-400 text-xs tracking-wider mb-2" data-testid="text-section-label">COMMERCIAL TERMS</div>
          <h1 className="text-3xl md:text-4xl font-display font-bold text-white mb-4 flex items-center gap-3" data-testid="text-terms-title">
            <FileText className="w-8 h-8 text-cyan-400" />
            Deal Terms
          </h1>
          <p className="text-white/60 max-w-2xl" data-testid="text-terms-description">
            Partnership structure with mobilization fee, monthly operations, performance component, and buyout option. Designed for long-term alignment.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-cyan-400" />
            Payment Structure
          </h3>
          <div className="space-y-4">
            {paymentStructure.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                  className="bg-white/5 border border-white/10 rounded-xl p-5"
                  data-testid={`payment-${item.title.toLowerCase().replace(/\s+/g, "-")}`}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-cyan-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium mb-1">{item.title}</h4>
                      <p className="text-white/60 text-sm mb-2">{item.description}</p>
                      <span className="text-cyan-400 text-xs font-mono">{item.timing}</span>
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
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <Handshake className="w-5 h-5 text-purple-400" />
            Sponsorship Revenue Share
          </h3>
          <div className="bg-purple-500/5 border border-purple-500/20 rounded-xl p-6" data-testid="card-sponsorship">
            <p className="text-white/70 text-sm mb-4">
              Co-sponsor model allows partners to monetize inventory. Partner approval required for all co-sponsors. Exclusive/ad-free package available with price uplift.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {sponsorshipModel.map((item, i) => (
                <div key={i} className="text-center" data-testid={`sponsorship-${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  <div className="text-purple-400 text-3xl font-display font-bold mb-1">{item.value}</div>
                  <div className="text-white font-medium text-sm">{item.label}</div>
                  <div className="text-white/50 text-xs">{item.description}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h3 className="text-white font-medium mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-400" />
            Buyout Option
          </h3>
          <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-xl p-6" data-testid="card-buyout">
            <ul className="space-y-3">
              {buyoutTerms.map((term, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="flex items-center gap-3 text-white/80"
                  data-testid={`buyout-term-${i}`}
                >
                  <div className="w-2 h-2 rounded-full bg-emerald-400 flex-shrink-0" />
                  {term}
                </motion.li>
              ))}
            </ul>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="bg-white/5 border border-white/10 rounded-xl p-6 text-center"
          data-testid="card-disclaimer"
        >
          <p className="text-white/50 text-sm">
            These are summary terms. Full commercial documentation available upon request. Final terms subject to negotiation and mutual agreement.
          </p>
        </motion.div>
      </div>
    </VaultLayout>
  );
}
