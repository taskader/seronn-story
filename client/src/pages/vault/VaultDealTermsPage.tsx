import React from 'react';
import { FileText, DollarSign, UserCheck, Repeat, AlertCircle } from 'lucide-react';

/**
 * VaultDealTermsPage - Commercial terms with legal-safe phrasing
 * Clean sectioned cards with formulas in mono font
 */
export function VaultDealTermsPage() {
  return (
    <div className="space-y-12 py-8">
      {/* Header */}
      <div>
        <h1 className="text-white text-4xl mb-3">Deal Terms</h1>
        <p className="text-white/60 text-lg">
          Partnership structure, revenue sharing, and buyout provisions.
        </p>
      </div>

      {/* Partnership Summary */}
      <div className="bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-emerald-500/5 border border-cyan-400/30 rounded-2xl p-8">
        <div className="flex items-start gap-4 mb-6">
          <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-400 rounded-xl flex items-center justify-center flex-shrink-0">
            <FileText size={24} className="text-cyan-400" />
          </div>
          <div>
            <div className="text-cyan-400 text-sm uppercase tracking-wider mb-2">Partnership Model</div>
            <h2 className="text-white text-2xl mb-2">Build. Operate. Transfer.</h2>
            <p className="text-white/60">
              A strategic partnership structured in three phases, with ongoing revenue share during operation
              and a client-controlled buyout option in Years 3-5.
            </p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Revenue Share</div>
            <div className="text-cyan-400 text-2xl font-mono">5%</div>
            <div className="text-white/60 text-xs mt-1">Of Net Revenue</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Attribution</div>
            <div className="text-purple-400 text-2xl font-mono">Lifetime</div>
            <div className="text-white/60 text-xs mt-1">Per Attributed User</div>
          </div>
          <div className="bg-white/5 border border-white/10 rounded-lg p-4">
            <div className="text-white/40 text-xs uppercase tracking-wider mb-1">Buyout Floor</div>
            <div className="text-emerald-400 text-2xl font-mono">$6M</div>
            <div className="text-white/60 text-xs mt-1">Minimum Valuation</div>
          </div>
        </div>
      </div>

      {/* Term Cards Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Share */}
        <TermCard
          icon={DollarSign}
          iconColor="cyan"
          title="Revenue Share"
          term="5% of Net Revenue"
          definition="Net Revenue definition is vertical-specific (e.g., Casino NGR or Broker Net Trading Fees), documented in Schedule A."
          notes={[
            'Calculated monthly on accrual basis',
            'Payment due within 30 days of month-end',
            'Subject to audit rights per commercial agreement'
          ]}
        />

        {/* Attribution */}
        <TermCard
          icon={UserCheck}
          iconColor="purple"
          title="Attribution"
          term="Lifetime Revenue Share on Attributed Users"
          definition="Subject to standard anti-fraud rules, attribution logic (last-touch), and clawback terms defined in the commercial schedule."
          notes={[
            'Last-touch attribution within 30-day window',
            'Anti-fraud monitoring with 90-day clawback',
            'Attribution tracking via partner-controlled pixels'
          ]}
        />

        {/* Buyout Option - Full Width */}
        <TermCard
          icon={FileText}
          iconColor="emerald"
          title="Buyout Option"
          term="Client Buyout Option (Years 3-5)"
          formula="Buyout Price = 3x Trailing Twelve Months (TTM) of Total Invoiced Revenue (Retainer + Royalties), subject to a $6M Floor."
          definition="Client may exercise buyout option during the window of Year 3 to Year 5, calculated based on TTM revenue at time of exercise. Full IP, codebase, and operational documentation transfers to client upon payment."
          notes={[
            ' 90-day written notice required',
            'Payment due within 30 days of valuation',
            'Includes full knowledge transfer and 60-day transition support'
          ]}
          className="lg:col-span-2"
        />

        {/* Distribution */}
        <TermCard
          icon={Repeat}
          iconColor="cyan"
          title="Distribution"
          term="Always-On Distribution"
          definition="Automated clipping and distribution always-on (event-driven), with live coverage during market hours."
          notes={[
            'Market hours: Mon-Fri, per exchange schedule',
            'Event-driven clipping for off-hours breaking news',
            'Multi-platform distribution (YouTube, TikTok, Instagram, X)'
          ]}
          className="lg:col-span-2"
        />
      </div>

      {/* Legal Disclaimers */}
      <div className="bg-white/5 border border-white/10 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertCircle size={20} className="text-white/40 flex-shrink-0 mt-0.5" />
          <div className="space-y-3 text-white/40 text-sm leading-relaxed">
            <p>
              <strong className="text-white/60">Legal Notice:</strong> This document provides a summary of commercial terms for discussion purposes only.
              All terms are subject to execution of a definitive commercial agreement, including Schedule A (Vertical-Specific Definitions)
              and Schedule B (Technical Specifications). This summary does not constitute a binding offer or agreement.
            </p>
            <p>
              <strong className="text-white/60">Definitions:</strong> "Net Revenue" varies by vertical and is defined in Schedule A.
              "Attributed Users" means users acquired through partner-distributed content, tracked via agreed attribution logic.
              "TTM Revenue" means trailing twelve months of total invoiced amounts (retainer fees plus revenue share payments).
            </p>
            <p>
              <strong className="text-white/60">Audit Rights:</strong> Client retains standard audit rights with 30-day notice.
              Partner retains reciprocal audit rights for attribution validation. All disputes subject to arbitration per commercial agreement.
            </p>
          </div>
        </div>
      </div>

      {/* Contact Footer */}
      <div className="text-center pt-8 border-t border-white/10">
        <p className="text-white/60 text-sm">
          Questions about terms?{' '}
          <button className="text-cyan-400 hover:text-cyan-300 transition-colors">
            Schedule a discussion with the Architect →
          </button>
        </p>
      </div>
    </div>
  );
}

