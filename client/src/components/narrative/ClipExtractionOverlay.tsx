import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Scissors, Check, Zap, Clock, TrendingUp, MessageSquare } from 'lucide-react';

export interface ExtractedClip {
  id: string;
  timestamp: string;
  duration: string;
  title: string;
  reason: string;
  sentiment?: 'bullish' | 'bearish' | 'neutral';
  engagement?: {
    predicted: string;
    confidence: number;
  };
}

interface ClipExtractionOverlayProps {
  sourceEpisode: string;
  clips: ExtractedClip[];
  autoPlay?: boolean;
}

export function ClipExtractionOverlay({ 
  sourceEpisode,
  clips,
  autoPlay = true
}: ClipExtractionOverlayProps) {
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [extractionState, setExtractionState] = useState<'detecting' | 'extracting' | 'complete'>('detecting');

  return (
    <div className="py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-8"
      >
        <div className="flex items-center gap-3 mb-2">
          <div className="p-2 bg-cyan-500/20 border border-cyan-500/30 rounded-lg">
            <Scissors size={18} className="text-cyan-400" />
          </div>
          <div>
            <h3 className="text-white">AI Clip Extraction</h3>
            <div className="text-white/60 text-sm">Source: {sourceEpisode}</div>
          </div>
        </div>
      </motion.div>

      {/* Main visualization */}
      <div className="bg-gradient-to-br from-cyan-500/10 to-blue-600/10 border border-cyan-500/20 rounded-2xl p-8">
        {/* Source timeline */}
        <div className="mb-8">
          <div className="text-cyan-400 text-xs tracking-wider mb-3">SOURCE EPISODE</div>
          <div className="relative h-16 bg-black/40 border border-white/10 rounded-lg overflow-hidden">
            {/* Timeline track */}
            <div className="absolute inset-0 flex">
              {clips.map((clip, index) => (
                <motion.div
                  key={clip.id}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="relative flex-1"
                  style={{ originX: 0 }}
                >
                  {/* Highlight region */}
                  <motion.div
                    className={`absolute inset-y-0 mx-1 rounded ${
                      index === activeClipIndex
                        ? 'bg-cyan-500/40 border-2 border-cyan-400'
                        : 'bg-cyan-500/20 border border-cyan-500/30'
                    }`}
                    whileHover={{ backgroundColor: 'rgba(6, 182, 212, 0.3)' }}
                    onClick={() => setActiveClipIndex(index)}
                  >
                    {/* Cut markers */}
                    <div className="absolute left-0 top-0 bottom-0 w-px bg-cyan-400" />
                    <div className="absolute right-0 top-0 bottom-0 w-px bg-cyan-400" />
                    
                    {/* Timestamp label */}
                    <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-cyan-400 text-xs whitespace-nowrap">
                      {clip.timestamp}
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Extraction arrow */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="flex justify-center my-6"
        >
          <div className="flex flex-col items-center gap-2">
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="p-3 bg-cyan-500/20 border border-cyan-500/30 rounded-full"
            >
              <Scissors size={24} className="text-cyan-400" />
            </motion.div>
            <div className="text-cyan-400 text-xs tracking-wider">AUTO-EXTRACTING</div>
          </div>
        </motion.div>

        {/* Extracted clips grid */}
        <div>
          <div className="text-cyan-400 text-xs tracking-wider mb-4">EXTRACTED CLIPS ({clips.length})</div>
          <div className="grid md:grid-cols-2 gap-6">
            {clips.map((clip, index) => (
              <motion.div
                key={clip.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                onClick={() => setActiveClipIndex(index)}
                className={`cursor-pointer bg-black/40 border rounded-xl p-5 transition-all ${
                  index === activeClipIndex
                    ? 'border-cyan-500 shadow-lg shadow-cyan-500/20'
                    : 'border-white/10 hover:border-cyan-500/30'
                }`}
              >
                {/* Clip preview */}
                <div className="relative h-32 bg-gradient-to-br from-purple-900/40 to-blue-900/40 rounded-lg mb-4 overflow-hidden">
                  {/* Grid pattern */}
                  <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                    backgroundSize: '8px 8px'
                  }} />
                  
                  {/* Duration badge */}
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/80 rounded text-white text-xs flex items-center gap-1">
                    <Clock size={10} />
                    {clip.duration}
                  </div>

                  {/* Sentiment badge */}
                  {clip.sentiment && (
                    <div className={`absolute top-2 left-2 px-2 py-1 rounded text-xs ${
                      clip.sentiment === 'bullish' ? 'bg-green-500/90 text-white' :
                      clip.sentiment === 'bearish' ? 'bg-red-500/90 text-white' :
                      'bg-white/20 text-white/80'
                    }`}>
                      {clip.sentiment === 'bullish' ? '📈' : clip.sentiment === 'bearish' ? '📉' : '➡️'}
                    </div>
                  )}

                  {/* Processing indicator */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute bottom-2 left-2 right-2"
                  >
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: '0%' }}
                        whileInView={{ width: '100%' }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: index * 0.2 }}
                        className="h-full bg-gradient-to-r from-cyan-500 to-cyan-400"
                      />
                    </div>
                  </motion.div>
                </div>

                {/* Clip details */}
                <div>
                  <div className="text-white text-sm mb-1">{clip.title}</div>
                  <div className="text-white/60 text-xs mb-2">{clip.reason}</div>
                  
                  {/* Engagement prediction */}
                  {clip.engagement && (
                    <div className="flex items-center gap-2 pt-2 border-t border-white/10">
                      <TrendingUp size={12} className="text-green-400" />
                      <div className="text-xs">
                        <span className="text-white/60">Predicted: </span>
                        <span className="text-green-400">{clip.engagement.predicted}</span>
                        <span className="text-white/40 ml-1">
                          ({Math.round(clip.engagement.confidence * 100)}% confidence)
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Stats footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-6 grid grid-cols-3 gap-4"
        >
          <div className="bg-black/40 border border-white/10 rounded-lg p-3 text-center">
            <div className="text-cyan-400 text-2xl mb-1">{clips.length}</div>
            <div className="text-white/60 text-xs">Clips Extracted</div>
          </div>
          <div className="bg-black/40 border border-white/10 rounded-lg p-3 text-center">
            <div className="text-cyan-400 text-2xl mb-1">&lt;30s</div>
            <div className="text-white/60 text-xs">Processing Time</div>
          </div>
          <div className="bg-black/40 border border-white/10 rounded-lg p-3 text-center">
            <div className="text-cyan-400 text-2xl mb-1">Auto</div>
            <div className="text-white/60 text-xs">Zero Human Touch</div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}