import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  Layers,
  Code,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Film,
  Share2,
  TrendingDown,
  Lock,
  Radio,
  Zap,
  Search,
  Scissors,
  Eye,
  Trophy,
  Users,
  Send,
  MessageSquare,
  Camera,
  Mic,
  Video
} from 'lucide-react';
import { NarrativeTimeline, TimelineNode } from '@/components/narrative/NarrativeTimeline';
import { FilmStrip, FilmFrame } from '@/components/narrative/FilmStrip';
import { DistributionFanOut, ClipDistribution } from '@/components/narrative/DistributionFanOut';
import { TrafficGravity } from '@/components/narrative/TrafficGravity';
import { ConversionStates, ConversionState } from '@/components/narrative/ConversionStates';

interface ComponentSection {
  id: string;
  title: string;
  description: string;
  icon: any;
  component: React.ReactNode;
  codeSnippet?: string;
}

export function VaultComponentLibraryPage() {
  const [expandedSection, setExpandedSection] = useState<string | null>('timeline');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedCode(id);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs tracking-wider mb-6">
          <Layers size={14} />
          <span>DESIGN SYSTEM</span>
        </div>
        <h1 className="text-white mb-4">Component Library</h1>
        <p className="text-white/60 text-lg max-w-3xl">
          Reusable narrative components for visual storytelling. Clean, consistent, and designed 
          to explain complex operations with minimal text.
        </p>
      </motion.div>

      {/* Component Categories */}
      <div className="space-y-6">
        {/* 1. NarrativeTimeline */}
        <ComponentCard
          id="timeline"
          title="NarrativeTimeline"
          description="Vertical scrolling timeline with rich visual nodes. Use for sequential processes and journeys."
          icon={Layers}
          expanded={expandedSection === 'timeline'}
          onToggle={toggleSection}
          onCopyCode={handleCopyCode}
          copiedCode={copiedCode}
          codeSnippet={timelineCode}
        >
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <NarrativeTimeline 
              nodes={exampleTimelineNodes} 
              theme="purple"
            />
          </div>
        </ComponentCard>

        {/* 2. FilmStrip */}
        <ComponentCard
          id="filmstrip"
          title="FilmStrip"
          description="Horizontal scrolling film strip showing content stages. Perfect for content production pipelines."
          icon={Film}
          expanded={expandedSection === 'filmstrip'}
          onToggle={toggleSection}
          onCopyCode={handleCopyCode}
          copiedCode={copiedCode}
          codeSnippet={filmStripCode}
        >
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <FilmStrip
              frames={exampleFilmFrames}
              title="Content Pipeline"
              subtitle="8 automated stages"
            />
          </div>
        </ComponentCard>

        {/* 3. DistributionFanOut */}
        <ComponentCard
          id="fanout"
          title="DistributionFanOut"
          description="Clips fan out to multiple platforms. Shows multi-platform distribution visually."
          icon={Share2}
          expanded={expandedSection === 'fanout'}
          onToggle={toggleSection}
          onCopyCode={handleCopyCode}
          copiedCode={copiedCode}
          codeSnippet={fanOutCode}
        >
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <DistributionFanOut
              clips={exampleClips}
              theme="cyan"
              title="Multi-Platform Distribution"
              subtitle="3 clips → 8 platforms"
            />
          </div>
        </ComponentCard>

        {/* 4. TrafficGravity */}
        <ComponentCard
          id="gravity"
          title="TrafficGravity"
          description="Particles flowing from sources to central destination. Shows traffic aggregation."
          icon={TrendingDown}
          expanded={expandedSection === 'gravity'}
          onToggle={toggleSection}
          onCopyCode={handleCopyCode}
          copiedCode={copiedCode}
          codeSnippet={gravityCode}
        >
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <TrafficGravity
              title="Social to Website"
              subtitle="Traffic flows from 8 platforms"
              destinationLabel="dayrade.com"
              particleCount={30}
              theme="green"
            />
          </div>
        </ComponentCard>

        {/* 5. ConversionStates */}
        <ComponentCard
          id="conversion"
          title="ConversionStates"
          description="Four progressive unlock states with rich animations. Shows user journey progression."
          icon={Lock}
          expanded={expandedSection === 'conversion'}
          onToggle={toggleSection}
          onCopyCode={handleCopyCode}
          copiedCode={copiedCode}
          codeSnippet={conversionCode}
        >
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <ConversionStates
              states={exampleConversionStates}
              theme="cyan"
            />
          </div>
        </ComponentCard>

        {/* 6. Broadcast Overlay */}
        <ComponentCard
          id="broadcast"
          title="BroadcastOverlay"
          description="Clean broadcast overlay with leaderboard, notifications, and commentator. Professional streaming layout."
          icon={Radio}
          expanded={expandedSection === 'broadcast'}
          onToggle={toggleSection}
          onCopyCode={handleCopyCode}
          copiedCode={copiedCode}
          codeSnippet={broadcastCode}
        >
          <div className="bg-black/40 border border-white/10 rounded-xl p-6">
            <BroadcastOverlayDemo />
          </div>
        </ComponentCard>
      </div>

      {/* Usage Guidelines */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-purple-400 text-xs tracking-wider mb-2">PROTOTYPE RULES</div>
          <h2 className="text-white mb-2">Timeline Standards</h2>
          <p className="text-white/60 text-sm">Consistent interaction behavior across all timeline components</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Scroll-Driven Reveal',
              description: 'Nodes fade in smoothly as they enter the viewport with -100px early trigger margin.',
              icon: Eye
            },
            {
              title: 'Active Node Brightens',
              description: 'Active nodes brighten (0.8 → 1.2), scale (0.98 → 1.02), and glow with subtle backdrop blur.',
              icon: Zap
            },
            {
              title: 'Dashed Connector Draws',
              description: 'Connectors draw from spine to node with scaleX animation. 4px dash pattern, 0.6s duration.',
              icon: Share2
            },
            {
              title: 'Traveling Glowing Dot',
              description: 'Single glowing dot follows scroll progress along spine with pulsing ring animation.',
              icon: Radio
            },
            {
              title: 'No Node Overlap',
              description: 'Nodes spaced 128px apart (space-y-32) with max-width 448px. Alternating left/right.',
              icon: Layers
            },
            {
              title: 'Icons in Containers',
              description: 'All icons inside 12×12 rounded squares with gradient backgrounds. Never floating.',
              icon: Camera
            },
            {
              title: 'Text Limits',
              description: 'Label: single line. Description: max 2 lines (line-clamp-2). Metadata: optional single line.',
              icon: MessageSquare
            },
            {
              title: 'Smooth Transitions',
              description: 'All animations use 0.6s duration with easeOut. Stagger delays: 0.1-0.3s between elements.',
              icon: Film
            }
          ].map((rule, i) => {
            const Icon = rule.icon;
            return (
              <motion.div
                key={rule.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <div className="text-white mb-2">{rule.title}</div>
                    <p className="text-white/60 text-sm">{rule.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Design Guidelines */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-purple-400 text-xs tracking-wider mb-2">DESIGN PRINCIPLES</div>
          <h2 className="text-white mb-2">Component Guidelines</h2>
          <p className="text-white/60 text-sm">Best practices for using narrative components</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {[
            {
              title: 'Minimal Text',
              description: 'Let visuals tell the story. Use short labels and outcome statements instead of paragraphs.',
              icon: Zap
            },
            {
              title: 'Consistent Themes',
              description: 'Use theme colors (purple, cyan, orange, green, red) to differentiate component families.',
              icon: Layers
            },
            {
              title: 'Progressive Disclosure',
              description: 'Show high-level overview first, reveal details on interaction or scroll.',
              icon: Eye
            },
            {
              title: 'Smooth Animations',
              description: 'All components use staggered animations. Keep delays between 0.1-0.3s for readability.',
              icon: Film
            }
          ].map((guideline, i) => {
            const Icon = guideline.icon;
            return (
              <motion.div
                key={guideline.title}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 border border-white/10 rounded-xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <div className="text-white mb-2">{guideline.title}</div>
                    <p className="text-white/60 text-sm">{guideline.description}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Theme Colors Reference */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-purple-400 text-xs tracking-wider mb-2">COLOR SYSTEM</div>
          <h2 className="text-white mb-2">Theme Colors</h2>
          <p className="text-white/60 text-sm">Standardized color themes for component families</p>
        </div>

        <div className="grid md:grid-cols-5 gap-4">
          {[
            { name: 'Purple', hex: '#a855f7', usage: 'Content creation, Journey' },
            { name: 'Cyan', hex: '#06b6d4', usage: 'Conversion, Distribution' },
            { name: 'Orange', hex: '#f97316', usage: 'Economics, Savings' },
            { name: 'Green', hex: '#22c55e', usage: 'Growth, Success states' },
            { name: 'Red', hex: '#ef4444', usage: 'Live broadcast, Alerts' }
          ].map((theme, i) => (
            <motion.div
              key={theme.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white/5 border border-white/10 rounded-xl p-4 text-center"
            >
              <div
                className="w-full h-16 rounded-lg mb-3"
                style={{ backgroundColor: theme.hex }}
              />
              <div className="text-white text-sm mb-1">{theme.name}</div>
              <div className="text-white/40 text-xs mb-2 font-mono">{theme.hex}</div>
              <div className="text-white/60 text-xs">{theme.usage}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

// Component Card wrapper
interface ComponentCardProps {
  id: string;
  title: string;
  description: string;
  icon: any;
  expanded: boolean;
  onToggle: (id: string) => void;
  onCopyCode: (code: string, id: string) => void;
  copiedCode: string | null;
  codeSnippet: string;
  children: React.ReactNode;
}

function ComponentCard({
  id,
  title,
  description,
  icon: Icon,
  expanded,
  onToggle,
  onCopyCode,
  copiedCode,
  codeSnippet,
  children
}: ComponentCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-2xl overflow-hidden"
    >
      {/* Header */}
      <button
        onClick={() => onToggle(id)}
        className="w-full flex items-center justify-between p-6 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
            <Icon size={20} className="text-purple-400" />
          </div>
          <div className="text-left">
            <div className="text-white text-lg mb-1">{title}</div>
            <p className="text-white/60 text-sm">{description}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {expanded ? (
            <ChevronUp size={20} className="text-white/60" />
          ) : (
            <ChevronDown size={20} className="text-white/60" />
          )}
        </div>
      </button>

      {/* Content */}
      {expanded && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-white/10"
        >
          {/* Visual Demo */}
          <div className="p-6">
            {children}
          </div>

          {/* Code Snippet */}
          <div className="px-6 pb-6">
            <div className="bg-black/60 border border-white/10 rounded-xl overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Code size={14} className="text-white/60" />
                  <span className="text-white/60 text-xs">Usage Example</span>
                </div>
                <button
                  onClick={() => onCopyCode(codeSnippet, id)}
                  className="flex items-center gap-2 px-3 py-1 bg-white/5 hover:bg-white/10 rounded text-white/60 hover:text-white text-xs transition-colors"
                >
                  {copiedCode === id ? (
                    <>
                      <Check size={12} className="text-green-400" />
                      <span className="text-green-400">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy size={12} />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <pre className="p-4 overflow-x-auto">
                <code className="text-cyan-400 text-xs font-mono">
                  {codeSnippet}
                </code>
              </pre>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}

// Example data for each component
const exampleTimelineNodes: TimelineNode[] = [
  {
    id: 'discovery',
    label: 'Signal Discovery',
    description: 'AI scrapes 50+ sources for market-moving content',
    icon: Search,
    metadata: 'STAGE 1 • CONTINUOUS',
    visual: (
      <div className="space-y-2">
        {['Reddit', 'Twitter', 'News APIs'].map((source, i) => (
          <motion.div
            key={source}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-center justify-between bg-black/40 border border-white/10 rounded-lg p-2"
          >
            <span className="text-white/80 text-xs">{source}</span>
            <div className="text-green-400 text-xs">✓</div>
          </motion.div>
        ))}
      </div>
    )
  },
  {
    id: 'editing',
    label: 'AI Editing',
    description: 'Autonomous video editing and clip extraction',
    icon: Scissors,
    metadata: 'STAGE 2 • <3 MIN',
    visual: (
      <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-center">
        <div className="text-purple-400 text-lg mb-1">2m 47s</div>
        <div className="text-white/60 text-xs">Average edit time</div>
      </div>
    )
  },
  {
    id: 'distribution',
    label: 'Multi-Platform Distribution',
    description: 'Content published to 8+ platforms simultaneously',
    icon: Send,
    metadata: 'STAGE 3 • <60 SEC',
    visual: (
      <div className="grid grid-cols-4 gap-2">
        {['YouTube', 'X', 'TikTok', 'Reddit'].map((platform, i) => (
          <motion.div
            key={platform}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-cyan-500/10 border border-cyan-500/30 rounded p-2 text-center"
          >
            <div className="text-cyan-400 text-[10px]">{platform}</div>
          </motion.div>
        ))}
      </div>
    )
  }
];

const exampleFilmFrames: FilmFrame[] = [
  {
    id: '1',
    label: 'Signal',
    thumbnailGradient: 'bg-gradient-to-br from-blue-900/40 to-cyan-900/40',
    icon: Search
  },
  {
    id: '2',
    label: 'Script',
    thumbnailGradient: 'bg-gradient-to-br from-purple-900/40 to-pink-900/40',
    icon: Film
  },
  {
    id: '3',
    label: 'Edit',
    thumbnailGradient: 'bg-gradient-to-br from-orange-900/40 to-red-900/40',
    icon: Scissors
  }
];

const exampleClips: ClipDistribution[] = [
  {
    id: 'clip-1',
    label: 'Market Recap',
    thumbnailGradient: 'bg-gradient-to-br from-purple-900/40 to-pink-900/40',
    platforms: ['YouTube', 'X', 'TikTok']
  },
  {
    id: 'clip-2',
    label: 'Top Play',
    thumbnailGradient: 'bg-gradient-to-br from-green-900/40 to-emerald-900/40',
    platforms: ['X', 'Instagram', 'Reddit']
  },
  {
    id: 'clip-3',
    label: 'Alert',
    thumbnailGradient: 'bg-gradient-to-br from-blue-900/40 to-cyan-900/40',
    platforms: ['X', 'Discord']
  }
];

const exampleConversionStates: ConversionState[] = [
  {
    id: 'viewer',
    title: 'Viewer',
    description: 'Anonymous visitor',
    icon: Eye,
    unlocks: ['Watch content'],
    locked: false
  },
  {
    id: 'user',
    title: 'User',
    description: 'Signed up',
    icon: Users,
    unlocks: ['Comment', 'Follow', 'Points'],
    locked: false
  },
  {
    id: 'verified',
    title: 'Verified',
    description: 'Identity confirmed',
    icon: Check,
    unlocks: ['Verified badge', '10x limits', '2.5x multiplier'],
    locked: false
  },
  {
    id: 'player',
    title: 'Player',
    description: 'Tournament active',
    icon: Trophy,
    unlocks: ['Compete', 'Win prizes', 'Leaderboard'],
    locked: false
  }
];

// Code snippets
const timelineCode = `import { NarrativeTimeline } from '@/components/narrative/NarrativeTimeline';

<NarrativeTimeline 
  nodes={[
    {
      id: 'step-1',
      label: 'Discovery',
      description: 'AI scrapes sources',
      icon: Search,
      metadata: 'STAGE 1',
      visual: <YourVisualComponent />
    }
  ]} 
  theme="purple"
/>`;

const filmStripCode = `import { FilmStrip } from '@/components/narrative/FilmStrip';

<FilmStrip
  frames={[
    {
      id: '1',
      label: 'Signal',
      thumbnailGradient: 'bg-gradient-to-br from-blue-900/40...',
      icon: Search
    }
  ]}
  title="Content Pipeline"
  subtitle="8 automated stages"
/>`;

const fanOutCode = `import { DistributionFanOut } from '@/components/narrative/DistributionFanOut';

<DistributionFanOut
  clips={[
    {
      id: 'clip-1',
      label: 'Market Recap',
      thumbnailGradient: 'bg-gradient-to-br from-purple-900/40...',
      platforms: ['YouTube', 'X', 'TikTok']
    }
  ]}
  theme="cyan"
  title="Distribution"
/>`;

const gravityCode = `import { TrafficGravity } from '@/components/narrative/TrafficGravity';

<TrafficGravity
  title="Social to Website"
  subtitle="Traffic flows from 8 platforms"
  destinationLabel="dayrade.com"
  particleCount={30}
  theme="green"
/>`;

const conversionCode = `import { ConversionStates } from '@/components/narrative/ConversionStates';

<ConversionStates
  states={[
    {
      id: 'viewer',
      title: 'Viewer',
      description: 'Anonymous visitor',
      icon: Eye,
      unlocks: ['Watch content'],
      locked: false
    }
  ]}
  theme="cyan"
/>`;

const broadcastCode = `// Custom broadcast overlay component
// Use for live streaming visualization
// Includes leaderboard, notifications, commentator

<BroadcastOverlayDemo />`;

// Broadcast Overlay Demo Component
function BroadcastOverlayDemo() {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-white/20 rounded-xl overflow-hidden aspect-video">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
      </div>

      {/* Top Bar */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/90 to-transparent p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-2 px-3 py-1 bg-red-500/20 border border-red-500/40 rounded-full">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-400 text-xs">LIVE</span>
            </div>
            <span className="text-white text-sm">Daily Tournament</span>
          </div>
          <div className="flex items-center gap-2 text-white/60 text-xs">
            <Users size={12} />
            <span>847 playing</span>
          </div>
        </div>
      </div>

      {/* Left: Leaderboard */}
      <div className="absolute left-4 top-16 w-48 bg-black/80 backdrop-blur-md border border-white/20 rounded-xl p-3">
        <div className="text-white/80 text-xs mb-3">TOP 5</div>
        {[
          { rank: 1, user: 'DramaKing', points: '2,847', emoji: '👑' },
          { rank: 2, user: 'ChaosTheory', points: '2,791', emoji: '⚡' },
          { rank: 3, user: 'SpicyTakes', points: '2,603', emoji: '🌶️' }
        ].map((player) => (
          <div key={player.rank} className="flex items-center justify-between py-1">
            <div className="flex items-center gap-2">
              <span className="text-xs">{player.emoji}</span>
              <span className="text-white/80 text-xs">{player.user}</span>
            </div>
            <span className="text-cyan-400 text-xs">{player.points}</span>
          </div>
        ))}
      </div>

      {/* Center: Notification */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-2xl">
          <div className="text-center">
            <div className="text-white text-xs mb-1">DramaKing</div>
            <div className="text-white text-2xl">+127</div>
          </div>
        </div>
      </div>

      {/* Bottom Right: Commentator */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 bg-black/80 backdrop-blur-md border border-cyan-500/40 rounded-full">
        <div className="w-6 h-6 rounded-full bg-cyan-500/20 flex items-center justify-center text-sm">
          🎯
        </div>
        <div className="flex gap-0.5">
          {[1, 2, 3].map((bar) => (
            <motion.div
              key={bar}
              animate={{ scaleY: [0.3, 1, 0.3] }}
              transition={{ duration: 0.8, delay: bar * 0.1, repeat: Infinity }}
              className="w-0.5 h-3 bg-cyan-400 rounded-full origin-bottom"
            />
          ))}
        </div>
        <span className="text-cyan-400 text-xs">Vibe</span>
      </div>

      {/* Bottom Left: Sponsor */}
      <div className="absolute bottom-4 left-4 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded text-white/40 text-xs">
        SPONSOR
      </div>
    </div>
  );
}
export default VaultComponentLibraryPage;
