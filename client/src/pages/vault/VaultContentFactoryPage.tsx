import { motion } from 'framer-motion';
import { 
  Download, 
  TrendingUp, 
  FileText, 
  Mic, 
  Layers, 
  Eye,
  Video,
  Scissors,
  Type,
  Grid3x3,
  Sparkles,
  CheckCircle2,
  Search,
  Cpu,
  Radio,
  Tag
} from 'lucide-react';
import { NarrativeTimeline, TimelineNode } from '@/components/narrative/NarrativeTimeline';
import { FilmStrip, FilmFrame } from '@/components/narrative/FilmStrip';
import { MarketDaySchedule } from '@/components/MarketDaySchedule';

export function VaultContentFactoryPage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
          <Sparkles size={14} />
          <span>AUTONOMOUS PRODUCTION</span>
        </div>
        <h1 className="text-white mb-4">Content Factory</h1>
        <p className="text-white/60 text-lg max-w-3xl">
          The complete autonomous pipeline from raw market signals to formatted clips ready for distribution. 
          8 stages, zero staff, runs continuously during market hours.
        </p>
      </motion.div>

      {/* The Timeline Pipeline */}
      <div className="mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="text-cyan-400 text-xs tracking-wider mb-4">PRODUCTION PIPELINE</div>
          <h2 className="text-white mb-4">8 Autonomous Stages</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Watch raw signals transform into viral clips. Each stage runs automatically with AI-first workflows.
          </p>
        </motion.div>

        <NarrativeTimeline 
          nodes={createContentFactoryNodes()} 
          theme="cyan"
        />
      </div>

      {/* Output Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20"
      >
        <div className="text-center mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-2">DAILY OUTPUT</div>
          <h2 className="text-white mb-2">Production at scale</h2>
          <p className="text-white/60 text-sm">Every market day produces this volume autonomously</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { label: 'Full Episodes', value: '1', unit: '/day', desc: '6.5hr broadcast' },
            { label: 'Viral Clips', value: '~25', unit: '/day', desc: '30-90 sec each' },
            { label: 'Platform Posts', value: '~40', unit: '/day', desc: '8+ platforms' },
            { label: 'Total Processing', value: '<15', unit: 'min', desc: 'End-to-end' }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/20 rounded-2xl p-8 text-center"
            >
              <div className="text-white/60 text-sm mb-3">{stat.label}</div>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-white text-4xl">{stat.value}</span>
                <span className="text-cyan-400 text-lg">{stat.unit}</span>
              </div>
              <div className="text-white/40 text-sm">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Cost Comparison */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-2">COST EFFICIENCY</div>
          <h2 className="text-white mb-2">Traditional vs. Dayrade</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Traditional Team */}
          <div className="space-y-4">
            <div className="text-white/60 text-sm mb-4">Traditional Media Team</div>
            {[
              { role: 'Researchers', count: '3', cost: '$180K/yr' },
              { role: 'Writers', count: '2', cost: '$140K/yr' },
              { role: 'Producers', count: '2', cost: '$160K/yr' },
              { role: 'Editors', count: '3', cost: '$210K/yr' },
              { role: 'Social Media', count: '2', cost: '$120K/yr' }
            ].map((item, i) => (
              <motion.div
                key={item.role}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between bg-white/5 border border-red-500/20 rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <span className="text-white/80 text-sm">{item.role}</span>
                  <span className="text-white/40 text-xs">×{item.count}</span>
                </div>
                <span className="text-red-400 text-sm">{item.cost}</span>
              </motion.div>
            ))}
            <div className="pt-4 border-t border-white/10 flex justify-between items-center">
              <span className="text-white">Total Annual</span>
              <span className="text-red-400 text-xl">$810K/yr</span>
            </div>
          </div>

          {/* Dayrade V2 */}
          <div className="space-y-4">
            <div className="text-white/60 text-sm mb-4">Dayrade V2 Factory</div>
            {[
              { item: 'GPT-4 API', cost: '$3K/yr' },
              { item: 'ElevenLabs Voice', cost: '$1.2K/yr' },
              { item: 'Video Processing', cost: '$8K/yr' },
              { item: 'Storage & CDN', cost: '$4K/yr' },
              { item: 'Platform APIs', cost: '$2K/yr' }
            ].map((item, i) => (
              <motion.div
                key={item.item}
                initial={{ opacity: 0, x: 10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center justify-between bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-3"
              >
                <span className="text-white/80 text-sm">{item.item}</span>
                <span className="text-cyan-400 text-sm">{item.cost}</span>
              </motion.div>
            ))}
            <div className="pt-4 border-t border-cyan-500/20 flex justify-between items-center">
              <span className="text-white">Total Annual</span>
              <span className="text-cyan-400 text-xl">~$18K/yr</span>
            </div>
            <div className="mt-4 p-4 bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/30 rounded-xl text-center">
              <div className="text-cyan-400 text-2xl mb-1">97.8%</div>
              <div className="text-white/60 text-xs">Cost Reduction</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Market Day Schedule */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-2">MARKET DAY OUTPUT</div>
          <h2 className="text-white mb-2">Multi-format production schedule</h2>
          <p className="text-white/60 text-sm">5 content products running on market hours</p>
        </div>
        
        <MarketDaySchedule />
      </motion.div>
    </div>
  );
}

