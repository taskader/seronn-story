import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  Search,
  X,
  Sparkles,
  Rss,
  Wand2,
  Zap,
  Share2,
  Target,
  Bell,
  MousePointerClick,
  TrendingUp,
  Trophy,
  Gift,
  Users,
  BadgeCheck,
  Palette,
  ShoppingBag,
  Database,
  Cpu,
  Cloud,
  Lock,
  Play,
  BarChart3,
  MessageCircle,
  Video,
  Image as ImageIcon,
  Filter,
  Grid3x3
} from 'lucide-react';

interface Feature {
  id: string;
  title: string;
  category: string;
  icon: any;
  color: string;
  outcome: string;
  diagram: 'pipeline' | 'flowchart' | 'network' | 'progression' | 'cycle' | 'stack';
  demoType: 'animation' | 'interaction' | 'before-after' | 'counter';
}

const categories = [
  { id: 'all', label: 'All', icon: Grid3x3 },
  { id: 'content', label: 'Content', icon: Video },
  { id: 'social', label: 'Social', icon: Share2 },
  { id: 'conversion', label: 'Conversion', icon: MousePointerClick },
  { id: 'tournaments', label: 'Tournaments', icon: Trophy },
  { id: 'rewards', label: 'Rewards', icon: Gift },
  { id: 'identity', label: 'Identity', icon: BadgeCheck },
  { id: 'tech', label: 'Tech', icon: Cpu }
];

