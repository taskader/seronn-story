import { motion } from 'framer-motion';
import { 
  Send, 
  MessageSquare, 
  GitBranch,
  Sparkles, 
  Reply,
  MousePointerClick,
  Zap,
  CheckCircle2,
  AlertTriangle,
  ThumbsUp,
  XCircle,
  ArrowRight,
  Clock,
  Shield
} from 'lucide-react';
import { NarrativeTimeline, TimelineNode } from '@/components/narrative/NarrativeTimeline';
import { DistributionFanOut, ClipDistribution } from '@/components/narrative/DistributionFanOut';

export function VaultSocialEnginePage() {
  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-full text-cyan-400 text-xs tracking-wider mb-6">
          <Zap size={14} />
          <span>AUTOMATED ENGAGEMENT</span>
        </div>
        <h1 className="text-white mb-4">Social Engine</h1>
        <p className="text-white/60 text-lg max-w-3xl">
          The autonomous engagement loop: posts distribute to 8+ platforms, comments flow in, 
          AI triages and responds, clicks drive back to website. Zero manual moderation required.
        </p>
      </motion.div>

      {/* The Engagement Loop Timeline */}
      <div className="mt-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="text-cyan-400 text-xs tracking-wider mb-4">ENGAGEMENT LOOP</div>
          <h2 className="text-white mb-4">6 Autonomous Stages</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            From content distribution to community engagement to website conversion, 
            all running on autopilot with AI-powered moderation.
          </p>
        </motion.div>

        <NarrativeTimeline 
          nodes={createSocialEngineNodes()} 
          theme="purple"
        />
      </div>

      {/* Platform Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mt-20"
      >
        <div className="text-center mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-2">DAILY ENGAGEMENT</div>
          <h2 className="text-white mb-2">Volume at scale</h2>
          <p className="text-white/60 text-sm">Autonomous engagement across all platforms</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {[
            { label: 'Posts', value: '~40', unit: '/day', desc: 'All platforms' },
            { label: 'Comments In', value: '1K+', unit: '/day', desc: 'All sources' },
            { label: 'AI Replies', value: '~400', unit: '/day', desc: '98.5% accuracy' },
            { label: 'Click-Through', value: '3.2%', unit: 'avg', desc: 'To website' }
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 border border-purple-500/20 rounded-2xl p-8 text-center"
            >
              <div className="text-white/60 text-sm mb-3">{stat.label}</div>
              <div className="flex items-baseline justify-center gap-1 mb-2">
                <span className="text-white text-4xl">{stat.value}</span>
                <span className="text-purple-400 text-lg">{stat.unit}</span>
              </div>
              <div className="text-white/40 text-sm">{stat.desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Moderation Accuracy */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8"
      >
        <div className="text-center mb-8">
          <div className="text-purple-400 text-xs tracking-wider mb-2">AI MODERATION</div>
          <h2 className="text-white mb-2">Triage accuracy breakdown</h2>
          <p className="text-white/60 text-sm">How AI categorizes and routes comments</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Safe to Reply */}
          <div className="bg-gradient-to-br from-green-900/20 to-green-800/20 border border-green-500/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-green-500/20 border border-green-500/30 rounded-full flex items-center justify-center">
                <ThumbsUp size={24} className="text-green-400" />
              </div>
              <div>
                <div className="text-green-400 text-2xl">78%</div>
                <div className="text-white/60 text-xs">Safe to Reply</div>
              </div>
            </div>
            <p className="text-white/60 text-sm">
              Questions, positive feedback, normal conversation. AI auto-replies instantly.
            </p>
          </div>

          {/* Ignore */}
          <div className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-gray-500/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gray-500/20 border border-gray-500/30 rounded-full flex items-center justify-center">
                <XCircle size={24} className="text-gray-400" />
              </div>
              <div>
                <div className="text-gray-400 text-2xl">15%</div>
                <div className="text-white/60 text-xs">Ignore</div>
              </div>
            </div>
            <p className="text-white/60 text-sm">
              Spam, off-topic, irrelevant. AI filters out without response.
            </p>
          </div>

          {/* Escalate */}
          <div className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 border border-orange-500/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-500/20 border border-orange-500/30 rounded-full flex items-center justify-center">
                <AlertTriangle size={24} className="text-orange-400" />
              </div>
              <div>
                <div className="text-orange-400 text-2xl">7%</div>
                <div className="text-white/60 text-xs">Escalate</div>
              </div>
            </div>
            <p className="text-white/60 text-sm">
              Controversial, brand-sensitive, or complex. Routes to human review.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function createSocialEngineNodes(): TimelineNode[] {
  // Sample clips for distribution
  const distributionClips: ClipDistribution[] = [
    {
      id: 'clip-1',
      label: 'Market Recap',
      thumbnailGradient: 'bg-gradient-to-br from-purple-900/40 to-pink-900/40',
      platforms: ['X', 'YouTube', 'TikTok']
    },
    {
      id: 'clip-2',
      label: 'Top Play',
      thumbnailGradient: 'bg-gradient-to-br from-green-900/40 to-emerald-900/40',
      platforms: ['X', 'Instagram', 'Reddit']
    },
    {
      id: 'clip-3',
      label: 'Tournament Alert',
      thumbnailGradient: 'bg-gradient-to-br from-blue-900/40 to-cyan-900/40',
      platforms: ['X', 'Discord', 'YouTube']
    }
  ];

  return [
    // STAGE 1: Posts Go Out
    {
      id: 'posts-out',
      label: 'Posts Go Out',
      description: 'Content automatically distributed to 8+ platforms with platform-specific formatting, optimal timing, and metadata',
      icon: Send,
      metadata: 'STAGE 1 • ~40 POSTS/DAY',
      visual: (
        <DistributionFanOut
          clips={distributionClips}
          theme="purple"
          title="Multi-Platform Distribution"
          subtitle="Content spreads to 8+ platforms simultaneously"
        />
      )
    },

    // STAGE 2: Comments Come In
    {
      id: 'comments-in',
      label: 'Comments Come In',
      description: 'Real-time monitoring scrapes comments from all platforms, extracting text, sentiment, user data, and context',
      icon: MessageSquare,
      metadata: 'STAGE 2 • ~1K/DAY',
      visual: (
        <div className="space-y-3">
          {[
            { 
              platform: 'X', 
              user: '@trader_mike', 
              comment: 'What do you think about NVDA earnings?',
              sentiment: 'question',
              color: 'blue'
            },
            { 
              platform: 'YouTube', 
              user: 'StockWatcher', 
              comment: 'Love this analysis! Best content on YouTube 🔥',
              sentiment: 'positive',
              color: 'green'
            },
            { 
              platform: 'TikTok', 
              user: '@market_bull', 
              comment: 'Can you cover SPY tomorrow?',
              sentiment: 'request',
              color: 'purple'
            },
            { 
              platform: 'Reddit', 
              user: 'u/DayTrader2024', 
              comment: 'This seems too good to be true... Is this all AI?',
              sentiment: 'skeptical',
              color: 'orange'
            }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-black/40 border border-white/10 rounded-lg p-3"
            >
              <div className="flex items-start justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/40" />
                  <div>
                    <div className="text-white/80 text-xs">{item.user}</div>
                    <div className="text-white/40 text-[10px]">{item.platform} • 2m ago</div>
                  </div>
                </div>
                <div className={`px-2 py-0.5 bg-${item.color}-500/10 border border-${item.color}-500/20 rounded text-${item.color}-400 text-[10px]`}>
                  {item.sentiment}
                </div>
              </div>
              <p className="text-white/60 text-xs">{item.comment}</p>
            </motion.div>
          ))}
          
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-center">
            <div className="text-purple-400 text-lg mb-1">1,247</div>
            <div className="text-white/60 text-xs">Comments today</div>
          </div>
        </div>
      )
    },

    // STAGE 3: Triage Routing (THE BIG DEMO NODE)
    {
      id: 'triage-routing',
      label: 'Triage Routing',
      description: 'AI analyzes each comment for sentiment, intent, brand safety, and urgency. Routes to reply, ignore, or escalate paths.',
      icon: GitBranch,
      metadata: 'STAGE 3 • <5 SEC',
      visual: (
        <div className="space-y-4">
          {/* Triage Demo with 3 paths */}
          <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-4">
              <GitBranch size={16} className="text-purple-400" />
              <span className="text-white/60 text-xs">AI TRIAGE SYSTEM</span>
            </div>

            {/* Sample Comment */}
            <div className="bg-black/40 border border-white/10 rounded-lg p-3 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-cyan-600/20 border border-cyan-500/40" />
                <div>
                  <div className="text-white/80 text-xs">@trader_sarah</div>
                  <div className="text-white/40 text-[10px]">X • Just now</div>
                </div>
              </div>
              <p className="text-white/80 text-sm mb-3">
                "Is there a mobile app for this? I want to join tournaments on the go!"
              </p>
              
              {/* AI Analysis */}
              <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2 space-y-1">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/60">Sentiment</span>
                  <span className="text-green-400">Positive (0.89)</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/60">Intent</span>
                  <span className="text-purple-400">Product Question</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/60">Brand Risk</span>
                  <span className="text-green-400">Safe (0.98)</span>
                </div>
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-white/60">Priority</span>
                  <span className="text-purple-400">High</span>
                </div>
              </div>
            </div>

            {/* 3 Routing Paths */}
            <div className="space-y-2">
              {/* Path 1: Reply (Selected) */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="relative"
              >
                <div className="bg-gradient-to-br from-green-900/30 to-green-800/30 border-2 border-green-500/50 rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                      <ThumbsUp size={12} className="text-white" />
                    </div>
                    <span className="text-green-400 text-xs">ROUTE: AUTO-REPLY</span>
                    <div className="ml-auto px-2 py-0.5 bg-green-500/20 border border-green-500/30 rounded text-green-400 text-[10px]">
                      SELECTED
                    </div>
                  </div>
                  <div className="ml-8 space-y-2">
                    <p className="text-white/80 text-xs mb-2">
                      2 suggested replies generated:
                    </p>
                    <div className="space-y-2">
                      <div className="bg-black/40 border border-green-500/30 rounded p-2">
                        <div className="text-green-400 text-[10px] mb-1">Option A (Recommended)</div>
                        <p className="text-white/70 text-xs italic">
                          "Great question! Mobile app is in beta. Join the waitlist at dayrade.com/mobile 📱"
                        </p>
                        <div className="mt-2 flex gap-1">
                          <div className="px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded text-green-400 text-[10px]">
                            Informative
                          </div>
                          <div className="px-2 py-0.5 bg-green-500/10 border border-green-500/20 rounded text-green-400 text-[10px]">
                            CTA
                          </div>
                        </div>
                      </div>
                      <div className="bg-black/40 border border-white/10 rounded p-2">
                        <div className="text-white/40 text-[10px] mb-1">Option B</div>
                        <p className="text-white/60 text-xs italic">
                          "Mobile app coming soon! For now, the website is fully responsive on mobile 📱"
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                {/* Arrow indicator */}
                <div className="absolute -right-3 top-1/2 -translate-y-1/2">
                  <ArrowRight size={20} className="text-green-400" />
                </div>
              </motion.div>

              {/* Path 2: Ignore */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-gray-900/20 to-gray-800/20 border border-gray-500/30 rounded-lg p-3 opacity-50"
              >
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 bg-gray-500/20 rounded-full flex items-center justify-center">
                    <XCircle size={12} className="text-gray-400" />
                  </div>
                  <span className="text-gray-400 text-xs">ROUTE: IGNORE</span>
                  <div className="ml-auto text-gray-500 text-[10px]">Not selected</div>
                </div>
                <p className="text-gray-500 text-xs ml-8 mt-1">
                  For spam, off-topic, or irrelevant comments
                </p>
              </motion.div>

              {/* Path 3: Escalate */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="bg-gradient-to-br from-orange-900/20 to-orange-800/20 border border-orange-500/30 rounded-lg p-3 opacity-50"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-6 h-6 bg-orange-500/20 rounded-full flex items-center justify-center">
                    <AlertTriangle size={12} className="text-orange-400" />
                  </div>
                  <span className="text-orange-400 text-xs">ROUTE: ESCALATE</span>
                  <div className="ml-auto text-orange-500 text-[10px]">Not selected</div>
                </div>
                <p className="text-orange-400/60 text-xs ml-8">
                  For sensitive topics, complaints, or brand-critical issues
                </p>
                <div className="ml-8 mt-2 flex items-center gap-2 text-[10px] text-orange-400/60">
                  <Shield size={10} />
                  <span>Sends to human review queue</span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Triage Stats */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label: 'Reply', value: '78%', color: 'green' },
              { label: 'Ignore', value: '15%', color: 'gray' },
              { label: 'Escalate', value: '7%', color: 'orange' }
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.05 }}
                className={`bg-${stat.color}-500/10 border border-${stat.color}-500/30 rounded-lg p-2 text-center`}
              >
                <div className={`text-${stat.color}-400 text-sm mb-1`}>{stat.value}</div>
                <div className="text-white/60 text-[10px]">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      )
    },

    // STAGE 4: AI Reply Generation
    {
      id: 'reply-generation',
      label: 'AI Reply Generation',
      description: 'GPT-4 generates contextual, brand-aligned responses with multiple options ranked by quality and conversion potential',
      icon: Sparkles,
      metadata: 'STAGE 4 • <10 SEC',
      visual: (
        <div className="space-y-3">
          <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles size={16} className="text-cyan-400" />
              <span className="text-white/60 text-xs">GPT-4 REPLY ENGINE</span>
            </div>

            {/* Processing */}
            <div className="space-y-2 mb-4">
              {[
                { step: 'Analyzing context', progress: 100, delay: 0 },
                { step: 'Generating options', progress: 100, delay: 0.2 },
                { step: 'Scoring quality', progress: 100, delay: 0.4 }
              ].map((item, i) => (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white/60 text-[10px]">{item.step}</span>
                    <span className="text-cyan-400 text-[10px]">{item.progress}%</span>
                  </div>
                  <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.progress}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.8, delay: item.delay }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Generated Replies */}
            <div className="space-y-2">
              {[
                {
                  text: "Great question! Mobile app is in beta. Join the waitlist at dayrade.com/mobile 📱",
                  score: 95,
                  tags: ['Informative', 'CTA', 'Emoji']
                },
                {
                  text: "Mobile app coming soon! For now, the website is fully responsive on mobile 📱",
                  score: 87,
                  tags: ['Friendly', 'Helpful']
                }
              ].map((reply, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + i * 0.1 }}
                  className={`bg-black/40 border ${i === 0 ? 'border-cyan-500/40' : 'border-white/10'} rounded-lg p-3`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-white/60 text-[10px]">Option {i + 1}</span>
                      {i === 0 && (
                        <div className="px-2 py-0.5 bg-cyan-500/20 border border-cyan-500/30 rounded text-cyan-400 text-[10px]">
                          BEST
                        </div>
                      )}
                    </div>
                    <div className="text-cyan-400 text-xs">Score: {reply.score}</div>
                  </div>
                  <p className="text-white/80 text-xs mb-2 italic">"{reply.text}"</p>
                  <div className="flex gap-1">
                    {reply.tags.map((tag) => (
                      <div key={tag} className="px-2 py-0.5 bg-cyan-500/10 border border-cyan-500/20 rounded text-cyan-400 text-[10px]">
                        {tag}
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-center">
            <CheckCircle2 size={20} className="text-green-400 mx-auto mb-2" />
            <div className="text-green-400 text-xs mb-1">Reply ready to send</div>
            <div className="text-white/60 text-[10px]">Generated in 8.2 seconds</div>
          </div>
        </div>
      )
    },

    // STAGE 5: Replies Go Out
    {
      id: 'replies-out',
      label: 'Replies Go Out',
      description: 'Approved replies posted back to original platforms with proper threading, mentions, and timing optimization',
      icon: Reply,
      metadata: 'STAGE 5 • ~400/DAY',
      visual: (
        <div className="space-y-3">
          {[
            { platform: 'X', user: '@trader_sarah', status: 'sent', time: '2s ago' },
            { platform: 'YouTube', user: 'MarketFan2024', status: 'sent', time: '5s ago' },
            { platform: 'TikTok', user: '@day_trader', status: 'sending', time: 'now' },
            { platform: 'Reddit', user: 'u/stocks_daily', status: 'queued', time: 'pending' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between bg-black/40 border border-white/10 rounded-lg p-3"
            >
              <div className="flex items-center gap-3">
                <Reply size={14} className="text-purple-400" />
                <div>
                  <div className="text-white/80 text-xs">{item.user}</div>
                  <div className="text-white/40 text-[10px]">{item.platform}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {item.status === 'sent' && (
                  <>
                    <CheckCircle2 size={14} className="text-green-400" />
                    <span className="text-green-400 text-xs">Sent</span>
                  </>
                )}
                {item.status === 'sending' && (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                      className="w-3 h-3 border-2 border-purple-400 border-t-transparent rounded-full"
                    />
                    <span className="text-purple-400 text-xs">Sending</span>
                  </>
                )}
                {item.status === 'queued' && (
                  <>
                    <Clock size={14} className="text-white/40" />
                    <span className="text-white/40 text-xs">Queued</span>
                  </>
                )}
              </div>
            </motion.div>
          ))}

          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3 text-center">
              <div className="text-purple-400 text-lg mb-1">412</div>
              <div className="text-white/60 text-xs">Replies today</div>
            </div>
            <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-3 text-center">
              <div className="text-cyan-400 text-lg mb-1">98.5%</div>
              <div className="text-white/60 text-xs">Accuracy rate</div>
            </div>
          </div>
        </div>
      )
    },

    // STAGE 6: Clicks Return to Website
    {
      id: 'clicks-return',
      label: 'Clicks Return to Website',
      description: 'CTAs in replies and content drive traffic back to tournament dashboard, converting social engagement into active players',
      icon: MousePointerClick,
      metadata: 'STAGE 6 • 3.2% CTR',
      visual: (
        <div className="space-y-3">
          {/* Traffic sources */}
          <div className="space-y-2">
            {[
              { platform: 'X', clicks: '127', ctr: '4.1%', color: 'blue' },
              { platform: 'YouTube', clicks: '89', ctr: '3.8%', color: 'red' },
              { platform: 'TikTok', clicks: '56', ctr: '2.9%', color: 'purple' },
              { platform: 'Reddit', clicks: '43', ctr: '2.2%', color: 'orange' }
            ].map((item, i) => (
              <motion.div
                key={item.platform}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center justify-between bg-black/40 border border-white/10 rounded-lg p-3"
              >
                <div className="flex items-center gap-3">
                  <MousePointerClick size={14} className={`text-${item.color}-400`} />
                  <span className="text-white/80 text-sm">{item.platform}</span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <div className="text-cyan-400 text-sm">{item.clicks}</div>
                    <div className="text-white/40 text-[10px]">clicks</div>
                  </div>
                  <div className={`px-2 py-1 bg-${item.color}-500/10 border border-${item.color}-500/20 rounded text-${item.color}-400 text-xs`}>
                    {item.ctr}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Flow visualization */}
          <div className="bg-gradient-to-br from-cyan-900/20 to-purple-900/20 border border-cyan-500/30 rounded-xl p-4">
            <div className="text-center space-y-3">
              <div>
                <div className="text-white/60 text-xs mb-1">Social Engagement</div>
                <div className="text-white text-2xl">1,247</div>
                <div className="text-white/40 text-[10px]">comments today</div>
              </div>
              
              <div className="flex items-center justify-center">
                <ArrowRight size={20} className="text-cyan-400" />
              </div>

              <div>
                <div className="text-white/60 text-xs mb-1">Website Clicks</div>
                <div className="text-cyan-400 text-2xl">315</div>
                <div className="text-cyan-400 text-[10px]">3.2% conversion rate</div>
              </div>

              <div className="flex items-center justify-center">
                <ArrowRight size={20} className="text-purple-400" />
              </div>

              <div>
                <div className="text-white/60 text-xs mb-1">Active Players</div>
                <div className="text-purple-400 text-2xl">89</div>
                <div className="text-purple-400 text-[10px]">28% sign-up rate</div>
              </div>
            </div>
          </div>

          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-center">
            <div className="text-green-400 text-sm mb-1">Social → Player Funnel</div>
            <div className="text-white/60 text-xs">0.9% end-to-end conversion (1,247 → 89 players)</div>
          </div>
        </div>
      )
    }
  ];
}
export default VaultSocialEnginePage;
