import { useEffect, useRef, useState, ReactNode } from 'react';
import { ScrollytellingProvider, useScrollytelling } from '@/context/ScrollytellingContext';
import { AudioControls } from '@/components/AudioControls';
import { IndustrySelector } from '@/components/IndustrySelector';
import { StepOverlay } from '@/components/StepOverlay';
import { ConnectorPath } from '@/components/ConnectorPath';
import { SimpleNode } from '@/components/SimpleNode';
import { SourceCluster } from '@/components/SourceCluster';
import { AIEngine } from '@/components/AIEngine';
import { FilmStrip } from '@/components/FilmStrip';
import { ViralClips } from '@/components/ViralClips';
import { PlatformCluster } from '@/components/PlatformCluster';
import { AutoEngagement } from '@/components/AutoEngagement';
import { GlobalAudience } from '@/components/GlobalAudience';
import { Dashboard } from '@/components/Dashboard';
import { TournamentJoin } from '@/components/TournamentJoin';
import {
  HeroStadium,
  ComplianceGate,
  PodcastStudio,
  IdentityCard,
  VerificationGate,
  OneClickOnboard,
  LeagueLadder,
  RewardsLoop,
  ROIPillars,
  TermsLock,
  AccessGate
} from '@/components/illustrations';
import { DailyOperationsVisual, ContentFactoryVisual } from '@/components/vault-visuals';
import { JourneyData, JourneySection } from '@/content/journeys/types';
import { Lock, Unlock, CheckCircle, Repeat, Users, Trophy, Zap, Target, Megaphone, Crown, Sparkles, TrendingUp, Layers, Radio, Gift, Shield, Star, Award, Map, Clock, DollarSign, Video, FileText, LayoutGrid, ChevronLeft, Share2, Globe, Coins, ShoppingBag, Code, PlayCircle, Package, HelpCircle, Home } from 'lucide-react';
import { Link } from 'wouter';

type VaultSection = 'home' | 'journey' | 'operations' | 'content' | 'social' | 'conversion' | 'tournament' | 'rewards' | 'identity' | 'economics' | 'tech' | 'activation' | 'features' | 'components' | 'faq' | 'ecosystem' | 'community' | 'terms';

const VAULT_NAV_ITEMS = [
  { id: 'home' as VaultSection, label: 'Vault Home', icon: Home, route: '/vault' },
  { id: 'journey' as VaultSection, label: 'The Journey', icon: Map, route: '/vault/journey' },
  { id: 'operations' as VaultSection, label: 'Daily Operations', icon: Clock, route: '/vault/operations' },
  { id: 'content' as VaultSection, label: 'Content Factory', icon: Video, route: '/vault/content' },
  { id: 'social' as VaultSection, label: 'Social Engine', icon: Share2, route: '/vault/social' },
  { id: 'conversion' as VaultSection, label: 'Website Conversion', icon: Globe, route: '/vault/conversion' },
  { id: 'tournament' as VaultSection, label: 'Live Tournaments', icon: Trophy, route: '/vault/tournament' },
  { id: 'rewards' as VaultSection, label: 'Rewards & Growth', icon: Coins, route: '/vault/rewards' },
  { id: 'identity' as VaultSection, label: 'Identity & Merch', icon: ShoppingBag, route: '/vault/identity' },
  { id: 'economics' as VaultSection, label: 'Economics', icon: DollarSign, route: '/vault/economics' },
  { id: 'tech' as VaultSection, label: 'Tech Architecture', icon: Code, route: '/vault/tech' },
  { id: 'activation' as VaultSection, label: 'Activation Plan', icon: PlayCircle, route: '/vault/activation' },
  { id: 'features' as VaultSection, label: 'Feature Library', icon: Layers, route: '/vault/features' },
  { id: 'components' as VaultSection, label: 'Component Library', icon: Package, route: '/vault/components' },
  { id: 'faq' as VaultSection, label: 'FAQ', icon: HelpCircle, route: '/vault/faq' }
];

