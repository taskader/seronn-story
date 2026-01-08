import React from 'react';
import { Network, Trophy, Video, Megaphone, DollarSign, FileText, ArrowRight, Zap } from 'lucide-react';
import { VaultSection } from '@/components/vault/VaultLayout';

interface VaultOverviewPageProps {
  onNavigate: (section: VaultSection) => void;
}

/**
 * VaultOverviewPage - Executive dashboard with section previews
 * Bento grid + flow diagram showing system connections
 */
export function VaultOverviewPage({ onNavigate }: VaultOverviewPageProps) {
  return (
    <div className="space-y-12 py-8">
      {/* Header */}
      <div>
        <h1 className="text-white text-4xl mb-3">Vault Overview</h1>
        <p className="text-white/60 text-lg">
          Complete system architecture and partnership details.
        </p>
      </div>

      {/* How It All Connects - Flow Diagram */}
      <div className="bg-gradient-to-br from-cyan-500/5 via-purple-500/5 to-emerald-500/5 border border-white/10 rounded-2xl p-8">
        <div className="text-white/60 text-sm uppercase tracking-wider mb-6 text-center">
          How It All Connects
        </div>

        {/* Flow Diagram */}
        <div className="flex flex-wrap items-center justify-center gap-3">
          {/* Content Factory */}
          <FlowNode icon={Video} label="Content" color="cyan" />
          <FlowArrow />

          {/* Social Engine */}
          <FlowNode icon={Megaphone} label="Distribution" color="purple" />
          <FlowArrow />

          {/* Ecosystem */}
          <FlowNode icon={Network} label="Traffic" color="emerald" />
          <FlowArrow />

          {/* Economics */}
          <FlowNode icon={DollarSign} label="Identity" color="cyan" />
          <FlowArrow />

          {/* Tournament */}
          <FlowNode icon={Trophy} label="Tournament" color="purple" />
          <FlowArrow />

          {/* Deal Terms */}
          <FlowNode icon={Zap} label="Advocacy" color="emerald" />
        </div>
      </div>

      {/* Bento Grid - 6 Section Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Card 1: Ecosystem - Large */}
        <SectionCard
          title="Ecosystem"
          description="15-node autonomous journey from signal scraping to user advocacy."
          icon={Network}
          color="cyan"
          visual={<EcosystemVisual />}
          onClick={() => onNavigate('ecosystem')}
          className="md:col-span-2"
        />

        {/* Card 2: Tournament */}
        <SectionCard
          title="Tournament"
          description="Career mode progression with rank-based rewards and viral loops."
          icon={Trophy}
          color="purple"
          visual={<TournamentVisual />}
          onClick={() => onNavigate('tournament')}
        />

        {/* Card 3: Content Factory */}
        <SectionCard
          title="Content Factory"
          description="AI-powered pipeline that converts market signals into viral content."
          icon={Video}
          color="emerald"
          visual={<ContentFactoryVisual />}
          onClick={() => onNavigate('content-factory')}
        />

        {/* Card 4: Social Engine - Large */}
        <SectionCard
          title="Social Engine"
          description="Multi-platform distribution with autonomous engagement loops."
          icon={Megaphone}
          color="cyan"
          visual={<SocialEngineVisual />}
          onClick={() => onNavigate('social-engine')}
          className="md:col-span-2"
        />

        {/* Card 5: Economics */}
        <SectionCard
          title="Economics"
          description="Complete TCO breakdown: $2.16M Year 1 vs $6.5M traditional."
          icon={DollarSign}
          color="purple"
          visual={<EconomicsVisual />}
          onClick={() => onNavigate('economics')}
          className="md:col-span-1"
        />

        {/* Card 6: Deal Terms */}
        <SectionCard
          title="Deal Terms"
          description="Build-Operate-Transfer partnership with buyout in Years 3-5."
          icon={FileText}
          color="emerald"
          visual={<DealTermsVisual />}
          onClick={() => onNavigate('deal-terms')}
          className="md:col-span-2 lg:col-span-1"
        />
      </div>
    </div>
  );
}

/**
 * Flow Node - Individual step in the flow diagram
 */
