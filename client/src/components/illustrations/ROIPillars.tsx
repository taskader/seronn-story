import { motion, AnimatePresence } from "framer-motion";
import { Node } from "../Node";
import { Radio, Users, Target, Megaphone, Crown, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

interface ROILane {
  id: string;
  icon: typeof Radio;
  label: string;
  color: string;
  boldStatement: string;
  examples: string[];
}

const roiLanes: ROILane[] = [
  {
    id: "sponsorship",
    icon: Radio,
    label: "Sponsorship",
    color: "from-purple-500 to-purple-600",
    boldStatement: "Sellable inventory across every touchpoint",
    examples: [
      "Live broadcast overlays and show segments",
      "In-dashboard placements and highlight reels",
      "Partner receives primary brand lane",
      "Co-sponsors fill non-competing categories (hardware, fintech tools, education, apparel)",
      "Media economics can offset partner investment over time"
    ]
  },
  {
    id: "employee-offset",
    icon: Users,
    label: "Employee Offset",
    color: "from-orange-500 to-orange-600",
    boldStatement: "Replace a 20-50 person media operation",
    examples: [
      "Traditional: researchers, producers, editors, motion designers",
      "Traditional: social managers, community managers, support staff",
      "Dayrade: autonomous pipeline with human-in-loop review",
      "Partner avoids building and managing a large media team",
      "Small QA team instead of full production staff"
    ]
  },
  {
    id: "acquisition",
    icon: Target,
    label: "Customer Acquisition",
    color: "from-cyan-500 to-cyan-600",
    boldStatement: "The league is the funnel",
    examples: [
      "Viewers watch free, but interaction requires registration",
      "Identity features and rewards drive conversion",
      "Verified users become players with partner handoff",
      "Tournament access is exclusive through the partner",
      "Engagement becomes qualified customer acquisition"
    ]
  },
  {
    id: "amplification",
    icon: Megaphone,
    label: "Brand Amplification",
    color: "from-green-500 to-green-600",
    boldStatement: "Always-on content across every platform",
    examples: [
      "Daily long-form shows plus shorts",
      "X, YouTube, TikTok, Instagram, Threads, Facebook",
      "Reddit, Discord, Twitch, Bluesky coverage",
      "Comment engagement loops multiply reach",
      "Multi-language replication for global audience"
    ]
  },
  {
    id: "ownership",
    icon: Crown,
    label: "Ownership Upside",
    color: "from-yellow-500 to-yellow-600",
    boldStatement: "Own a sport, not just buy ads in one",
    examples: [
      "Finance is the biggest game in the world",
      "A league around it can become a global sport category",
      "Partner shifts from buying ads to owning media property",
      "Expansion lanes: equities now, crypto and FX later",
      "First-mover advantage in finance entertainment"
    ]
  }
];

export function ROIPillars({ scrollProgress, chapterProgress }: { scrollProgress: number; chapterProgress: number }) {
  const [isFocused, setIsFocused] = useState(false);
  const [activeLane, setActiveLane] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const viewportCenter = window.innerHeight / 2;
      const nodeCenter = rect.top + rect.height / 2;
      const distanceFromCenter = Math.abs(nodeCenter - viewportCenter);
      const threshold = window.innerHeight * 0.4;
      setIsFocused(distanceFromCenter < threshold);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const nextLane = () => setActiveLane((prev) => (prev + 1) % roiLanes.length);
  const prevLane = () => setActiveLane((prev) => (prev - 1 + roiLanes.length) % roiLanes.length);

  const currentLane = roiLanes[activeLane];
  const IconComponent = currentLane.icon;

  return (
    <Node position="center" scrollProgress={scrollProgress} chapterProgress={chapterProgress}>
      <div ref={ref} className="flex flex-col items-center gap-6 w-full max-w-2xl mx-auto">
        <div className="flex items-center gap-1 w-full justify-center">
          {roiLanes.map((lane, index) => {
            const LaneIcon = lane.icon;
            const isActive = index === activeLane;
            return (
              <button
                key={lane.id}
                onClick={() => setActiveLane(index)}
                className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-all ${
                  isActive 
                    ? 'bg-white/10 border border-white/20' 
                    : 'hover:bg-white/5'
                }`}
                data-testid={`roi-tab-${lane.id}`}
              >
                <motion.div
                  className={`w-10 h-10 rounded-lg bg-gradient-to-br ${lane.color} flex items-center justify-center`}
                  animate={{ scale: isActive ? 1.1 : 1, opacity: isActive ? 1 : 0.6 }}
                  transition={{ duration: 0.2 }}
                >
                  <LaneIcon className="w-5 h-5 text-white" />
                </motion.div>
                <span className={`text-[10px] text-center leading-tight transition-colors ${
                  isActive ? 'text-white' : 'text-white/40'
                }`}>
                  {lane.label}
                </span>
              </button>
            );
          })}
        </div>

        <div className="w-full min-h-[280px] relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentLane.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white/5 rounded-xl border border-white/10 p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${currentLane.color} flex items-center justify-center`}>
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-lg">{currentLane.label}</h3>
                  <p className="text-cyan-400 text-sm font-medium">{currentLane.boldStatement}</p>
                </div>
              </div>

              <div className="space-y-2">
                {currentLane.examples.map((example, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-start gap-2"
                  >
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${currentLane.color} mt-2 shrink-0`} />
                    <span className="text-white/70 text-sm">{example}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between mt-4">
            <Button
              size="icon"
              variant="ghost"
              onClick={prevLane}
              className="text-white/60 hover:text-white"
              data-testid="roi-prev"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex gap-2">
              {roiLanes.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveLane(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === activeLane ? 'bg-cyan-400 scale-125' : 'bg-white/20'
                  }`}
                  data-testid={`roi-dot-${index}`}
                />
              ))}
            </div>

            <Button
              size="icon"
              variant="ghost"
              onClick={nextLane}
              className="text-white/60 hover:text-white"
              data-testid="roi-next"
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <motion.div 
          className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
          animate={isFocused ? { opacity: 1 } : { opacity: 0.5 }}
        >
          <span className="text-white/60 text-sm">Five independent ROI lanes</span>
        </motion.div>
      </div>
    </Node>
  );
}