const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
  source: SourceCluster,
  ai: AIEngine,
  film: FilmStrip,
  viral: ViralClips,
  platform: PlatformCluster,
  engagement: AutoEngagement,
  global: GlobalAudience,
  dashboard: Dashboard,
  join: TournamentJoin,
  heroStadium: HeroStadium,
  complianceGate: ComplianceGate,
  podcastStudio: PodcastStudio,
  identityCard: IdentityCard,
  verificationGate: VerificationGate,
  oneClickOnboard: OneClickOnboard,
  leagueLadder: LeagueLadder,
  rewardsLoop: RewardsLoop,
  roiPillars: ROIPillars,
  termsLock: TermsLock,
  accessGate: AccessGate,
  dailyOperations: DailyOperationsVisual,
  contentFactory: ContentFactoryVisual,
};

const ICON_MAP: Record<string, { icon: React.ComponentType<any>; color: string }> = {
  locked: { icon: Lock, color: 'text-red-400' },
  unlocked: { icon: Unlock, color: 'text-green-400' },
  verified: { icon: CheckCircle, color: 'text-cyan-400' },
  users: { icon: Users, color: 'text-blue-400' },
  trophy: { icon: Trophy, color: 'text-yellow-400' },
  zap: { icon: Zap, color: 'text-orange-400' },
  target: { icon: Target, color: 'text-red-400' },
  megaphone: { icon: Megaphone, color: 'text-purple-400' },
  crown: { icon: Crown, color: 'text-yellow-500' },
  sparkles: { icon: Sparkles, color: 'text-pink-400' },
  trending: { icon: TrendingUp, color: 'text-green-400' },
  layers: { icon: Layers, color: 'text-indigo-400' },
  radio: { icon: Radio, color: 'text-cyan-400' },
  gift: { icon: Gift, color: 'text-pink-400' },
  shield: { icon: Shield, color: 'text-green-400' },
  star: { icon: Star, color: 'text-yellow-400' },
  award: { icon: Award, color: 'text-amber-400' },
  default: { icon: Repeat, color: 'text-white/60' },
};

interface PageContentProps {
  journey: JourneyData;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription?: string;
  vaultMode?: VaultSection;
  visualRegistry?: Record<string, React.ComponentType<any>>;
}