function FlowNode({ icon: Icon, label, color }: { icon: any; label: string; color: 'cyan' | 'purple' | 'emerald' }) {
  const colorClasses = {
    cyan: 'bg-cyan-500/10 border-cyan-400/50 text-cyan-400',
    purple: 'bg-purple-500/10 border-purple-400/50 text-purple-400',
    emerald: 'bg-emerald-500/10 border-emerald-400/50 text-emerald-400'
  };

  return (
    <div className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${colorClasses[color]}`}>
      <Icon size={16} />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

/**
 * Flow Arrow - Connector between nodes
 */
function FlowArrow() {
  return (
    <div className="text-white/30">
      <ArrowRight size={20} />
    </div>
  );
}

/**
 * Section Card - Clickable preview card
 */
interface SectionCardProps {
  title: string;
  description: string;
  icon: any;
  color: 'cyan' | 'purple' | 'emerald';
  visual: React.ReactNode;
  onClick: () => void;
  className?: string;
}

function SectionCard({ title, description, icon: Icon, color, visual, onClick, className = '' }: SectionCardProps) {
  const colorClasses = {
    cyan: 'hover:border-cyan-400/50 group-hover:text-cyan-400',
    purple: 'hover:border-purple-400/50 group-hover:text-purple-400',
    emerald: 'hover:border-emerald-400/50 group-hover:text-emerald-400'
  };

  const iconColorClasses = {
    cyan: 'bg-cyan-500/10 border-cyan-400/30 text-cyan-400',
    purple: 'bg-purple-500/10 border-purple-400/30 text-purple-400',
    emerald: 'bg-emerald-500/10 border-emerald-400/30 text-emerald-400'
  };

  return (
    <button
      onClick={onClick}
      className={`group relative bg-white/5 border border-white/10 rounded-2xl p-6 text-left transition-all ${colorClasses[color]} hover:bg-white/10 ${className}`}
    >
      {/* Icon Header */}
      <div className="flex items-start justify-between mb-4">
        <div className={`w-12 h-12 rounded-xl border flex items-center justify-center ${iconColorClasses[color]}`}>
          <Icon size={24} />
        </div>
        <ArrowRight size={20} className="text-white/30 group-hover:text-white/60 group-hover:translate-x-1 transition-all" />
      </div>

      {/* Text */}
      <div className="mb-6">
        <h3 className="text-white text-xl mb-2">{title}</h3>
        <p className="text-white/60 text-sm leading-relaxed">{description}</p>
      </div>

      {/* Visual */}
      <div className="mt-auto">
        {visual}
      </div>
    </button>
  );
}

/**
 * Micro Visuals - Simple, iconic representations
 */

function EcosystemVisual() {
  return (
    <div className="flex items-center justify-center gap-2 py-4">
      {/* 15 nodes represented as connected dots */}
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <React.Fragment key={i}>
            <div className="w-2 h-2 rounded-full bg-cyan-400/60" />
            {i < 4 && <div className="w-3 h-px bg-cyan-400/30" />}
          </React.Fragment>
        ))}
      </div>
      <ArrowRight size={14} className="text-cyan-400/40" />
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <React.Fragment key={i}>
            <div className="w-2 h-2 rounded-full bg-purple-400/60" />
            {i < 4 && <div className="w-3 h-px bg-purple-400/30" />}
          </React.Fragment>
        ))}
      </div>
      <ArrowRight size={14} className="text-purple-400/40" />
      <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, i) => (
          <React.Fragment key={i}>
            <div className="w-2 h-2 rounded-full bg-emerald-400/60" />
            {i < 4 && <div className="w-3 h-px bg-emerald-400/30" />}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function TournamentVisual() {
  return (
    <div className="flex items-center justify-center gap-3 py-4">
      {/* Rank progression */}
      <div className="flex flex-col items-center gap-1">
        <div className="w-8 h-8 rounded-lg bg-purple-500/20 border border-purple-400/40 flex items-center justify-center">
          <span className="text-purple-400 text-xs font-mono">1</span>
        </div>
        <div className="text-white/40 text-xs">Bronze</div>
      </div>
      <ArrowRight size={14} className="text-white/30" />
      <div className="flex flex-col items-center gap-1">
        <div className="w-8 h-8 rounded-lg bg-purple-500/30 border border-purple-400/60 flex items-center justify-center">
          <span className="text-purple-400 text-xs font-mono">5</span>
        </div>
        <div className="text-white/40 text-xs">Silver</div>
      </div>
      <ArrowRight size={14} className="text-white/30" />
      <div className="flex flex-col items-center gap-1">
        <div className="w-8 h-8 rounded-lg bg-purple-500/40 border-2 border-purple-400 flex items-center justify-center">
          <Trophy size={16} className="text-purple-400" />
        </div>
        <div className="text-purple-400 text-xs">Gold</div>
      </div>
    </div>
  );
}

function ContentFactoryVisual() {
  return (
    <div className="py-4">
      {/* Pipeline representation */}
      <div className="flex items-center gap-2">
        <div className="flex-1 bg-emerald-500/10 border border-emerald-400/30 rounded-lg p-2 text-center">
          <div className="text-emerald-400 text-xs font-mono">Signal</div>
        </div>
        <ArrowRight size={14} className="text-emerald-400/40 flex-shrink-0" />
        <div className="flex-1 bg-emerald-500/10 border border-emerald-400/30 rounded-lg p-2 text-center">
          <div className="text-emerald-400 text-xs font-mono">AI Edit</div>
        </div>
        <ArrowRight size={14} className="text-emerald-400/40 flex-shrink-0" />
        <div className="flex-1 bg-emerald-500/10 border border-emerald-400/30 rounded-lg p-2 text-center">
          <div className="text-emerald-400 text-xs font-mono">Viral</div>
        </div>
      </div>
    </div>
  );
}

function SocialEngineVisual() {
  return (
    <div className="flex items-center justify-center gap-4 py-4">
      {/* Multi-platform representation */}
      {['YT', 'TT', 'IG', 'X'].map((platform, i) => (
        <div key={platform} className="relative">
          <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-400/30 flex items-center justify-center">
            <span className="text-cyan-400 text-xs font-mono">{platform}</span>
          </div>
          {/* Radiating lines */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-cyan-400/20 rounded-lg animate-ping" style={{ animationDelay: `${i * 0.2}s` }} />
        </div>
      ))}
    </div>
  );
}

function EconomicsVisual() {
  return (
    <div className="py-4">
      {/* Cost comparison bars */}
      <div className="space-y-3">
        <div className="flex items-center gap-3">
          <div className="text-white/40 text-xs w-16">Trad</div>
          <div className="flex-1 bg-red-500/20 border border-red-400/30 rounded h-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-red-500/40" style={{ width: '100%' }} />
          </div>
          <div className="text-red-400 text-xs font-mono w-16 text-right">$6.5M</div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-white/40 text-xs w-16">Dayrade</div>
          <div className="flex-1 bg-emerald-500/20 border border-emerald-400/30 rounded h-6 relative overflow-hidden">
            <div className="absolute inset-0 bg-emerald-500/40" style={{ width: '33%' }} />
          </div>
          <div className="text-emerald-400 text-xs font-mono w-16 text-right">$2.2M</div>
        </div>
      </div>
    </div>
  );
}

function DealTermsVisual() {
  return (
    <div className="flex items-center justify-center gap-3 py-4">
      {/* 3 phase badges */}
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
          <span className="text-emerald-400 text-sm font-mono">1</span>
        </div>
        <div className="text-white/40 text-xs">Build</div>
      </div>
      <ArrowRight size={14} className="text-white/30" />
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center">
          <span className="text-emerald-400 text-sm font-mono">2</span>
        </div>
        <div className="text-white/40 text-xs">Operate</div>
      </div>
      <ArrowRight size={14} className="text-white/30" />
      <div className="flex flex-col items-center gap-1">
        <div className="w-10 h-10 rounded-lg bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
          <span className="text-emerald-400 text-sm font-mono">3</span>
        </div>
        <div className="text-emerald-400 text-xs">Transfer</div>
      </div>
    </div>
  );
}