const features: Feature[] = [
  // Content
  {
    id: 'signal-scraping',
    title: 'Signal Scraping',
    category: 'content',
    icon: Rss,
    color: 'from-blue-500/20 to-blue-600/20',
    outcome: 'Monitor 8+ platforms for viral drama signals',
    diagram: 'network',
    demoType: 'animation'
  },
  {
    id: 'ai-editor',
    title: 'AI Editor',
    category: 'content',
    icon: Wand2,
    color: 'from-blue-500/20 to-blue-600/20',
    outcome: 'Transform raw signals into 8-15min episodes',
    diagram: 'pipeline',
    demoType: 'before-after'
  },
  {
    id: 'clip-generator',
    title: 'Clip Generator',
    category: 'content',
    icon: Zap,
    color: 'from-blue-500/20 to-blue-600/20',
    outcome: 'Auto-extract viral moments for social',
    diagram: 'flowchart',
    demoType: 'animation'
  },
  {
    id: 'scheduling',
    title: 'Content Scheduling',
    category: 'content',
    icon: Video,
    color: 'from-blue-500/20 to-blue-600/20',
    outcome: 'Optimal posting times across all platforms',
    diagram: 'progression',
    demoType: 'counter'
  },
  
  // Social
  {
    id: 'multi-platform',
    title: 'Multi-Platform Publish',
    category: 'social',
    icon: Share2,
    color: 'from-purple-500/20 to-purple-600/20',
    outcome: 'One-click distribution to 8+ networks',
    diagram: 'network',
    demoType: 'animation'
  },
  {
    id: 'platform-optimize',
    title: 'Platform Optimization',
    category: 'social',
    icon: Target,
    color: 'from-purple-500/20 to-purple-600/20',
    outcome: 'Custom formatting for each platform',
    diagram: 'flowchart',
    demoType: 'before-after'
  },
  {
    id: 'engagement-automation',
    title: 'Engagement Automation',
    category: 'social',
    icon: MessageCircle,
    color: 'from-purple-500/20 to-purple-600/20',
    outcome: 'AI responds to comments at scale',
    diagram: 'cycle',
    demoType: 'animation'
  },
  {
    id: 'share-prompts',
    title: 'Share Prompts',
    category: 'social',
    icon: Bell,
    color: 'from-purple-500/20 to-purple-600/20',
    outcome: 'AI-generated shareable moments',
    diagram: 'progression',
    demoType: 'interaction'
  },
  
  // Conversion
  {
    id: 'browse-mode',
    title: 'Browse Mode',
    category: 'conversion',
    icon: MousePointerClick,
    color: 'from-green-500/20 to-green-600/20',
    outcome: 'Explore content without signup',
    diagram: 'progression',
    demoType: 'before-after'
  },
  {
    id: 'progressive-gates',
    title: 'Progressive Gates',
    category: 'conversion',
    icon: Lock,
    color: 'from-green-500/20 to-green-600/20',
    outcome: 'Unlock features through actions',
    diagram: 'progression',
    demoType: 'animation'
  },
  {
    id: 'notification-bell',
    title: 'Notification Bell',
    category: 'conversion',
    icon: Bell,
    color: 'from-green-500/20 to-green-600/20',
    outcome: 'Share widgets at key moments',
    diagram: 'flowchart',
    demoType: 'interaction'
  },
  {
    id: 'value-ladder',
    title: 'Value Ladder',
    category: 'conversion',
    icon: TrendingUp,
    color: 'from-green-500/20 to-green-600/20',
    outcome: 'Visitor → User → Verified → Champion',
    diagram: 'progression',
    demoType: 'animation'
  },
  
  // Tournaments
  {
    id: 'live-leaderboard',
    title: 'Live Leaderboard',
    category: 'tournaments',
    icon: Trophy,
    color: 'from-yellow-500/20 to-yellow-600/20',
    outcome: 'Real-time ranking with live updates',
    diagram: 'stack',
    demoType: 'counter'
  },
  {
    id: 'division-system',
    title: 'Division System',
    category: 'tournaments',
    icon: BadgeCheck,
    color: 'from-yellow-500/20 to-yellow-600/20',
    outcome: 'Three tiers: Raider, Crusader, Elevator',
    diagram: 'progression',
    demoType: 'animation'
  },
  {
    id: 'points-tracking',
    title: 'Points Tracking',
    category: 'tournaments',
    icon: BarChart3,
    color: 'from-yellow-500/20 to-yellow-600/20',
    outcome: 'Transparent scoring across all actions',
    diagram: 'flowchart',
    demoType: 'counter'
  },
  {
    id: 'esports-overlay',
    title: 'Esports Overlay',
    category: 'tournaments',
    icon: Play,
    color: 'from-yellow-500/20 to-yellow-600/20',
    outcome: 'Broadcast graphics for live events',
    diagram: 'stack',
    demoType: 'before-after'
  },
  
  // Rewards
  {
    id: 'points-economy',
    title: 'Points Economy',
    category: 'rewards',
    icon: Gift,
    color: 'from-orange-500/20 to-orange-600/20',
    outcome: 'Earn through engagement, redeem for value',
    diagram: 'cycle',
    demoType: 'animation'
  },
  {
    id: 'referral-system',
    title: 'Referral System',
    category: 'rewards',
    icon: Users,
    color: 'from-orange-500/20 to-orange-600/20',
    outcome: 'Unique links with attribution tracking',
    diagram: 'flowchart',
    demoType: 'interaction'
  },
  {
    id: 'verified-multipliers',
    title: 'Verified Multipliers',
    category: 'rewards',
    icon: BadgeCheck,
    color: 'from-orange-500/20 to-orange-600/20',
    outcome: '1.5x-2.5x points for verified users',
    diagram: 'progression',
    demoType: 'counter'
  },
  {
    id: 'tournament-entries',
    title: 'Tournament Entries',
    category: 'rewards',
    icon: Trophy,
    color: 'from-orange-500/20 to-orange-600/20',
    outcome: 'Redeem 500 points for free entry',
    diagram: 'cycle',
    demoType: 'interaction'
  },
  
  // Identity
  {
    id: 'avatar-vectorization',
    title: 'Avatar Vectorization',
    category: 'identity',
    icon: Palette,
    color: 'from-pink-500/20 to-pink-600/20',
    outcome: 'AI converts photos to branded vectors',
    diagram: 'pipeline',
    demoType: 'before-after'
  },
  {
    id: 'player-card',
    title: 'Player Card',
    category: 'identity',
    icon: BadgeCheck,
    color: 'from-pink-500/20 to-pink-600/20',
    outcome: 'Shareable profile with stats',
    diagram: 'stack',
    demoType: 'interaction'
  },
  {
    id: 'division-insignia',
    title: 'Division Insignia',
    category: 'identity',
    icon: BadgeCheck,
    color: 'from-pink-500/20 to-pink-600/20',
    outcome: 'Visual rank across all touchpoints',
    diagram: 'progression',
    demoType: 'animation'
  },
  {
    id: 'merch-generation',
    title: 'Merch Generation',
    category: 'identity',
    icon: ShoppingBag,
    color: 'from-pink-500/20 to-pink-600/20',
    outcome: 'One-click personal merch shop',
    diagram: 'pipeline',
    demoType: 'animation'
  },
  
  // Tech
  {
    id: 'real-time-db',
    title: 'Real-Time Database',
    category: 'tech',
    icon: Database,
    color: 'from-cyan-500/20 to-cyan-600/20',
    outcome: 'Sub-second tournament updates',
    diagram: 'network',
    demoType: 'counter'
  },
  {
    id: 'ai-pipeline',
    title: 'AI Pipeline',
    category: 'tech',
    icon: Cpu,
    color: 'from-cyan-500/20 to-cyan-600/20',
    outcome: 'GPT-4 + Claude for content processing',
    diagram: 'pipeline',
    demoType: 'animation'
  },
  {
    id: 'cloud-infrastructure',
    title: 'Cloud Infrastructure',
    category: 'tech',
    icon: Cloud,
    color: 'from-cyan-500/20 to-cyan-600/20',
    outcome: 'Auto-scaling to handle viral spikes',
    diagram: 'network',
    demoType: 'counter'
  },
  {
    id: 'pod-integration',
    title: 'POD Integration',
    category: 'tech',
    icon: ImageIcon,
    color: 'from-cyan-500/20 to-cyan-600/20',
    outcome: 'Printful/Printify for zero-inventory merch',
    diagram: 'flowchart',
    demoType: 'animation'
  }
];

