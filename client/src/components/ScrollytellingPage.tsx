import { useEffect, useRef, useState, ReactNode } from 'react';
import { ScrollytellingProvider, useScrollytelling } from '@/context/ScrollytellingContext';
import { AudioControls } from '@/components/AudioControls';
import { IndustrySelector } from '@/components/IndustrySelector';
import { StepOverlay } from '@/components/StepOverlay';
import { ConnectorPath } from '@/components/ConnectorPath';
import { JourneyData, JourneySection } from '@/content/journeys/types';

interface PageContentProps {
  journey: JourneyData;
  renderSection: (section: JourneySection, index: number, props: {
    scrollProgress: number;
    chapterProgress: number;
  }) => ReactNode;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription?: string;
}

function PageContent({ journey, renderSection, heroTitle, heroSubtitle, heroDescription }: PageContentProps) {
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

      <div ref={containerRef} className="relative z-10 pt-16">
        <div className="fixed left-1/2 top-0 bottom-0 w-px bg-white/5 pointer-events-none hidden md:block" />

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
            const isLast = index === sections.length - 1;
            const startProgress = index / sections.length;
            const endProgress = (index + 1) / sections.length;

            return (
              <div key={section.id} className="relative" data-section-id={section.id}>
                <div id={`chapter-${index + 1}`}>
                  {renderSection(section, index, {
                    scrollProgress,
                    chapterProgress: startProgress
                  })}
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
  renderSection: (section: JourneySection, index: number, props: {
    scrollProgress: number;
    chapterProgress: number;
  }) => ReactNode;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription?: string;
}

export function ScrollytellingPage({ journey, renderSection, heroTitle, heroSubtitle, heroDescription }: ScrollytellingPageProps) {
  return (
    <ScrollytellingProvider journey={journey}>
      <PageContent 
        journey={journey}
        renderSection={renderSection}
        heroTitle={heroTitle}
        heroSubtitle={heroSubtitle}
        heroDescription={heroDescription}
      />
    </ScrollytellingProvider>
  );
}
