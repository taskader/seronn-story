import { useState, useEffect, useRef, useCallback, ComponentType } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, ExternalLink, Play as PlayIcon, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { dayradePitch, JourneySection, IndustryType } from "@/content/journeys/dayradePitch";
import { HeroStadium, ComplianceGate, PodcastStudio, IdentityCard, VerificationGate, OneClickOnboard, LeagueLadder, TermsLock, AccessGate } from "@/components/illustrations";
import { SourceCluster } from "@/components/SourceCluster";
import { AIEngine } from "@/components/AIEngine";
import { ViralClips } from "@/components/ViralClips";
import { DistributionFanOut } from "@/components/narrative/DistributionFanOut";
import { AutoEngagement } from "@/components/AutoEngagement";
import { GlobalAudience } from "@/components/GlobalAudience";
import { TournamentJoin } from "@/components/TournamentJoin";
import { Dashboard } from "@/components/Dashboard";
import { FilmStrip } from "@/components/narrative/FilmStrip";
import { RoiLanes } from "@/components/RoiLanes";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Link } from "wouter";
import { ScrollytellingProvider, useScrollytelling } from "@/context/ScrollytellingContext";
import { AudioControls } from "@/components/AudioControls";

// Clips for Distribution Visual
const SAMPLE_CLIPS = [
  { id: 'c1', label: 'Top Step Qualifier', thumbnailGradient: 'bg-gradient-to-br from-blue-500 to-cyan-500', platforms: ['x', 'yt'] },
  { id: 'c2', label: 'Risk Mgmt Fail', thumbnailGradient: 'bg-gradient-to-br from-red-500 to-orange-500', platforms: ['tiktok', 'insta'] },
  { id: 'c3', label: 'Market Open React', thumbnailGradient: 'bg-gradient-to-br from-purple-500 to-pink-500', platforms: ['yt', 'discord'] },
];

type VisualComponentProps = { scrollProgress: number; chapterProgress: number };

const VISUAL_REGISTRY: Record<string, ComponentType<VisualComponentProps> | ComponentType<any>> = {
  heroStadium: HeroStadium,
  source: SourceCluster,
  complianceGate: ComplianceGate,
  ai: AIEngine,
  podcastStudio: FilmStrip,
  viral: ViralClips,
  platform: (props: any) => <DistributionFanOut clips={SAMPLE_CLIPS} theme="cyan" showPulses={true} />,
  engagement: AutoEngagement,
  global: GlobalAudience,
  dashboard: Dashboard,
  join: TournamentJoin,
  identityCard: IdentityCard,
  verificationGate: VerificationGate,
  oneClickOnboard: OneClickOnboard,
  leagueLadder: LeagueLadder,
  roiPillars: RoiLanes,
  accessGate: AccessGate,
};

function getSectionContent(section: JourneySection, industry: IndustryType): JourneySection {
  // Deep copy to avoid mutating original
  const textSteps = section.steps.map(step => {
    if (!step.industryCopy || !step.industryCopy[industry]) return step;
    return {
      ...step,
      headline: step.industryCopy[industry]?.headline || step.headline,
      body: step.industryCopy[industry]?.body || step.body,
    };
  });

  return {
    ...section,
    steps: textSteps
  };
}

