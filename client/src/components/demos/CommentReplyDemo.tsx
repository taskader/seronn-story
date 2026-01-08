import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Send } from 'lucide-react';
import { HighlightBox } from '../MicroDemo';

export function CommentReplyStatic() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm mb-1">@GameMaster</div>
            <p className="text-white/80 text-sm">
              That was an insane clutch! How did you predict that move?
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-white/40 text-xs pl-11">
          <button className="flex items-center gap-1 hover:text-cyan-400 transition-colors">
            <MessageCircle size={14} />
            <span>Reply</span>
          </button>
          <span>•</span>
          <span>5m ago</span>
        </div>
      </div>
    </div>
  );
}

export function CommentReplyHighlight() {
  return (
    <div className="max-w-lg mx-auto">
      <div className="bg-white/10 border border-white/20 rounded-xl p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm mb-1">@GameMaster</div>
            <p className="text-white/80 text-sm">
              That was an insane clutch! How did you predict that move?
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-white/40 text-xs pl-11">
          <HighlightBox label="Quick reply" position="top" pulseColor="cyan">
            <button className="flex items-center gap-1 hover:text-cyan-400 transition-colors px-2 py-1">
              <MessageCircle size={14} />
              <span>Reply</span>
            </button>
          </HighlightBox>
          <span>•</span>
          <span>5m ago</span>
        </div>
      </div>
    </div>
  );
}

export function CommentReplyAnimated() {
  const [step, setStep] = useState(0);
  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (step === 0) {
      const timer = setTimeout(() => setStep(1), 500);
      return () => clearTimeout(timer);
    }
    if (step === 2) {
      // Simulate typing
      const text = "Thanks! Just game sense 🎯";
      let currentIndex = 0;
      const typingInterval = setInterval(() => {
        if (currentIndex <= text.length) {
          setReplyText(text.slice(0, currentIndex));
          currentIndex++;
        } else {
          clearInterval(typingInterval);
          setTimeout(() => setStep(3), 500);
        }
      }, 50);
      return () => clearInterval(typingInterval);
    }
    if (step === 3) {
      const timer = setTimeout(() => {
        setStep(0);
        setReplyText('');
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="max-w-lg mx-auto space-y-3">
      <div className="bg-white/10 border border-white/20 rounded-xl p-4">
        <div className="flex items-start gap-3 mb-3">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex-shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-white text-sm mb-1">@GameMaster</div>
            <p className="text-white/80 text-sm">
              That was an insane clutch! How did you predict that move?
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-white/40 text-xs pl-11">
          <motion.button 
            className="flex items-center gap-1 hover:text-cyan-400 transition-colors px-2 py-1"
            animate={step === 1 ? { scale: [1, 1.05, 1] } : {}}
            onClick={() => setStep(2)}
          >
            <MessageCircle size={14} />
            <span className="text-cyan-400">Reply</span>
          </motion.button>
          <span>•</span>
          <span>5m ago</span>
        </div>
      </div>

      <AnimatePresence>
        {step >= 2 && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="bg-white/10 border border-white/20 rounded-xl p-4 ml-11"
          >
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="text-white text-sm mb-2">@YourName</div>
                <div className="relative">
                  <input
                    type="text"
                    value={replyText}
                    readOnly
                    placeholder="Type your reply..."
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white text-sm placeholder:text-white/40 focus:outline-none focus:border-cyan-400"
                  />
                  {step >= 2 && replyText && (
                    <motion.button
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      onClick={() => step === 2 && setStep(3)}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 bg-cyan-500 hover:bg-cyan-600 rounded-lg transition-colors"
                    >
                      <Send size={14} className="text-white" />
                    </motion.button>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {step === 3 && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 border border-white/20 rounded-xl p-4 ml-11"
        >
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-full flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <div className="text-white text-sm mb-1">@YourName</div>
              <p className="text-white/80 text-sm">{replyText}</p>
            </div>
          </div>
          <div className="text-white/40 text-xs pl-11 mt-2">Just now</div>
        </motion.div>
      )}
    </div>
  );
}
