import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { 
  User,
  CreditCard,
  BadgeCheck,
  Shield,
  ShoppingBag,
  Sparkles,
  Palette,
  TrendingUp,
  Gift,
  Store,
  Shirt,
  Coffee,
  Laptop,
  Phone,
  X,
  Check,
  Zap
} from 'lucide-react';

interface FeatureTile {
  id: string;
  title: string;
  icon: any;
  color: string;
  description: string;
  details: string;
}

const featureTiles: FeatureTile[] = [
  {
    id: 'avatar-vectorization',
    title: 'Avatar Vectorization',
    icon: Palette,
    color: 'from-purple-500/20 to-purple-600/20',
    description: 'AI transforms photos into branded vector art',
    details: 'Upload any photo and our AI converts it into a clean vector avatar with Dayrade branding overlay. Optimized for merch printing and digital identity across the platform.'
  },
  {
    id: 'player-card',
    title: 'Player Card Identity',
    icon: CreditCard,
    color: 'from-blue-500/20 to-blue-600/20',
    description: 'Personalized profile with stats and achievements',
    details: 'Your player card displays username, avatar, division rank, tournament wins, and referral stats. Shareable link generates unique attribution for viral growth.'
  },
  {
    id: 'verified-badges',
    title: 'Verified Badges',
    icon: BadgeCheck,
    color: 'from-cyan-500/20 to-cyan-600/20',
    description: 'Tier-based status symbols',
    details: 'Verified badge unlocks at identity verification. Higher tiers earn unique badges, point multipliers, and exclusive perks. Visual status progression.'
  },
  {
    id: 'division-insignia',
    title: 'Division Insignia',
    icon: Shield,
    color: 'from-green-500/20 to-green-600/20',
    description: 'Tournament rank visual hierarchy',
    details: 'Three divisions (Raider, Crusader, Elevator) with distinct insignia. Displayed on player card, profile, and merch. Aspirational progression system.'
  },
  {
    id: 'merch-generation',
    title: 'Merch Generation',
    icon: ShoppingBag,
    color: 'from-yellow-500/20 to-yellow-600/20',
    description: 'AI-powered personal merch shop',
    details: 'One-click generates branded merch mockups using your vectorized avatar. Automatically publishes print-on-demand shop with t-shirts, hoodies, mugs, stickers.'
  },
  {
    id: 'points-per-sale',
    title: 'Points Per Sale',
    icon: TrendingUp,
    color: 'from-orange-500/20 to-orange-600/20',
    description: 'Earn rewards from your merch sales',
    details: 'Items sold at cost (Dayrade takes $0 margin). Creators earn 50-100 points per item sold. Incentivizes promotion of personal shop, drives engagement.'
  },
  {
    id: 'premium-redemption',
    title: 'Premium Item Redemption',
    icon: Gift,
    color: 'from-pink-500/20 to-pink-600/20',
    description: 'Redeem points for exclusive merch',
    details: 'Spend accumulated points to unlock premium items: limited edition designs, championship hoodies, verified-only exclusives. Creates aspirational goals.'
  },
  {
    id: 'pod-integration',
    title: 'Print-on-Demand Integration',
    icon: Store,
    color: 'from-red-500/20 to-red-600/20',
    description: 'Zero inventory, automated fulfillment',
    details: 'Integrated with Printful/Printify for automatic order fulfillment. No inventory costs, no shipping logistics. Dayrade handles tech, POD handles production.'
  }
];

const identityStack = [
  { id: 'avatar', label: 'Avatar', icon: User, description: 'Vectorized profile image' },
  { id: 'card', label: 'Player Card', icon: CreditCard, description: 'Stats & achievements' },
  { id: 'verified', label: 'Verified Badge', icon: BadgeCheck, description: 'Identity confirmation' },
  { id: 'division', label: 'Division Insignia', icon: Shield, description: 'Tournament rank' },
  { id: 'merch', label: 'Merch Shop', icon: ShoppingBag, description: 'Personal storefront' }
];