function createContentFactoryNodes(): TimelineNode[] {
  // Sample frames for different stages
  const fullEpisodeFrames: FilmFrame[] = [
    {
      id: 'frame-1',
      timestamp: '09:30',
      label: 'Market Open',
      thumbnailGradient: 'bg-gradient-to-br from-green-900/40 to-cyan-900/40'
    },
    {
      id: 'frame-2',
      timestamp: '10:15',
      label: 'TSLA Move',
      thumbnailGradient: 'bg-gradient-to-br from-purple-900/40 to-pink-900/40'
    },
    {
      id: 'frame-3',
      timestamp: '11:42',
      label: 'Fed News',
      isHighlight: true,
      thumbnailGradient: 'bg-gradient-to-br from-red-900/40 to-orange-900/40',
      metadata: { viewers: '5.1K', engagement: '78K views' }
    },
    {
      id: 'frame-4',
      timestamp: '14:20',
      label: 'Earnings',
      thumbnailGradient: 'bg-gradient-to-br from-blue-900/40 to-purple-900/40'
    },
    {
      id: 'frame-5',
      timestamp: '15:45',
      label: 'Power Hour',
      isHighlight: true,
      thumbnailGradient: 'bg-gradient-to-br from-green-900/40 to-emerald-900/40',
      metadata: { viewers: '3.2K', engagement: '42K views' }
    },
    {
      id: 'frame-6',
      timestamp: '16:00',
      label: 'Close',
      thumbnailGradient: 'bg-gradient-to-br from-gray-900/40 to-slate-900/40'
    }
  ];

  const highlightFrames = fullEpisodeFrames.filter(f => f.isHighlight);

  return [
    // STAGE 1: Ingest Sources
    {
      id: 'ingest',
      label: 'Ingest Sources',
      description: 'Real-time monitoring of 50+ sources including Reddit, Twitter/X, Discord, YouTube, news APIs, and market data feeds',
      icon: Download,
      metadata: 'STAGE 1 • REAL-TIME',
      visual: (
        <div className="space-y-3">
          {[
            { source: 'Reddit WSB', volume: '12K posts/day', latency: '<10s', status: 'active' },
            { source: 'Twitter Finance', volume: '50K tweets/hr', latency: '<5s', status: 'active' },
            { source: 'Discord Servers', volume: '8K msgs/hr', latency: '<15s', status: 'active' },
            { source: 'YouTube Finance', volume: '200 videos/hr', latency: '<30s', status: 'active' }
          ].map((item, i) => (
            <motion.div
              key={item.source}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/40 border border-white/10 rounded-lg p-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                  <span className="text-white/80 text-sm">{item.source}</span>
                </div>
                <CheckCircle2 size={14} className="text-green-400" />
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-cyan-400">{item.volume}</span>
                <span className="text-white/40">Latency: {item.latency}</span>
              </div>
            </motion.div>
          ))}
        </div>
      )
    },

    // STAGE 2: Detect Themes and Tickers
    {
      id: 'detect-themes',
      label: 'Detect Themes & Tickers',
      description: 'NLP models extract trending themes, ticker mentions, sentiment shifts, and viral potential from raw signal data',
      icon: TrendingUp,
      metadata: 'STAGE 2 • <30 SEC',
      visual: (
        <div className="space-y-3">
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-xl p-4">
            <div className="text-white/60 text-xs mb-3">Detected Themes</div>
            <div className="space-y-2">
              {[
                { theme: 'Fed Rate Decision', strength: 95, trending: true },
                { theme: 'TSLA Earnings Beat', strength: 87, trending: true },
                { theme: 'Tech Sector Rally', strength: 72, trending: false }
              ].map((item, i) => (
                <motion.div
                  key={item.theme}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-white/80 text-sm">{item.theme}</span>
                      {item.trending && (
                        <TrendingUp size={12} className="text-cyan-400" />
                      )}
                    </div>
                    <span className="text-cyan-400 text-xs">{item.strength}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.strength}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-purple-500"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {['TSLA', 'NVDA', 'SPY', 'AAPL'].map((ticker, i) => (
              <motion.div
                key={ticker}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.05 }}
                className="bg-black/40 border border-cyan-500/30 rounded-lg p-2 text-center"
              >
                <Tag size={12} className="text-cyan-400 mx-auto mb-1" />
                <div className="text-white text-xs">{ticker}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },

    // STAGE 3: Generate Script
    {
      id: 'generate-script',
      label: 'Generate Script',
      description: 'GPT-4 transforms themes into structured scripts with dramatic pacing, multiple perspectives, and 4 AI avatar personalities',
      icon: FileText,
      metadata: 'STAGE 3 • <2 MIN',
      visual: (
        <div className="space-y-3">
          <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Cpu size={16} className="text-cyan-400" />
              <span className="text-white/60 text-xs">GPT-4 Script Generation</span>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.5 }}
                    className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400"
                  />
                </div>
                <span className="text-cyan-400 text-xs">100%</span>
              </div>

              <div className="bg-black/40 border border-white/10 rounded-lg p-3 space-y-2">
                <div className="text-white/40 text-[10px] tracking-wider">SCRIPT EXCERPT</div>
                {[
                  { avatar: 'Bull', line: 'TSLA breaking key resistance on massive volume...' },
                  { avatar: 'Bear', line: 'But look at the RSI - we\'re seriously overbought here.' },
                  { avatar: 'Tech', line: 'The technicals are screaming breakout pattern.' }
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -5 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="text-xs"
                  >
                    <span className="text-cyan-400">{item.avatar}:</span>{' '}
                    <span className="text-white/60 italic">"{item.line}"</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {['Bull', 'Bear', 'Tech', 'Macro'].map((role, i) => (
              <motion.div
                key={role}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 + i * 0.05 }}
                className="bg-gradient-to-br from-cyan-500/10 to-cyan-600/10 border border-cyan-500/30 rounded-lg p-2 text-center"
              >
                <div className="w-6 h-6 mx-auto mb-1 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40" />
                <div className="text-white/60 text-[10px]">{role}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },

    // STAGE 4: Generate Voices
    {
      id: 'generate-voices',
      label: 'Generate Voices',
      description: 'ElevenLabs synthesizes natural conversation between 4 distinct AI personalities with unique voice characteristics',
      icon: Mic,
      metadata: 'STAGE 4 • <3 MIN',
      visual: (
        <div className="space-y-3">
          {[
            { avatar: 'Bull Alex', voice: 'Deep, confident, optimistic', waveform: 85 },
            { avatar: 'Bear Morgan', voice: 'Analytical, skeptical, measured', waveform: 72 },
            { avatar: 'Tech Riley', voice: 'Quick, energetic, technical', waveform: 91 },
            { avatar: 'Macro Jordan', voice: 'Calm, authoritative, macro-focused', waveform: 68 }
          ].map((item, i) => (
            <motion.div
              key={item.avatar}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/40 border border-white/10 rounded-lg p-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40 flex items-center justify-center">
                    <Mic size={14} className="text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white/80 text-sm">{item.avatar}</div>
                    <div className="text-white/40 text-xs">{item.voice}</div>
                  </div>
                </div>
                <Radio size={14} className="text-cyan-400" />
              </div>
              
              {/* Simulated waveform */}
              <div className="flex items-center gap-0.5 h-8">
                {Array.from({ length: 40 }).map((_, idx) => {
                  const height = Math.sin(idx * 0.3) * item.waveform + 20;
                  return (
                    <motion.div
                      key={idx}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${height}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 + idx * 0.01 }}
                      className="flex-1 bg-gradient-to-t from-cyan-500 to-cyan-400 rounded-full"
                    />
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      )
    },

    // STAGE 5: Assemble Episode
    {
      id: 'assemble-episode',
      label: 'Assemble Episode',
      description: 'Automated video editor combines voiceover, b-roll footage, graphics, transitions, and pacing into cohesive 6.5hr broadcast',
      icon: Layers,
      metadata: 'STAGE 5 • <5 MIN',
      visual: (
        <FilmStrip
          variant="full"
          frames={fullEpisodeFrames}
          episodeTitle="Market Day Broadcast"
          duration="6.5 hours"
          theme="cyan"
          showScanLine={true}
        />
      )
    },

    // STAGE 6: Extract Highlights
    {
      id: 'extract-highlights',
      label: 'Extract Highlights',
      description: 'AI analyzes full episode to identify peak moments with high engagement potential based on emotion, pacing, and narrative arc',
      icon: Eye,
      metadata: 'STAGE 6 • <2 MIN',
      visual: (
        <FilmStrip
          variant="highlights"
          frames={fullEpisodeFrames}
          episodeTitle="Key Moments Detected"
          duration="2 highlights identified"
          theme="purple"
          showPulse={true}
        />
      )
    },

    // STAGE 7: Render Shorts
    {
      id: 'render-shorts',
      label: 'Render Shorts',
      description: 'Extract 30-90 second viral clips with optimized framing, auto-crop to speaker, and dynamic pacing for maximum retention',
      icon: Scissors,
      metadata: 'STAGE 7 • <3 MIN',
      visual: (
        <FilmStrip
          variant="clips"
          frames={highlightFrames}
          episodeTitle="Extracted Clips"
          duration={`${highlightFrames.length} clips ready`}
          theme="cyan"
          showPopOut={true}
        />
      )
    },

    // STAGE 8: Caption and Format Variants
    {
      id: 'caption-format',
      label: 'Caption & Format Variants',
      description: 'Generate platform-specific formats (16:9, 9:16, 1:1), add dynamic captions with word-level timing, optimize thumbnails and metadata',
      icon: Grid3x3,
      metadata: 'STAGE 8 • <2 MIN',
      visual: (
        <div className="space-y-3">
          {/* Format variants */}
          <div className="grid grid-cols-3 gap-3">
            {[
              { format: '16:9', platform: 'YouTube', color: 'red' },
              { format: '9:16', platform: 'TikTok', color: 'purple' },
              { format: '1:1', platform: 'Instagram', color: 'pink' }
            ].map((item, i) => (
              <motion.div
                key={item.format}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`bg-gradient-to-br from-${item.color}-900/20 to-${item.color}-800/20 border border-${item.color}-500/30 rounded-lg p-3 text-center relative overflow-hidden`}
              >
                <div className="text-white/60 text-xs mb-2">{item.format}</div>
                <div 
                  className={`mx-auto bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40 rounded ${
                    item.format === '16:9' ? 'w-full h-8' :
                    item.format === '9:16' ? 'w-6 h-12 mx-auto' :
                    'w-12 h-12 mx-auto'
                  }`}
                />
                <div className="text-cyan-400 text-[10px] mt-2">{item.platform}</div>
              </motion.div>
            ))}
          </div>

          {/* Caption features */}
          <div className="bg-black/40 border border-white/10 rounded-lg p-3">
            <div className="text-white/60 text-xs mb-2">Auto-Caption Features</div>
            <div className="grid grid-cols-2 gap-2">
              {[
                { feature: 'Word-level timing', icon: Type },
                { feature: 'Emphasis highlights', icon: Sparkles },
                { feature: 'Multi-language', icon: Grid3x3 },
                { feature: 'Accessibility', icon: CheckCircle2 }
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.feature}
                    initial={{ opacity: 0, y: 5 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.05 }}
                    className="flex items-center gap-2 bg-white/5 rounded px-2 py-1"
                  >
                    <Icon size={10} className="text-cyan-400" />
                    <span className="text-white/60 text-[10px]">{item.feature}</span>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Ready for distribution */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-500/30 rounded-lg p-3 text-center"
          >
            <CheckCircle2 size={24} className="text-green-400 mx-auto mb-2" />
            <div className="text-green-400 text-sm mb-1">Ready for Distribution</div>
            <div className="text-white/60 text-xs">{highlightFrames.length} clips × 3 formats = {highlightFrames.length * 3} total outputs</div>
          </motion.div>
        </div>
      )
    }
  ];
}
export default VaultContentFactoryPage;
