import { motion } from 'framer-motion';
import { 
  Radio,
  Cpu,
  Mic,
  Camera,
  Layers,
  Video,
  Zap,
  TrendingUp,
  TrendingDown,
  Activity,
  Eye,
  Users,
  Play
} from 'lucide-react';
import { NarrativeTimeline, TimelineNode } from '@/components/narrative/NarrativeTimeline';

export function VaultLiveTournamentsPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-xs tracking-wider mb-6">
          <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
          <span>LIVE BROADCAST</span>
        </div>
        <h1 className="text-white mb-4">Live Tournaments</h1>
        <p className="text-white/60 text-lg max-w-3xl">
          Real-time prediction gameplay broadcast to multiple platforms. Autonomous production 
          pipeline from market data to live stream with AI commentators and auto-director.
        </p>
      </motion.div>

      {/* The Broadcast Pipeline Timeline */}
      <div className="mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="text-red-400 text-xs tracking-wider mb-4">BROADCAST PIPELINE</div>
          <h2 className="text-white mb-4">6 Autonomous Stages</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            From live market data to multi-platform streaming. Zero manual production required.
          </p>
        </motion.div>

        <NarrativeTimeline 
          nodes={createBroadcastNodes()} 
          theme="red"
        />
      </div>

      {/* Streaming Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20"
      >
        <div className="text-center mb-8">
          <div className="text-red-400 text-xs tracking-wider mb-2">BROADCAST METRICS</div>
          <h2 className="text-white mb-2">Production efficiency</h2>
          <p className="text-white/60 text-sm">Autonomous broadcast at scale</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: 'Daily Broadcasts', value: '2', unit: 'shows', desc: '7PM + 9PM EST' },
            { label: 'Concurrent Viewers', value: '~1.5K', unit: 'avg', desc: 'Peak 3.2K' },
            { label: 'Production Cost', value: '$0', unit: '/show', desc: '100% automated' },
            { label: 'Platforms', value: '4', unit: 'live', desc: 'Simultaneous' }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-red-500/10 to-red-600/10 border border-red-500/20 rounded-2xl p-6 text-center"
            >
              <div className="text-white/60 text-xs mb-2">{stat.label}</div>
              <div className="flex items-baseline justify-center gap-1 mb-1">
                <span className="text-white text-3xl">{stat.value}</span>
                <span className="text-red-400 text-sm">{stat.unit}</span>
              </div>
              <div className="text-white/40 text-xs">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Platform Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-red-400 text-xs tracking-wider mb-2">MULTI-PLATFORM</div>
          <h2 className="text-white mb-2">Streaming destinations</h2>
          <p className="text-white/60 text-sm">Single production → 4 platforms simultaneously</p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { platform: 'YouTube', viewers: '850', growth: '+12%', color: 'red' },
            { platform: 'Twitch', viewers: '420', growth: '+8%', color: 'purple' },
            { platform: 'X (Live)', viewers: '180', growth: '+24%', color: 'blue' },
            { platform: 'Facebook', viewers: '95', growth: '+6%', color: 'blue' }
          ].map((item, i) => (
            <motion.div
              key={item.platform}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-gradient-to-br from-${item.color}-900/20 to-${item.color}-800/20 border border-${item.color}-500/30 rounded-xl p-6 text-center`}
            >
              <div className="flex items-center justify-center gap-2 mb-3">
                <div className={`w-2 h-2 rounded-full bg-${item.color}-500 animate-pulse`} />
                <div className="text-white text-sm">{item.platform}</div>
              </div>
              <div className={`text-${item.color}-400 text-2xl mb-1`}>{item.viewers}</div>
              <div className="text-white/40 text-xs mb-2">avg viewers</div>
              <div className={`inline-flex items-center gap-1 px-2 py-1 bg-green-500/10 border border-green-500/20 rounded text-green-400 text-xs`}>
                <TrendingUp size={10} />
                {item.growth}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function createBroadcastNodes(): TimelineNode[] {
  return [
    // STAGE 1: Market Data Feed
    {
      id: 'market-feed',
      label: 'Market Data Feed',
      description: 'Real-time market movements, price changes, volume spikes, and volatility signals',
      icon: Radio,
      metadata: 'STAGE 1 • LIVE INPUT',
      visual: (
        <div className="space-y-3">
          {/* Live data streams */}
          {[
            { ticker: 'TSLA', price: '$271.45', change: '+5.2%', trend: 'up', volume: '2.1M' },
            { ticker: 'NVDA', price: '$489.23', change: '+2.8%', trend: 'up', volume: '1.8M' },
            { ticker: 'AAPL', price: '$182.67', change: '-1.3%', trend: 'down', volume: '950K' },
            { ticker: 'AMD', price: '$118.92', change: '+3.4%', trend: 'up', volume: '1.2M' }
          ].map((stock, i) => (
            <motion.div
              key={stock.ticker}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`bg-gradient-to-r ${
                stock.trend === 'up' 
                  ? 'from-green-900/20 to-green-800/20 border-green-500/30' 
                  : 'from-red-900/20 to-red-800/20 border-red-500/30'
              } border rounded-lg p-3`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {stock.trend === 'up' ? (
                    <TrendingUp size={16} className="text-green-400" />
                  ) : (
                    <TrendingDown size={16} className="text-red-400" />
                  )}
                  <div>
                    <div className="text-white text-sm">{stock.ticker}</div>
                    <div className="text-white/40 text-[10px]">Vol: {stock.volume}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-white text-sm">{stock.price}</div>
                  <div className={stock.trend === 'up' ? 'text-green-400' : 'text-red-400'}>
                    <span className="text-xs">{stock.change}</span>
                  </div>
                </div>
              </div>

              {/* Live indicator */}
              <div className="mt-2 flex items-center gap-2">
                <motion.div
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  className={`w-1.5 h-1.5 rounded-full ${
                    stock.trend === 'up' ? 'bg-green-400' : 'bg-red-400'
                  }`}
                />
                <span className="text-white/40 text-[10px]">LIVE FEED</span>
              </div>
            </motion.div>
          ))}

          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Radio size={14} className="text-red-400" />
              <span className="text-red-400 text-sm">Real-time data stream</span>
            </div>
            <div className="text-white/60 text-xs">Updates every 100ms</div>
          </div>
        </div>
      )
    },

    // STAGE 2: Tournament Engine
    {
      id: 'tournament-engine',
      label: 'Tournament Engine',
      description: 'Processes predictions, calculates points, updates leaderboard positions in real-time',
      icon: Cpu,
      metadata: 'STAGE 2 • GAME LOGIC',
      visual: (
        <div className="space-y-3">
          {/* Processing visualization */}
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <Cpu size={16} className="text-purple-400" />
              <span className="text-white/60 text-xs">LIVE CALCULATIONS</span>
            </div>

            {/* Point calculations */}
            {[
              { player: 'DramaKing', action: 'TSLA +5.2%', points: '+127', accuracy: '94%' },
              { player: 'ChaosTheory', action: 'NVDA +2.8%', points: '+89', accuracy: '91%' },
              { player: 'SpicyTakes', action: 'AAPL -1.3%', points: '+56', accuracy: '87%' }
            ].map((calc, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="bg-black/40 border border-white/10 rounded-lg p-3 mb-2"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="text-white/80 text-xs">{calc.player}</div>
                  <div className="text-purple-400 text-xs">{calc.accuracy}</div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="text-white/60 text-xs">{calc.action}</div>
                  <motion.div
                    initial={{ scale: 1 }}
                    whileInView={{ scale: [1, 1.2, 1] }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.15 + 0.3 }}
                    className="text-green-400 text-sm font-mono"
                  >
                    {calc.points}
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Engine stats */}
          <div className="grid grid-cols-2 gap-2">
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-center">
              <div className="text-purple-400 text-lg mb-1">847</div>
              <div className="text-white/60 text-xs">Active players</div>
            </div>
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3 text-center">
              <div className="text-cyan-400 text-lg mb-1">&lt;50ms</div>
              <div className="text-white/60 text-xs">Calc latency</div>
            </div>
          </div>
        </div>
      )
    },

    // STAGE 3: Avatar Commentators
    {
      id: 'avatar-commentators',
      label: 'Avatar Commentators',
      description: 'AI avatars provide real-time analysis, reaction to plays, player spotlights, and dramatic narrative',
      icon: Mic,
      metadata: 'STAGE 3 • AI VOICES',
      visual: (
        <div className="space-y-3">
          {/* Commentator avatars */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { name: 'Vibe', emoji: '🎯', color: 'cyan', talking: true },
              { name: 'Chaos', emoji: '⚡', color: 'purple', talking: false },
              { name: 'Spice', emoji: '🌶️', color: 'orange', talking: false },
              { name: 'Chill', emoji: '😎', color: 'blue', talking: false }
            ].map((avatar, i) => (
              <motion.div
                key={avatar.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, type: "spring" }}
                className="text-center relative"
              >
                <div className={`w-16 h-16 mx-auto mb-2 rounded-full bg-gradient-to-br from-${avatar.color}-500/20 to-${avatar.color}-600/20 border-2 ${
                  avatar.talking ? `border-${avatar.color}-400` : 'border-white/10'
                } flex items-center justify-center text-2xl relative`}>
                  {avatar.emoji}
                  
                  {/* Talking indicator */}
                  {avatar.talking && (
                    <>
                      <motion.div
                        animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className={`absolute inset-0 rounded-full border-2 border-${avatar.color}-400`}
                      />
                      <motion.div
                        animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }}
                        transition={{ duration: 1, delay: 0.2, repeat: Infinity }}
                        className={`absolute inset-0 rounded-full border-2 border-${avatar.color}-400`}
                      />
                    </>
                  )}
                </div>
                <div className={`text-xs ${avatar.talking ? `text-${avatar.color}-400` : 'text-white/40'}`}>
                  {avatar.name}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Live commentary */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-cyan-900/30 to-cyan-800/30 border border-cyan-500/40 rounded-xl p-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-lg flex-shrink-0">
                🎯
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-cyan-400 text-xs">Vibe</span>
                  <div className="flex gap-0.5">
                    {[1, 2, 3].map((bar) => (
                      <motion.div
                        key={bar}
                        animate={{ scaleY: [0.3, 1, 0.3] }}
                        transition={{ duration: 0.8, delay: bar * 0.1, repeat: Infinity }}
                        className="w-1 h-3 bg-cyan-400 rounded-full origin-bottom"
                      />
                    ))}
                  </div>
                </div>
                <p className="text-white/80 text-sm italic">
                  "DramaKing just nailed another call! That's 94% accuracy today folks. 
                  Absolutely crushing it on TSLA..."
                </p>
              </div>
            </div>
          </motion.div>

          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-center">
            <Mic size={16} className="text-purple-400 mx-auto mb-1" />
            <div className="text-white/60 text-xs">4 AI voices rotating commentary</div>
          </div>
        </div>
      )
    },

    // STAGE 4: Auto Director
    {
      id: 'auto-director',
      label: 'Auto Director',
      description: 'AI selects optimal camera angles: leaderboard view, player focus, dramatic moments, overview shots',
      icon: Camera,
      metadata: 'STAGE 4 • SHOT SELECTION',
      visual: (
        <div className="space-y-3">
          {/* Shot selector */}
          <div className="bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-blue-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Camera size={16} className="text-blue-400" />
              <span className="text-white/60 text-xs">INTELLIGENT SWITCHING</span>
            </div>

            {/* Shot options */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { shot: 'Leaderboard', active: true, reason: 'Top 3 tight race' },
                { shot: 'Player Focus', active: false, reason: 'Hot streak detected' },
                { shot: 'Market View', active: false, reason: 'High volatility' },
                { shot: 'Overview', active: false, reason: 'Tournament start' }
              ].map((option, i) => (
                <motion.div
                  key={option.shot}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`relative rounded-lg p-3 border-2 ${
                    option.active 
                      ? 'bg-blue-500/20 border-blue-400' 
                      : 'bg-black/40 border-white/10'
                  }`}
                >
                  {option.active && (
                    <motion.div
                      animate={{ opacity: [0.5, 1, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute top-2 right-2 w-2 h-2 rounded-full bg-blue-400"
                    />
                  )}
                  <div className={`text-xs mb-1 ${option.active ? 'text-blue-400' : 'text-white/60'}`}>
                    {option.shot}
                  </div>
                  <div className="text-white/40 text-[10px]">{option.reason}</div>
                </motion.div>
              ))}
            </div>

            <div className="mt-3 flex items-center justify-between text-[10px]">
              <span className="text-white/40">Next switch in:</span>
              <motion.span
                key={Math.random()}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-blue-400 font-mono"
              >
                8.3s
              </motion.span>
            </div>
          </div>

          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3 text-center">
            <div className="text-blue-400 text-sm mb-1">AI decision engine</div>
            <div className="text-white/60 text-xs">Analyzes excitement, importance, timing</div>
          </div>
        </div>
      )
    },

    // STAGE 5: Stream Overlays (THE BROADCAST VISUAL)
    {
      id: 'stream-overlays',
      label: 'Stream Overlays',
      description: 'Dynamic broadcast graphics: leaderboard HUD, player stats, point notifications, sponsor branding',
      icon: Layers,
      metadata: 'STAGE 5 • GRAPHICS LAYER',
      visual: <BroadcastOverlayDemo />
    },

    // STAGE 6: Live Stream Output
    {
      id: 'stream-output',
      label: 'Live Stream Output',
      description: 'Simultaneous distribution to YouTube, Twitch, X Live, Facebook. Single pipeline, 4 platforms.',
      icon: Video,
      metadata: 'STAGE 6 • MULTI-PLATFORM',
      visual: (
        <div className="space-y-3">
          {/* Platform outputs */}
          {[
            { platform: 'YouTube', viewers: '850', status: 'streaming', color: 'red', delay: 0 },
            { platform: 'Twitch', viewers: '420', status: 'streaming', color: 'purple', delay: 0.1 },
            { platform: 'X (Live)', viewers: '180', status: 'streaming', color: 'blue', delay: 0.2 },
            { platform: 'Facebook', viewers: '95', status: 'streaming', color: 'blue', delay: 0.3 }
          ].map((output) => (
            <motion.div
              key={output.platform}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: output.delay }}
              className={`flex items-center justify-between bg-gradient-to-r from-${output.color}-900/20 to-${output.color}-800/20 border border-${output.color}-500/30 rounded-lg p-3`}
            >
              <div className="flex items-center gap-3">
                <div className="relative">
                  <Video size={16} className={`text-${output.color}-400`} />
                  <motion.div
                    animate={{ scale: [1, 1.2, 1], opacity: [1, 0, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`absolute -top-1 -right-1 w-2 h-2 rounded-full bg-${output.color}-400`}
                  />
                </div>
                <div>
                  <div className="text-white/80 text-xs">{output.platform}</div>
                  <div className="flex items-center gap-1">
                    <div className={`w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse`} />
                    <span className="text-green-400 text-[10px]">{output.status.toUpperCase()}</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className={`text-${output.color}-400 text-sm`}>{output.viewers}</div>
                <div className="text-white/40 text-[10px]">viewers</div>
              </div>
            </motion.div>
          ))}

          {/* Total stats */}
          <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-500/30 rounded-lg p-4 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Eye size={16} className="text-green-400" />
              <span className="text-white text-sm">Total Audience</span>
            </div>
            <div className="text-green-400 text-2xl mb-1">1,545</div>
            <div className="text-white/60 text-xs">Concurrent viewers across all platforms</div>
          </div>
        </div>
      )
    }
  ];
}