const mockMerchItems = [
  { id: 1, name: 'T-Shirt', icon: Shirt, points: 75, price: '$22' },
  { id: 2, name: 'Hoodie', icon: Shirt, points: 100, price: '$48' },
  { id: 3, name: 'Mug', icon: Coffee, points: 50, price: '$14' },
  { id: 4, name: 'Laptop Sticker', icon: Laptop, points: 50, price: '$5' },
  { id: 5, name: 'Phone Case', icon: Phone, points: 65, price: '$18' }
];

export function VaultIdentityMerchPage() {
  const [selectedFeature, setSelectedFeature] = useState<string | null>(null);
  const [showVectorizationDemo, setShowVectorizationDemo] = useState(false);
  const [vectorStep, setVectorStep] = useState<'before' | 'after'>('before');

  const selectedTile = featureTiles.find(tile => tile.id === selectedFeature);

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs tracking-wider mb-6">
          <Sparkles size={14} />
          <span>IDENTITY & MONETIZATION</span>
        </div>
        <h1 className="text-white mb-4">Identity & Merch</h1>
        <p className="text-white/60 text-lg">
          From avatar to storefront—turn your identity into earned value.
        </p>
      </motion.div>

      {/* Identity Stack Hero */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gradient-to-br from-purple-500/10 to-pink-600/10 border border-purple-500/20 rounded-2xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-purple-400 text-xs tracking-wider mb-2">IDENTITY PROGRESSION</div>
          <h2 className="text-white mb-2">5-Layer Stack</h2>
          <p className="text-white/60 text-sm">Build your brand from avatar to merchandise empire</p>
        </div>

        {/* Vertical Stack */}
        <div className="max-w-2xl mx-auto space-y-3">
          {identityStack.map((layer, index) => {
            const Icon = layer.icon;
            
            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="relative"
              >
                <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6 hover:border-purple-500/40 transition-colors">
                  <div className="flex items-center gap-4">
                    {/* Layer number */}
                    <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-purple-400 text-xl">{index + 1}</span>
                    </div>

                    {/* Icon */}
                    <div className="p-3 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                      <Icon size={24} className="text-purple-400" strokeWidth={1.5} />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h3 className="text-white mb-1">{layer.label}</h3>
                      <p className="text-white/60 text-sm">{layer.description}</p>
                    </div>

                    {/* Status */}
                    <div className="px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-purple-400 text-xs">
                      Active
                    </div>
                  </div>
                </div>

                {/* Connector */}
                {index < identityStack.length - 1 && (
                  <div className="absolute left-[52px] -bottom-3 w-0.5 h-6 bg-gradient-to-b from-purple-500/30 to-transparent" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mt-12 pt-8 border-t border-white/10">
          <div className="text-center">
            <div className="text-purple-400 text-2xl mb-1">5</div>
            <div className="text-white/60 text-xs">Identity layers</div>
          </div>
          <div className="text-center">
            <div className="text-purple-400 text-2xl mb-1">$0</div>
            <div className="text-white/60 text-xs">Platform margin</div>
          </div>
          <div className="text-center">
            <div className="text-purple-400 text-2xl mb-1">100%</div>
            <div className="text-white/60 text-xs">Creator value capture</div>
          </div>
        </div>
      </motion.div>

      {/* Avatar Vectorization Demo */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-6"
      >
        <div>
          <div className="text-purple-400 text-xs tracking-wider mb-2">AVATAR TRANSFORMATION</div>
          <h2 className="text-white mb-2">AI Vectorization</h2>
          <p className="text-white/60 text-sm">Photo → branded vector art optimized for merch</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/5 border border-white/10 rounded-xl overflow-hidden"
          >
            <div className="px-4 py-3 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <span className="text-white text-sm">Original Photo</span>
              <span className="px-2 py-1 bg-red-500/20 border border-red-500/30 rounded text-red-400 text-xs">
                Not optimized
              </span>
            </div>
            <div className="aspect-square bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
              {/* Mock photo representation */}
              <div className="w-48 h-48 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full border-4 border-white/20 flex items-center justify-center">
                <User size={80} className="text-white/40" />
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white/60 text-xs">
                <div>• Raster format (.jpg)</div>
                <div>• Low resolution</div>
                <div>• No branding</div>
              </div>
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/5 border border-purple-500/30 rounded-xl overflow-hidden"
          >
            <div className="px-4 py-3 bg-purple-500/10 border-b border-purple-500/20 flex items-center justify-between">
              <span className="text-white text-sm">Vectorized Avatar</span>
              <span className="px-2 py-1 bg-green-500/20 border border-green-500/30 rounded text-green-400 text-xs flex items-center gap-1">
                <Sparkles size={12} />
                AI Enhanced
              </span>
            </div>
            <div className="aspect-square bg-gradient-to-br from-purple-900/40 to-pink-900/40 flex items-center justify-center relative">
              {/* Mock vectorized avatar */}
              <div className="relative">
                <div className="w-48 h-48 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-4 border-cyan-400 flex items-center justify-center">
                  <User size={80} className="text-white" strokeWidth={2} />
                </div>
                {/* Dayrade branding overlay */}
                <div className="absolute -bottom-2 -right-2 w-16 h-16 bg-black border-2 border-cyan-400 rounded-full flex items-center justify-center">
                  <Zap size={24} className="text-cyan-400" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 text-white/80 text-xs">
                <div>• Vector format (.svg)</div>
                <div>• Infinite scaling</div>
                <div>• Dayrade branding</div>
              </div>
            </div>
          </motion.div>
        </div>

        <button
          onClick={() => setShowVectorizationDemo(true)}
          className="w-full px-6 py-3 bg-purple-500/20 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors"
        >
          View Interactive Demo
        </button>
      </motion.div>

      {/* Merch Grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="space-y-6"
      >
        <div>
          <div className="text-purple-400 text-xs tracking-wider mb-2">PERSONAL STOREFRONT</div>
          <h2 className="text-white mb-2">Merch Catalog</h2>
          <p className="text-white/60 text-sm">AI-generated mockups with your branded avatar</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {mockMerchItems.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.7 + index * 0.05 }}
                className="group relative bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-purple-500/30 transition-colors"
              >
                {/* Product mockup */}
                <div className="aspect-square bg-gradient-to-br from-purple-500/10 to-pink-500/10 flex items-center justify-center relative">
                  <Icon size={48} className="text-purple-400/60" strokeWidth={1.5} />
                  {/* Avatar overlay */}
                  <div className="absolute top-2 right-2 w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border border-cyan-400 flex items-center justify-center">
                    <User size={16} className="text-white" strokeWidth={2} />
                  </div>
                </div>

                {/* Product info */}
                <div className="p-3 border-t border-white/10">
                  <div className="text-white text-sm mb-1">{item.name}</div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/60 text-xs">{item.price}</span>
                    <span className="text-purple-400 text-xs">+{item.points} pts</span>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-purple-500/0 group-hover:bg-purple-500/10 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="px-3 py-1.5 bg-purple-500/20 border border-purple-500/30 rounded-lg text-purple-400 text-xs">
                    Preview
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Shop stats */}
        <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 rounded-xl p-6">
          <div className="grid md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-purple-400 text-2xl mb-1">$0</div>
              <div className="text-white/60 text-xs">Platform margin</div>
            </div>
            <div>
              <div className="text-purple-400 text-2xl mb-1">50-100</div>
              <div className="text-white/60 text-xs">Points per sale</div>
            </div>
            <div>
              <div className="text-purple-400 text-2xl mb-1">1-click</div>
              <div className="text-white/60 text-xs">Shop generation</div>
            </div>
            <div>
              <div className="text-purple-400 text-2xl mb-1">Auto</div>
              <div className="text-white/60 text-xs">Fulfillment</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Feature Tiles */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="space-y-6"
      >
        <div>
          <div className="text-purple-400 text-xs tracking-wider mb-2">IDENTITY FEATURES</div>
          <h2 className="text-white mb-2">Complete System</h2>
          <p className="text-white/60 text-sm">Avatar to storefront in one integrated platform</p>
        </div>

        <div className="grid md:grid-cols-4 gap-4">
          {featureTiles.map((tile, index) => {
            const Icon = tile.icon;

            return (
              <motion.button
                key={tile.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: 0.9 + index * 0.05 }}
                onClick={() => setSelectedFeature(tile.id)}
                className={`group relative bg-gradient-to-br ${tile.color} backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-500/30 hover:bg-white/[0.07] transition-all text-left overflow-hidden`}
              >
                <div className="bg-cyan-500/20 border border-cyan-500/30 rounded-lg p-3 inline-flex mb-4">
                  <Icon size={24} className="text-cyan-400" strokeWidth={1.5} />
                </div>

                <h3 className="text-white mb-2 group-hover:text-cyan-400 transition-colors">
                  {tile.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {tile.description}
                </p>

                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: 'linear-gradient(rgba(6, 182, 212, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(6, 182, 212, 0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }} />
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Vectorization Demo Modal */}
      <AnimatePresence>
        {showVectorizationDemo && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowVectorizationDemo(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl bg-black border border-white/10 rounded-2xl z-50 overflow-hidden"
            >
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-purple-500/20 border border-purple-500/30 rounded-lg">
                    <Palette size={20} className="text-purple-400" />
                  </div>
                  <div>
                    <div className="text-white">Avatar Vectorization</div>
                    <div className="text-white/40 text-xs">AI-powered transformation</div>
                  </div>
                </div>
                <button
                  onClick={() => setShowVectorizationDemo(false)}
                  className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                >
                  <X size={20} className="text-white/60" />
                </button>
              </div>

              <div className="p-8">
                {/* Toggle */}
                <div className="flex gap-2 mb-6">
                  <button
                    onClick={() => setVectorStep('before')}
                    className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                      vectorStep === 'before'
                        ? 'bg-purple-500/20 border border-purple-500/30 text-white'
                        : 'bg-white/5 border border-white/10 text-white/60'
                    }`}
                  >
                    Original Photo
                  </button>
                  <button
                    onClick={() => setVectorStep('after')}
                    className={`flex-1 px-4 py-2 rounded-lg transition-colors ${
                      vectorStep === 'after'
                        ? 'bg-purple-500/20 border border-purple-500/30 text-white'
                        : 'bg-white/5 border border-white/10 text-white/60'
                    }`}
                  >
                    Vectorized
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  {vectorStep === 'before' ? (
                    <motion.div
                      key="before"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="aspect-video bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl flex items-center justify-center relative overflow-hidden">
                        <div className="w-64 h-64 bg-gradient-to-br from-blue-500/30 to-purple-500/30 rounded-full border-8 border-white/20 flex items-center justify-center">
                          <User size={120} className="text-white/40" strokeWidth={1} />
                        </div>
                        <div className="absolute top-4 left-4 px-3 py-1 bg-red-500/20 border border-red-500/30 rounded-full text-red-400 text-xs">
                          Raster Format
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <div className="text-white/40 text-xs mb-1">Format</div>
                          <div className="text-white">.jpg / .png</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <div className="text-white/40 text-xs mb-1">Resolution</div>
                          <div className="text-white">Fixed</div>
                        </div>
                        <div className="bg-white/5 rounded-lg p-3 text-center">
                          <div className="text-white/40 text-xs mb-1">Branding</div>
                          <div className="text-red-400">None</div>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="after"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      <div className="aspect-video bg-gradient-to-br from-purple-900/40 to-pink-900/40 rounded-xl flex items-center justify-center relative overflow-hidden">
                        {/* Grid background */}
                        <div className="absolute inset-0 opacity-10" style={{
                          backgroundImage: 'linear-gradient(rgba(139, 92, 246, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(139, 92, 246, 0.3) 1px, transparent 1px)',
                          backgroundSize: '20px 20px'
                        }} />
                        
                        <div className="relative">
                          <div className="w-64 h-64 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full border-8 border-cyan-400 flex items-center justify-center shadow-2xl shadow-purple-500/50">
                            <User size={120} className="text-white" strokeWidth={2.5} />
                          </div>
                          {/* Dayrade branding badge */}
                          <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-black border-4 border-cyan-400 rounded-full flex items-center justify-center shadow-xl">
                            <Zap size={32} className="text-cyan-400" strokeWidth={2} />
                          </div>
                        </div>
                        <div className="absolute top-4 left-4 px-3 py-1 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-xs flex items-center gap-1">
                          <Sparkles size={12} />
                          Vector Format
                        </div>
                      </div>
                      <div className="grid grid-cols-3 gap-3 text-sm">
                        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-center">
                          <div className="text-purple-400 text-xs mb-1">Format</div>
                          <div className="text-white">.svg</div>
                        </div>
                        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-center">
                          <div className="text-purple-400 text-xs mb-1">Resolution</div>
                          <div className="text-white">Infinite</div>
                        </div>
                        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 text-center">
                          <div className="text-purple-400 text-xs mb-1">Branding</div>
                          <div className="text-green-400">Dayrade</div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-4 mb-4">
                    <div className="flex items-start gap-3">
                      <Sparkles size={20} className="text-purple-400 flex-shrink-0 mt-0.5" />
                      <div className="flex-1 text-sm">
                        <div className="text-white mb-1">AI Processing</div>
                        <div className="text-white/60 text-xs">
                          Our AI automatically converts your photo to vector format, applies Dayrade branding overlay, and optimizes for both digital display and merch printing.
                        </div>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => setShowVectorizationDemo(false)}
                    className="w-full px-6 py-3 bg-purple-500/20 border border-purple-500/30 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors"
                  >
                    Close Demo
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Side Panel for Feature Details */}
      <AnimatePresence>
        {selectedTile && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedFeature(null)}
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
                <div className="flex items-start justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div className={`bg-gradient-to-br ${selectedTile.color} border border-cyan-500/30 rounded-lg p-4`}>
                      {(() => {
                        const Icon = selectedTile.icon;
                        return <Icon size={32} className="text-cyan-400" strokeWidth={1.5} />;
                      })()}
                    </div>
                    <div>
                      <h2 className="text-white mb-2">{selectedTile.title}</h2>
                      <p className="text-cyan-400">{selectedTile.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="p-2 hover:bg-white/10 rounded-lg transition-colors"
                  >
                    <X size={24} className="text-white/60" />
                  </button>
                </div>

                <div className="space-y-6">
                  <div>
                    <div className="text-white/60 text-xs tracking-wider mb-3">FEATURE DETAILS</div>
                    <p className="text-white/80 leading-relaxed">
                      {selectedTile.details}
                    </p>
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-xl p-6">
                    <div className="text-white/60 text-xs tracking-wider mb-3">KEY BENEFITS</div>
                    <div className="space-y-3 text-sm">
                      <div className="flex items-start gap-2">
                        <Check size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white/80">Zero platform margin on sales</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Check size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white/80">Points earned per item sold</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Check size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white/80">Automated fulfillment via POD</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <Check size={16} className="text-green-400 flex-shrink-0 mt-0.5" />
                        <span className="text-white/80">Creator keeps 100% of value</span>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => setSelectedFeature(null)}
                    className="w-full px-6 py-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-lg hover:bg-cyan-500/20 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
export default VaultIdentityMerchPage;
