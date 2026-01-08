import { useState, useEffect, useRef, useCallback, ComponentType } from "react";
import { motion } from "framer-motion";
import { Link, useRoute } from "wouter";
import { ArrowLeft, Lock, Volume2, VolumeX, RotateCcw, ExternalLink, Play as PlayIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollytellingProvider, useScrollytelling } from "@/context/ScrollytellingContext";
import { AudioControls } from "@/components/AudioControls";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";

import { VAULT_JOURNEYS } from "@/content/journeys/vaultJourneys";
import { JourneySection, IndustryType } from "@/content/journeys/dayradePitch";

// Visual Components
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
  const textSteps = section.steps.map(step => {
    if (!step.industryCopy || !step.industryCopy[industry]) return step;
    return {
      ...step,
      headline: step.industryCopy[industry]?.headline || step.headline,
      body: step.industryCopy[industry]?.body || step.body,
    };
  });
  return { ...section, steps: textSteps };
}

function JourneyContent() {
  const {
    currentSectionIndex,
    goToSection,
    industry,
    journey
  } = useScrollytelling();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState<string | null>(null);

  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const sections = journey?.sections || [];

  // Scroll Sync Effect
  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight;

      for (let i = 0; i < sectionRefs.current.length; i++) {
        const section = sectionRefs.current[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= windowHeight * 0.5 && rect.bottom >= windowHeight * 0.5) {
            if (currentSectionIndex !== i) {
              goToSection(i);
            }
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSectionIndex, sections.length, goToSection]);

  const handleModalOpen = (type: string) => {
    setModalType(type);
    setModalOpen(true);
  };

  const progress = ((currentSectionIndex + 1) / sections.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black text-white selection:bg-cyan-500/30">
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
            <Link href="/vault">
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white p-0 hover:bg-transparent">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Vault
              </Button>
            </Link>
          </div>

          <div className="flex items-center gap-3">
            <AudioControls />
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
          <h3 className="text-2xl font-bold mb-4">Module Complete</h3>
          <Link href="/vault">
            <Button
              size="lg"
              className="bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-full px-8"
            >
              Return to Vault Hub
            </Button>
          </Link>
        </motion.div>
      </section>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent className="bg-slate-900 border-white/10 max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-white">Detail View</DialogTitle>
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

export default function VaultJourneyPage() {
  const [match, params] = useRoute("/vault/:journeyId");
  const journeyId = match ? params.journeyId : null;
  const journey = VAULT_JOURNEYS.find(j => j.id === journeyId);

  if (!journey) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Module Not Found</h1>
          <Link href="/vault">
            <Button variant="outline">Return to Vault</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <ScrollytellingProvider journey={journey}>
      <JourneyContent />
    </ScrollytellingProvider>
  );
}