// Broadcast overlay micro visual component
function BroadcastOverlayDemo() {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-black to-gray-900 border border-white/20 rounded-xl overflow-hidden aspect-video">
      {/* Simulated video background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
        <motion.div
          animate={{ 
            backgroundPosition: ['0% 0%', '100% 100%'],
          }}
          transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle at 50% 50%, #06b6d4 0%, transparent 50%)',
            backgroundSize: '200% 200%'
          }}
        />
      </div>

      {/* TOP BAR: Tournament info */}
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/90 via-black/80 to-transparent p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-500/20 border border-red-500/40 rounded-full">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-400 text-xs">LIVE</span>
            </div>
            <div className="text-white text-sm">Daily Tournament</div>
          </div>
          <div className="flex items-center gap-2 text-white/60 text-xs">
            <Users size={12} />
            <span>847 playing</span>
          </div>
        </div>
      </div>

      {/* LEFT SIDE: Leaderboard */}
      <motion.div
        initial={{ x: -20, opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        className="absolute left-4 top-20 w-56 bg-black/80 backdrop-blur-md border border-white/20 rounded-xl p-3"
      >
        <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
          <Activity size={12} className="text-cyan-400" />
          <span className="text-white/80 text-xs">TOP 5 LEADERBOARD</span>
        </div>
        
        {[
          { rank: 1, user: 'DramaKing', points: '2,847', avatar: '👑' },
          { rank: 2, user: 'ChaosTheory', points: '2,791', avatar: '⚡' },
          { rank: 3, user: 'SpicyTakes', points: '2,603', avatar: '🌶️' },
          { rank: 4, user: 'TeaSpiller', points: '2,459', avatar: '☕' },
          { rank: 5, user: 'VibeCheck', points: '2,312', avatar: '✨' }
        ].map((player, i) => (
          <motion.div
            key={player.rank}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 + i * 0.05 }}
            className="flex items-center justify-between py-1.5"
          >
            <div className="flex items-center gap-2">
              <span className="text-white/40 text-xs w-4">#{player.rank}</span>
              <span className="text-sm">{player.avatar}</span>
              <span className="text-white/80 text-xs">{player.user}</span>
            </div>
            <span className="text-cyan-400 text-xs font-mono">{player.points}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* CENTER: Point notification */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.5, type: "spring" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
      >
        <div className="px-6 py-3 bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-2xl shadow-green-500/50 border-2 border-green-400/50">
          <div className="text-center">
            <div className="text-white text-xs mb-1">DramaKing</div>
            <div className="text-white text-2xl font-mono">+127</div>
            <div className="text-white/80 text-xs">Perfect prediction!</div>
          </div>
        </div>
        
        {/* Burst effect */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            whileInView={{ 
              scale: [0, 1.5, 0],
              opacity: [0, 0.6, 0],
              x: Math.cos((i / 6) * Math.PI * 2) * 40,
              y: Math.sin((i / 6) * Math.PI * 2) * 40,
            }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.6 }}
            className="absolute top-1/2 left-1/2 w-2 h-2 rounded-full bg-green-400"
          />
        ))}
      </motion.div>

      {/* BOTTOM RIGHT: Commentator */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 bg-black/80 backdrop-blur-md border border-cyan-500/40 rounded-full"
      >
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40 flex items-center justify-center text-sm">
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
      </motion.div>

      {/* BOTTOM LEFT: Sponsor logo placeholder */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        whileInView={{ y: 0, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="absolute bottom-4 left-4 px-3 py-1.5 bg-white/10 backdrop-blur-md border border-white/20 rounded text-white/60 text-xs"
      >
        SPONSOR LOGO
      </motion.div>
    </div>
  );
}
export default VaultLiveTournamentsPage;