/**
 * TermCard - Individual term with definition and notes
 */
interface TermCardProps {
  icon: any;
  iconColor: 'cyan' | 'purple' | 'emerald';
  title: string;
  term: string;
  definition: string;
  formula?: string;
  notes?: string[];
  className?: string;
}

function TermCard({ icon: Icon, iconColor, title, term, definition, formula, notes, className = '' }: TermCardProps) {
  const colorClasses = {
    cyan: {
      icon: 'bg-cyan-500/20 border-cyan-400/50 text-cyan-400',
      term: 'text-cyan-400',
      border: 'border-cyan-400/20'
    },
    purple: {
      icon: 'bg-purple-500/20 border-purple-400/50 text-purple-400',
      term: 'text-purple-400',
      border: 'border-purple-400/20'
    },
    emerald: {
      icon: 'bg-emerald-500/20 border-emerald-400/50 text-emerald-400',
      term: 'text-emerald-400',
      border: 'border-emerald-400/20'
    }
  };

  const colors = colorClasses[iconColor];

  return (
    <div className={`bg-white/5 border border-white/10 rounded-xl p-6 space-y-4 ${className}`}>
      {/* Header */}
      <div className="flex items-start gap-4">
        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center flex-shrink-0 ${colors.icon}`}>
          <Icon size={24} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-white text-xl mb-1">{title}</h3>
          <div className={`text-sm uppercase tracking-wider ${colors.term}`}>
            {term}
          </div>
        </div>
      </div>

      {/* Formula (if provided) */}
      {formula && (
        <div className={`bg-black/40 border ${colors.border} rounded-lg p-4`}>
          <div className="text-white/40 text-xs uppercase tracking-wider mb-2">Formula</div>
          <div className="text-white font-mono text-sm leading-relaxed break-words">
            {formula}
          </div>
        </div>
      )}

      {/* Definition */}
      <div>
        <div className="text-white/40 text-xs uppercase tracking-wider mb-2">Definition</div>
        <p className="text-white/60 text-sm leading-relaxed">
          {definition}
        </p>
      </div>

      {/* Notes */}
      {notes && notes.length > 0 && (
        <div>
          <div className="text-white/40 text-xs uppercase tracking-wider mb-2">Key Terms</div>
          <ul className="space-y-2">
            {notes.map((note, i) => (
              <li key={i} className="flex items-start gap-2 text-white/60 text-sm">
                <div className="w-1 h-1 rounded-full bg-white/40 flex-shrink-0 mt-2" />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