function VaultSidebar({ currentSection }: { currentSection: VaultSection }) {
  return (
    <aside className="hidden lg:block fixed left-0 top-16 w-56 h-[calc(100vh-4rem)] bg-black/80 backdrop-blur-sm border-r border-white/10 py-6 px-3 overflow-y-auto z-30">
      <div className="flex items-center gap-2 px-3 mb-6">
        <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
          <Lock className="w-3 h-3 text-cyan-400" />
        </div>
        <span className="text-white font-display text-sm font-semibold">Partner Vault</span>
      </div>

      <nav className="space-y-1">
        {VAULT_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = currentSection === item.id;

          return (
            <Link key={item.id} href={item.route}>
              <div
                className={`flex items-center gap-2.5 px-3 py-2 rounded-lg transition-all cursor-pointer ${isActive
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                  }`}
                data-testid={`nav-vault-${item.id}`}
              >
                <Icon className="w-4 h-4 flex-shrink-0" />
                <span className="text-xs">{item.label}</span>
              </div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 pt-4 border-t border-white/10">
        <Link href="/">
          <div className="flex items-center gap-2 px-3 py-2 text-white/40 hover:text-white text-xs cursor-pointer transition-colors" data-testid="link-back-landing">
            <ChevronLeft className="w-3 h-3" />
            Back to Landing
          </div>
        </Link>
      </div>
    </aside>
  );
}

function PageContent({ journey, heroTitle, heroSubtitle, heroDescription, vaultMode, visualRegistry }: PageContentProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastSectionRef = useRef<number>(-1);
  const { goToSection } = useScrollytelling();

  useEffect(() => {
    const handleScroll = () => {
      if (containerRef.current) {
        const scrollTop = window.scrollY;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = Math.max(0, Math.min(1, scrollTop / scrollHeight));
        setScrollProgress(progress);

        const sectionEls = document.querySelectorAll('[data-section-id]');
        const viewportCenter = window.innerHeight / 2;

        let closestIndex = -1;
        let closestDistance = Infinity;

        sectionEls.forEach((el, index) => {
          const rect = el.getBoundingClientRect();
          const sectionCenter = rect.top + rect.height / 2;
          const distance = Math.abs(sectionCenter - viewportCenter);

          if (distance < closestDistance && distance < rect.height) {
            closestDistance = distance;
            closestIndex = index;
          }
        });

        if (closestIndex !== -1 && closestIndex !== lastSectionRef.current) {
          lastSectionRef.current = closestIndex;
          goToSection(closestIndex);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [goToSection]);

  const sections = journey?.sections || [];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden font-body selection:bg-cyan-500/30">
      {vaultMode && <VaultSidebar currentSection={vaultMode} />}

      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="w-full h-full opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="fixed top-20 right-4 z-40 flex items-center gap-4">
        <IndustrySelector />
        <AudioControls />
      </div>

      <div ref={containerRef} className={`relative z-10 pt-16 ${vaultMode ? 'lg:ml-56' : ''}`}>
        <div className={`fixed ${vaultMode ? 'lg:left-[calc(50%+7rem)]' : 'left-1/2'} top-0 bottom-0 w-px bg-white/5 pointer-events-none hidden md:block`} />

        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-32">
          <div className="text-center mb-32 space-y-6 pt-20">
            <h1 className="text-4xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tight">
              {heroTitle}
              <span className="block text-xl md:text-2xl font-mono font-normal text-cyan-400 mt-4 tracking-widest uppercase">
                {heroSubtitle}
              </span>
            </h1>
            {heroDescription && (
              <p className="text-white/40 max-w-lg mx-auto">
                {heroDescription}
              </p>
            )}
          </div>

          {sections.map((section, index) => {
            const Component = (visualRegistry && visualRegistry[section.componentId]) || COMPONENT_REGISTRY[section.componentId];
            const isLast = index === sections.length - 1;
            const startProgress = index / sections.length;
            const endProgress = (index + 1) / sections.length;

            if (!Component) {
              const iconConfig = ICON_MAP[section.componentId] || ICON_MAP.default;
              const IconComponent = iconConfig.icon;

              return (
                <div key={section.id} className="relative" data-section-id={section.id}>
                  <div id={`chapter-${index + 1}`}>
                    <SimpleNode
                      scrollProgress={scrollProgress}
                      chapterProgress={startProgress}
                      title={section.title}
                      subtitle={section.shortSubtitle}
                      icon={IconComponent}
                      color={iconConfig.color}
                    />
                  </div>

                  {!isLast && (
                    <div className="h-32 md:h-64 relative">
                      <ConnectorPath
                        scrollProgress={scrollProgress}
                        startProgress={startProgress}
                        endProgress={endProgress}
                      />
                    </div>
                  )}
                </div>
              );
            }

            return (
              <div key={section.id} className="relative" data-section-id={section.id}>
                <div id={`chapter-${index + 1}`}>
                  <Component
                    scrollProgress={scrollProgress}
                    chapterProgress={startProgress}
                  />
                </div>

                {!isLast && (
                  <div className="h-32 md:h-64 relative">
                    <ConnectorPath
                      scrollProgress={scrollProgress}
                      startProgress={startProgress}
                      endProgress={endProgress}
                    />
                  </div>
                )}
              </div>
            );
          })}

          <div className="h-64 text-center text-white/20 text-sm flex items-end justify-center pb-8">
            Human-in-the-loop review required for all automated content publishing.
          </div>
        </div>
      </div>

      <StepOverlay />
    </div>
  );
}

interface ScrollytellingPageProps {
  journey: JourneyData;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription?: string;
  vaultMode?: VaultSection;
  visualRegistry?: Record<string, React.ComponentType<any>>;
}

export function ScrollytellingPage({ journey, heroTitle, heroSubtitle, heroDescription, vaultMode, visualRegistry }: ScrollytellingPageProps) {
  return (
    <ScrollytellingProvider journey={journey}>
      <PageContent
        journey={journey}
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
        heroDescription={heroDescription}
        vaultMode={vaultMode}
        visualRegistry={visualRegistry}
      />
    </ScrollytellingProvider>
  );
}
