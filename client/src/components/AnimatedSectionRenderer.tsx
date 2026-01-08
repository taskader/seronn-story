import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { SourceCluster } from './SourceCluster';
import { AIEngine } from './AIEngine';
import { FilmStrip } from './FilmStrip';
import { ViralClips } from './ViralClips';
import { PlatformCluster } from './PlatformCluster';
import { AutoEngagement } from './AutoEngagement';
import { GlobalAudience } from './GlobalAudience';
import { Dashboard } from './Dashboard';
import { TournamentJoin } from './TournamentJoin';
import { SimpleNode } from './SimpleNode';
import { ConnectorPath } from './ConnectorPath';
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
} from './illustrations';
import { JourneySection } from '@/content/journeys/types';
import { Lock, Unlock, CheckCircle, Repeat, Users, Trophy, Zap, Target, Megaphone, Crown, Sparkles, TrendingUp, Layers, Radio, Gift, Shield, Star, Award } from 'lucide-react';

export const COMPONENT_REGISTRY: Record<string, React.ComponentType<any>> = {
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

interface AnimatedSectionRendererProps {
  sections: JourneySection[];
  scrollProgress: number;
  onSectionChange?: (index: number) => void;
}

export function AnimatedSectionRenderer({ 
  sections, 
  scrollProgress,
  onSectionChange 
}: AnimatedSectionRendererProps) {
  const lastSectionRef = useRef<number>(-1);

  useEffect(() => {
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
      onSectionChange?.(closestIndex);
    }
  }, [scrollProgress, onSectionChange]);

  return (
    <div className="space-y-0">
      {sections.map((section, index) => {
        const Component = COMPONENT_REGISTRY[section.componentId];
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
    </div>
  );
}

interface ScrollytellingPageLayoutProps {
  title: string;
  subtitle: string;
  description?: string;
  journey: { sections: JourneySection[] };
  showControls?: boolean;
  children?: React.ReactNode;
}

export function ScrollytellingPageLayout({
  title,
  subtitle,
  description,
  journey,
  showControls = true,
  children
}: ScrollytellingPageLayoutProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = Math.max(0, Math.min(1, scrollTop / scrollHeight));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden font-body selection:bg-cyan-500/30">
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

      <div className="fixed left-1/2 top-0 bottom-0 w-px bg-white/5 pointer-events-none hidden md:block z-0" />

      <div ref={containerRef} className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-32">
          <motion.div 
            className="text-center mb-32 space-y-6 pt-20"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-7xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tight">
              {title}
              <span className="block text-xl md:text-2xl font-mono font-normal text-cyan-400 mt-4 tracking-widest uppercase">
                {subtitle}
              </span>
            </h1>
            {description && (
              <p className="text-white/40 max-w-lg mx-auto">
                {description}
              </p>
            )}
          </motion.div>

          <AnimatedSectionRenderer 
            sections={journey.sections}
            scrollProgress={scrollProgress}
          />
          
          {children}

          <div className="h-64 text-center text-white/20 text-sm flex items-end justify-center pb-8">
            Human-in-the-loop review required for all automated content publishing.
          </div>
        </div>
      </div>
    </div>
  );
}
