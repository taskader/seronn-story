import { useRef, useEffect, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { motion } from 'framer-motion';
import { 
  ChevronLeft, 
  Map, 
  Clock, 
  DollarSign, 
  Video, 
  Zap, 
  Trophy, 
  Users, 
  FileText,
  LayoutGrid,
  Lock,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ScrollytellingProvider, useScrollytelling } from '@/context/ScrollytellingContext';
import { JourneyData } from '@/content/journeys/types';
import { SourceCluster } from './SourceCluster';
import { AIEngine } from './AIEngine';
import { FilmStrip } from './FilmStrip';
import { ViralClips } from './ViralClips';
import { PlatformCluster } from './PlatformCluster';
import { AutoEngagement } from './AutoEngagement';
import { GlobalAudience } from './GlobalAudience';
import { Dashboard } from './Dashboard';
import { TournamentJoin } from './TournamentJoin';
import { ConnectorPath } from './ConnectorPath';
import { SimpleNode } from './SimpleNode';
import { 
  Lock as LockIcon, 
  Unlock, 
  CheckCircle, 
  Trophy as TrophyIcon, 
  Zap as ZapIcon, 
  Target, 
  Megaphone, 
  Crown, 
  Sparkles, 
  TrendingUp, 
  Layers, 
  Radio, 
  Gift, 
  Shield, 
  Star, 
  Award, 
  Repeat,
  Users as UsersIcon
} from 'lucide-react';

type VaultSection = 
  | "home"
  | "ecosystem"
  | "operations"
  | "economics"
  | "content"
  | "social"
  | "tournament"
  | "community"
  | "terms";

const sections = [
  { id: "home", label: "Dashboard", icon: LayoutGrid, route: "/vault" },
  { id: "ecosystem", label: "Ecosystem", icon: Map, route: "/vault/ecosystem" },
  { id: "operations", label: "Operations", icon: Clock, route: "/vault/operations" },
  { id: "economics", label: "Economics", icon: DollarSign, route: "/vault/economics" },
  { id: "content", label: "Content Factory", icon: Video, route: "/vault/content" },
  { id: "social", label: "Distribution", icon: Zap, route: "/vault/social" },
  { id: "tournament", label: "Tournaments", icon: Trophy, route: "/vault/tournament" },
  { id: "community", label: "Community", icon: Users, route: "/vault/community" },
  { id: "terms", label: "Deal Terms", icon: FileText, route: "/vault/deal-terms" }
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
};

const ICON_MAP: Record<string, { icon: React.ComponentType<any>; color: string }> = {
  locked: { icon: LockIcon, color: 'text-red-400' },
  unlocked: { icon: Unlock, color: 'text-green-400' },
  verified: { icon: CheckCircle, color: 'text-cyan-400' },
  users: { icon: UsersIcon, color: 'text-blue-400' },
  trophy: { icon: TrophyIcon, color: 'text-yellow-400' },
  zap: { icon: ZapIcon, color: 'text-orange-400' },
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

interface VaultScrollytellingPageProps {
  journey: JourneyData;
  currentSection: VaultSection;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription?: string;
}

function AudioToggle() {
  const { audioEnabled, toggleAudio } = useScrollytelling();
  
  return (
    <Button
      size="icon"
      variant="ghost"
      onClick={toggleAudio}
      className="text-white/60 hover:text-white"
      data-testid="button-audio-toggle"
    >
      {audioEnabled ? (
        <Volume2 className="w-4 h-4" />
      ) : (
        <VolumeX className="w-4 h-4" />
      )}
    </Button>
  );
}

function VaultNav({ currentSection }: { currentSection: VaultSection }) {
  const [location] = useLocation();
  
  return (
    <>
      <aside className="hidden lg:block fixed left-0 top-0 w-64 h-screen bg-black/50 backdrop-blur-sm border-r border-white/10 pt-20 pb-6 px-4 overflow-y-auto z-40">
        <div className="flex items-center gap-2 px-3 mb-6">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center">
            <Lock className="w-4 h-4 text-cyan-400" />
          </div>
          <span className="text-white font-display font-semibold">Partner Vault</span>
        </div>
        
        <nav className="space-y-1">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = currentSection === section.id || 
              (section.id === "home" && location === "/vault");
            
            return (
              <Link key={section.id} href={section.route}>
                <div
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all cursor-pointer ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                  data-testid={`nav-vault-${section.id}`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="text-sm">{section.label}</span>
                </div>
              </Link>
            );
          })}
        </nav>
        
        <div className="mt-8 pt-6 border-t border-white/10">
          <Link href="/">
            <Button variant="ghost" size="sm" className="w-full justify-start text-white/40 hover:text-white" data-testid="link-back-landing">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Landing
            </Button>
          </Link>
        </div>
      </aside>

      <div className="lg:hidden fixed top-16 left-0 right-0 z-30 bg-black/90 backdrop-blur-sm border-b border-white/10 overflow-x-auto">
        <div className="flex gap-1 p-2 min-w-max">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = currentSection === section.id ||
              (section.id === "home" && location === "/vault");
            
            return (
              <Link key={section.id} href={section.route}>
                <div
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-cyan-500/10 text-cyan-400"
                      : "text-white/60"
                  }`}
                  data-testid={`nav-mobile-vault-${section.id}`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-xs">{section.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}

function PageContent({ 
  journey, 
  currentSection,
  heroTitle, 
  heroSubtitle, 
  heroDescription 
}: VaultScrollytellingPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const lastSectionRef = useRef<number>(-1);
  const { goToSection, currentSection: activeSection } = useScrollytelling();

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

  const journeySections = journey.sections;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black">
      <VaultNav currentSection={currentSection} />
      
      <div className="lg:ml-64">
        <div ref={containerRef} className="pt-32 lg:pt-20 pb-20">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="min-h-[60vh] flex flex-col items-center justify-center px-4 md:px-8"
          >
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center max-w-4xl mx-auto"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
                <Lock className="w-3 h-3" />
                <span>PARTNER VAULT</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-display font-bold text-white mb-4" data-testid="text-hero-title">
                {heroTitle}
              </h1>
              
              <p className="text-xl md:text-2xl text-cyan-400 mb-4" data-testid="text-hero-subtitle">
                {heroSubtitle}
              </p>
              
              {heroDescription && (
                <p className="text-white/60 text-lg max-w-2xl mx-auto" data-testid="text-hero-description">
                  {heroDescription}
                </p>
              )}
              
              <div className="flex items-center justify-center gap-4 mt-8">
                <AudioToggle />
                <span className="text-white/40 text-sm">
                  {journeySections.length} sections
                </span>
              </div>
            </motion.div>
          </motion.div>

          <div className="px-4 md:px-8 max-w-4xl mx-auto">
            {journeySections.map((section, index) => {
              const Component = COMPONENT_REGISTRY[section.componentId];
              const isLast = index === journeySections.length - 1;
              const startProgress = index / journeySections.length;
              const endProgress = (index + 1) / journeySections.length;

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

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="px-4 md:px-8 max-w-4xl mx-auto mt-20"
          >
            <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-2xl p-8 text-center">
              <h3 className="text-2xl font-display font-bold text-white mb-4">
                Continue Your Journey
              </h3>
              <p className="text-white/60 mb-6">
                Explore the next section or return to the dashboard to see the full picture.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Link href="/vault">
                  <Button variant="outline" className="border-white/20 text-white hover:bg-white/10">
                    Back to Dashboard
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export function VaultScrollytellingPage(props: VaultScrollytellingPageProps) {
  return (
    <ScrollytellingProvider journey={props.journey}>
      <PageContent {...props} />
    </ScrollytellingProvider>
  );
}