export function VaultFeatureLibraryPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [demoActive, setDemoActive] = useState(false);

  const selectedFeatureData = features.find(f => f.id === selectedFeature);

  const filteredFeatures = features.filter(feature => {
    const matchesCategory = selectedCategory === 'all' || feature.category === selectedCategory;
    const matchesSearch = feature.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         feature.outcome.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const renderDiagram = (type: string) => {
    switch (type) {
      case 'pipeline':
        return (
          <div className="flex items-center gap-3">
            {[1, 2, 3, 4].map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-16 h-16 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center"
                >
                  <span className="text-cyan-400">{step}</span>
                </motion.div>
                {i < 3 && (
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: i * 0.1 + 0.05 }}
                    className="h-0.5 w-8 bg-cyan-500/30"
                  />
                )}
              </div>
            ))}
          </div>
        );
      
      case 'flowchart':
        return (
          <div className="flex flex-col items-center gap-3">
            {[1, 2, 3].map((step, i) => (
              <div key={step}>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="w-32 h-12 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center"
                >
                  <span className="text-cyan-400 text-sm">Step {step}</span>
                </motion.div>
                {i < 2 && (
                  <motion.div
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: i * 0.1 + 0.05 }}
                    className="w-0.5 h-6 bg-cyan-500/30 mx-auto"
                  />
                )}
              </div>
            ))}
          </div>
        );
      
      case 'network':
        return (
          <div className="relative w-full h-48">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-cyan-500/20 border border-cyan-500/30 rounded-full"
            />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = 50 + 35 * Math.cos(rad);
              const y = 50 + 35 * Math.sin(rad);
              return (
                <motion.div
                  key={angle}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.05 }}
                  className="absolute w-8 h-8 bg-cyan-500/20 border border-cyan-500/30 rounded-full"
                  style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                />
              );
            })}
          </div>
        );
      
      case 'progression':
        return (
          <div className="flex items-end gap-2">
            {[1, 2, 3, 4, 5].map((step, i) => (
              <motion.div
                key={step}
                initial={{ height: 0 }}
                animate={{ height: `${step * 20}%` }}
                transition={{ delay: i * 0.1 }}
                className="flex-1 bg-cyan-500/20 border border-cyan-500/30 rounded-t"
                style={{ minHeight: '20px' }}
              />
            ))}
          </div>
        );
      
      case 'cycle':
        return (
          <div className="relative w-full h-48">
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 200">
              <motion.circle
                cx="100"
                cy="100"
                r="60"
                fill="none"
                stroke="rgba(6, 182, 212, 0.3)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1 }}
              />
            </svg>
            {[0, 90, 180, 270].map((angle, i) => {
              const rad = (angle * Math.PI) / 180;
              const x = 50 + 30 * Math.cos(rad);
              const y = 50 + 30 * Math.sin(rad);
              return (
                <motion.div
                  key={angle}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  className="absolute w-10 h-10 bg-cyan-500/20 border border-cyan-500/30 rounded-full flex items-center justify-center"
                  style={{ left: `${x}%`, top: `${y}%`, transform: 'translate(-50%, -50%)' }}
                >
                  <span className="text-cyan-400 text-xs">{i + 1}</span>
                </motion.div>
              );
            })}
          </div>
        );
      
      case 'stack':
        return (
          <div className="space-y-2">
            {[1, 2, 3, 4].map((layer, i) => (
              <motion.div
                key={layer}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="h-8 bg-cyan-500/20 border border-cyan-500/30 rounded flex items-center px-3"
                style={{ width: `${100 - i * 10}%` }}
              >
                <span className="text-cyan-400 text-xs">Layer {layer}</span>
              </motion.div>
            ))}
          </div>
        );
      
      default:
        return null;
    }
  };

  const renderDemo = (type: string) => {
    switch (type) {
      case 'animation':
        return (
          <div className="bg-black/40 border border-white/10 rounded-lg p-8 flex items-center justify-center">
            <motion.div
              animate={{
                scale: demoActive ? [1, 1.2, 1] : 1,
                opacity: demoActive ? [1, 0.5, 1] : 1
              }}
              transition={{ duration: 1.5, repeat: demoActive ? Infinity : 0 }}
              className="w-24 h-24 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 rounded-full flex items-center justify-center"
            >
              <Sparkles size={32} className="text-cyan-400" />
            </motion.div>
          </div>
        );
      
      case 'interaction':
        return (
          <div className="bg-black/40 border border-white/10 rounded-lg p-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full px-6 py-3 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded-lg"
            >
              Click to Interact
            </motion.button>
            {demoActive && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded text-green-400 text-sm text-center"
              >
                Action successful!
              </motion.div>
            )}
          </div>
        );
      
      case 'before-after':
        return (
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-black/40 border border-white/10 rounded-lg p-4 text-center">
              <div className="text-white/40 text-xs mb-2">Before</div>
              <div className="w-full aspect-square bg-white/5 rounded flex items-center justify-center">
                <span className="text-white/20 text-2xl">Before</span>
              </div>
            </div>
            <div className="bg-cyan-500/10 border border-cyan-500/20 rounded-lg p-4 text-center">
              <div className="text-cyan-400 text-xs mb-2">After</div>
              <div className="w-full aspect-square bg-cyan-500/20 rounded flex items-center justify-center">
                <Sparkles size={32} className="text-cyan-400" />
              </div>
            </div>
          </div>
        );
      
      case 'counter':
        return (
          <div className="bg-black/40 border border-white/10 rounded-lg p-8 text-center">
            <motion.div
              className="text-cyan-400 text-5xl mb-2"
              animate={{ 
                opacity: demoActive ? [1, 0.5, 1] : 1 
              }}
              transition={{ duration: 0.5, repeat: demoActive ? Infinity : 0 }}
            >
              {demoActive ? '847' : '0'}
            </motion.div>
            <div className="text-white/60 text-sm">Live Count</div>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
          <Grid3x3 size={14} />
          <span>COMPLETE CATALOG</span>
        </div>
        <h1 className="text-white mb-4">Feature Library</h1>
        <p className="text-white/60 text-lg">
          {features.length} features across {categories.length - 1} categories
        </p>
      </motion.div>

      {/* Search & Filter */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
        className="space-y-4"
      >
        {/* Search */}
        <div className="relative">
          <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40" />
          <input
            type="text"
            placeholder="Search features..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder:text-white/40 focus:border-cyan-500/30 focus:outline-none"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded"
            >
              <X size={16} className="text-white/40" />
            </button>
          )}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = selectedCategory === cat.id;
            
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-lg border transition-colors flex items-center gap-2 ${
                  isActive
                    ? 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400'
                    : 'bg-white/5 border-white/10 text-white/60 hover:border-white/20'
                }`}
              >
                <Icon size={16} />
                <span className="text-sm">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <div className="text-white/40 text-sm">
          {filteredFeatures.length} {filteredFeatures.length === 1 ? 'feature' : 'features'}
          {searchQuery && ` matching "${searchQuery}"`}
        </div>
      </motion.div>

      {/* Feature Grid */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="grid md:grid-cols-3 lg:grid-cols-4 gap-4"
      >
        {filteredFeatures.map((feature, index) => {
          const Icon = feature.icon;
          
          return (
            <motion.button
              key={feature.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, delay: index * 0.02 }}
              onClick={() => {
                setSelectedFeature(feature.id);
                setDemoActive(false);
              }}
              className={`group relative bg-gradient-to-br ${feature.color} backdrop-blur-sm border border-white/10 rounded-xl p-4 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all text-left`}
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center mb-3">
                <Icon size={24} className="text-cyan-400" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="text-white mb-1 group-hover:text-cyan-400 transition-colors text-sm">
                {feature.title}
              </h3>

              {/* Category badge */}
              <div className="px-2 py-0.5 bg-white/10 rounded text-white/60 text-xs inline-block">
                {feature.category}
              </div>

              {/* Grid overlay */}
              <div className="absolute inset-0 opacity-5 pointer-events-none" style={{
                backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
                backgroundSize: '20px 20px'
              }} />
            </motion.button>
          );
        })}
      </motion.div>

      {/* Empty state */}
      {filteredFeatures.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-20"
        >
          <Filter size={48} className="text-white/20 mx-auto mb-4" />
          <div className="text-white/60 mb-2">No features found</div>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('all');
            }}
            className="text-cyan-400 text-sm hover:underline"
          >
            Clear filters
          </button>
        </motion.div>
      )}

      {/* Feature Detail Panel */}
      <AnimatePresence>
        {selectedFeatureData && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedFeature(null);
                setDemoActive(false);
              }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-2xl bg-black border-l border-white/10 z-50 overflow-y-auto"
            >
              <div className="p-8">
                {/* Header */}
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`bg-gradient-to-br ${selectedFeatureData.color} border border-cyan-500/30 rounded-lg p-4`}>
                      {(() => {
                        const Icon = selectedFeatureData.icon;
                        return <Icon size={32} className="text-cyan-400" strokeWidth={1.5} />;
                      })()}
                    </div>
                    <div>
                      <div className="px-3 py-1 bg-white/10 rounded text-white/60 text-xs inline-block mb-2">
                        {selectedFeatureData.category}
                      </div>
                      <h2 className="text-white mb-2">{selectedFeatureData.title}</h2>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedFeature(null);
                      setDemoActive(false);
                    }}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X size={24} className="text-white/60" />
                  </button>
                </div>

                {/* Outcome */}
                <div className="mb-8">
                  <div className="text-white/60 text-xs tracking-wider mb-3">OUTCOME</div>
                  <p className="text-white text-lg leading-relaxed">
                    {selectedFeatureData.outcome}
                  </p>
                </div>

                {/* Diagram */}
                <div className="mb-8">
                  <div className="text-white/60 text-xs tracking-wider mb-3">DIAGRAM</div>
                  <div className="bg-white/5 border border-white/10 rounded-xl p-8 flex items-center justify-center">
                    {renderDiagram(selectedFeatureData.diagram)}
                  </div>
                </div>

                {/* Demo */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-white/60 text-xs tracking-wider">INTERACTIVE DEMO</div>
                    <button
                      onClick={() => setDemoActive(!demoActive)}
                      className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 text-cyan-400 rounded text-xs hover:bg-cyan-500/30 transition-colors"
                    >
                      {demoActive ? 'Stop' : 'Start'}
                    </button>
                  </div>
                  {renderDemo(selectedFeatureData.demoType)}
                </div>

                {/* Close button */}
                <button
                  onClick={() => {
                    setSelectedFeature(null);
                    setDemoActive(false);
                  }}
                  className="w-full px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
export default VaultFeatureLibraryPage;