function KeyboardArrows({ isHovered }: { isHovered: boolean }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${isHovered ? 'border-white/30 bg-white/5' : 'border-transparent'
          }`}
      >
        {isHovered && (
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 2L10 8H2L6 2Z" fill="currentColor" className="text-white/30" />
          </svg>
        )}
      </div>

      <div className="flex gap-1">
        <div
          className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${isHovered ? 'border-white/30 bg-white/5' : 'border-transparent'
            }`}
        >
          {isHovered && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M2 6L8 2V10L2 6Z" fill="currentColor" className="text-white/30" />
            </svg>
          )}
        </div>

        <div
          className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${isHovered
              ? 'border-cyan-400 bg-cyan-500/20 text-cyan-400'
              : 'border-white/20 bg-white/5 text-white/60'
            }`}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M6 10L2 4H10L6 10Z" fill="currentColor" />
          </svg>
        </div>

        <div
          className={`w-8 h-8 rounded border flex items-center justify-center transition-all ${isHovered ? 'border-white/30 bg-white/5' : 'border-transparent'
            }`}
        >
          {isHovered && (
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M10 6L4 10V2L10 6Z" fill="currentColor" className="text-white/30" />
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

function PitchLandingContent() {
  const {
    currentSectionIndex,
    goToSection,
    industry,
    setIndustry,
    journey,
    audioEnabled,
    isPlaying,
    toggleAudio // For replay logic
  } = useScrollytelling();

  // Note: Local scroll sync logic still needed to tell Context where we are
  const [autoMode, setAutoMode] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<string | null>(null);
  const [buttonHovered, setButtonHovered] = useState(false);
  const [termsUnlocked, setTermsUnlocked] = useState(() => {
    return localStorage.getItem('termsUnlocked') === 'true';
  });

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const sections = journey?.sections || [];

  // Scroll Sync Effect
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      for (let i = 0; i < sectionRefs.current.length; i++) {
        const section = sectionRefs.current[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          // Trigger when center of section is in middle of viewport
          if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
            // Only update context if different
            if (currentSectionIndex !== i) {
              goToSection(i);

              if (i >= sections.length - 2 && !termsUnlocked) {
                localStorage.setItem('termsUnlocked', 'true');
                setTermsUnlocked(true);
              }
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSectionIndex, termsUnlocked, sections.length, goToSection]);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (currentSectionIndex < sections.length - 1) {
          sectionRefs.current[currentSectionIndex + 1]?.scrollIntoView({ behavior: 'smooth' });
        }
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (currentSectionIndex > 0) {
          sectionRefs.current[currentSectionIndex - 1]?.scrollIntoView({ behavior: 'smooth' });
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSectionIndex, sections.length]);

  const toggleAutoMode = () => {
    setAutoMode(!autoMode);
    // TODO: Implement auto-scroll logic synced with audio completion from context
  };

  const handleContinueClick = () => {
    if (currentSectionIndex < sections.length - 1) {
      sectionRefs.current[currentSectionIndex + 1]?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleModalOpen = (type: string) => {
    setModalType(type);
    setModalOpen(true);
  };

  const progress = ((currentSectionIndex + 1) / sections.length) * 100;

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white selection:bg-cyan-500/30"
    >
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
        <motion.div
          className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
          style={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      <header className="fixed top-2 left-0 right-0 z-40 px-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="text-white/80 font-display text-lg tracking-wide">
              <span className="text-cyan-400">Seronn</span> / Dayrade
            </div>

            <div className="hidden md:flex items-center gap-1 bg-white/5 rounded-full p-1 border border-white/10">
              {(['propFirm', 'brokerExchange', 'cryptoCasino'] as IndustryType[]).map((ind) => (
                <button
                  key={ind}
                  onClick={() => setIndustry(ind)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${industry === ind
                      ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30'
                      : 'text-white/40 hover:text-white/60'
                    }`}
                >
                  {ind === 'propFirm' ? 'Prop Firm' : ind === 'brokerExchange' ? 'Broker' : 'Casino'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleAutoMode}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-all border ${autoMode
                  ? 'bg-purple-500/20 text-purple-400 border-purple-500/30'
                  : 'text-white/40 border-white/10 hover:text-white/60'
                }`}
            >
              Auto
            </button>

            <AudioControls />

            {termsUnlocked ? (
              <Link href="/terms">
                <Button variant="outline" size="sm" className="text-white border-white/20">
                  View Terms
                </Button>
              </Link>
            ) : (
              <div className="flex items-center gap-1 text-white/40 text-xs">
                <Lock className="w-3 h-3" />
                <span>Terms locked</span>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Scroll Dots */}
      <div className="fixed left-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col gap-2">
        {sections.map((section, index) => (
          <button
            key={section.id}
            onClick={() => sectionRefs.current[index]?.scrollIntoView({ behavior: 'smooth' })}
            className={`w-2 h-2 rounded-full transition-all ${index === currentSectionIndex
                ? 'bg-cyan-400 scale-150'
                : index < currentSectionIndex
                  ? 'bg-cyan-400/40'
                  : 'bg-white/20'
              }`}
          />
        ))}
      </div>

      {sections.map((section, index) => {
        const sectionData = getSectionContent(section, industry);
        const VisualComponent = VISUAL_REGISTRY[sectionData.componentId];

        return (
          <section
            key={section.id}
            id={`section-${index}`}
            ref={el => { sectionRefs.current[index] = el; }}
            className="min-h-screen flex flex-col items-center justify-center px-4 py-20"
          >
            <motion.div
              className="max-w-6xl w-full"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
            >
              {/* Header Group */}
              <div className="text-center mb-8 max-w-4xl mx-auto">
                <div className="text-white/40 text-sm font-mono mb-4 flex items-center justify-center gap-2">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <span className="w-8 h-[1px] bg-white/20"></span>
                  <span className="uppercase tracking-widest">{sectionData.shortSubtitle}</span>
                </div>

                <h2 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60 mb-6 px-4 leading-tight">
                  {sectionData.title}
                </h2>
              </div>

              {/* Main Visual Component */}
              <div className="w-full mb-12 min-h-[300px] flex items-center justify-center">
                {VisualComponent && (
                  <VisualComponent scrollProgress={index / sections.length} chapterProgress={1} />
                )}
              </div>

              {/* Bullet Points */}
              <div className="max-w-3xl mx-auto grid gap-6 md:grid-cols-1">
                {sectionData.steps.map((step, i) => (
                  <motion.div
                    key={i}
                    className="flex flex-col md:flex-row items-baseline gap-4 text-left p-6 rounded-2xl bg-white/5 border border-white/5 backdrop-blur-sm"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="flex-shrink-0">
                      <h3 className="text-cyan-400 font-bold text-lg">{step.headline}</h3>
                    </div>
                    <p className="text-white/70 text-base leading-relaxed">{step.body}</p>

                    {step.optionalPopupId && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="ml-auto text-white/40 hover:text-white shrink-0"
                        onClick={() => handleModalOpen(step.optionalPopupId!)}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* ROI Callouts (Pills) */}
              {sectionData.roiCallouts.length > 0 && (
                <div className="max-w-3xl mx-auto mt-6 flex flex-wrap justify-center gap-3">
                  {sectionData.roiCallouts.map((roi, r) => (
                    <div
                      key={r}
                      className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 text-emerald-400 text-xs font-medium"
                    >
                      <span className="uppercase tracking-wider font-bold opacity-80">{roi.pillar}:</span>
                      <span className="opacity-80">{roi.text}</span>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </section>
        );
      })}

      <section className="min-h-[50vh] flex flex-col items-center justify-center px-4 pb-20">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link href="/apply">
            <Button
              size="lg"
              className="bg-gradient-to-r from-cyan-500 to-purple-500 text-white border-0 px-8 py-6 text-lg rounded-full shadow-2xl shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all font-bold tracking-wide"
            >
              <ExternalLink className="w-5 h-5 mr-2" />
              Request Partner Vault Access
            </Button>
          </Link>
          {termsUnlocked && (
            <div className="mt-6">
              <Link href="/terms">
                <Button variant="ghost" size="sm" className="text-white/40 hover:text-white">
                  Or view unlocked terms
                </Button>
              </Link>
            </div>
          )}
        </motion.div>
      </section>

      {currentSectionIndex < sections.length - 1 && (
        <button
          onClick={handleContinueClick}
          onMouseEnter={() => setButtonHovered(true)}
          onMouseLeave={() => setButtonHovered(false)}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 flex flex-col items-center gap-2 text-white/40 hover:text-white transition-colors group"
        >
          <KeyboardArrows isHovered={buttonHovered} />
          <span className={`text-[10px] uppercase tracking-widest transition-opacity ${buttonHovered ? 'opacity-100' : 'opacity-60'}`}>
            Scroll to continue
          </span>
        </button>
      )}

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-slate-900 border-white/10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">
              {modalType === 'sponsorship' && 'Sponsorship Inventory'}
              {modalType === 'employeeOffset' && 'Automated Content Ops'}
              {modalType === 'conversionJourney' && 'Full Funnel Metrics'}
              {!modalType && 'Detail View'}
            </DialogTitle>
          </DialogHeader>
          <div className="aspect-video bg-black/50 rounded-lg flex items-center justify-center border border-white/10">
            <div className="text-center">
              <div className="text-white/60 text-sm mb-2">Interactive Demo Module</div>
              <p className="text-white/40 text-xs font-mono">{modalType || 'generic-demo'}</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default function PitchLanding() {
  return (
    <ScrollytellingProvider journey={dayradePitch}>
      <PitchLandingContent />
    </ScrollytellingProvider>
  );
}
