import { motion } from 'motion/react';
import { Lock, ArrowRight, X } from 'lucide-react';
import { useState } from 'react';

interface PasswordGateProps {
  onUnlock: (password: string) => void;
  onClose?: () => void;
}

export function PasswordGate({ onUnlock, onClose }: PasswordGateProps) {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password.toLowerCase() === 'dayrade' || password.toLowerCase() === 'vault') {
      onUnlock(password);
      setError(false);
    } else {
      setError(true);
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-xl">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative max-w-md w-full mx-4"
      >
        {/* Close button */}
        {onClose && (
          <button
            onClick={onClose}
            className="absolute -top-12 right-0 p-2 text-white/60 hover:text-white transition-colors"
          >
            <X size={24} />
          </button>
        )}

        {/* Glow effect */}
        <div className="absolute inset-0 bg-cyan-500/10 blur-3xl rounded-full" />

        <div className="relative bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
          {/* Lock icon */}
          <div className="w-16 h-16 bg-white/5 border border-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Lock size={32} className="text-white/60" strokeWidth={1.5} />
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h2 className="text-white mb-2">Vault Access Required</h2>
            <p className="text-white/60 text-sm">
              Enter password to unlock the full pitch deck
            </p>
          </div>

          {/* Password form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className={`w-full bg-white/5 border ${
                  error ? 'border-red-500/50' : 'border-white/20'
                } rounded-xl px-4 py-3 text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-500/50 transition-colors`}
                autoFocus
              />
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-xs mt-2"
                >
                  Incorrect password
                </motion.p>
              )}
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-6 py-3 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
            >
              <span>Unlock Vault</span>
              <ArrowRight size={18} />
            </button>
          </form>

          {/* Hint */}
          <p className="text-white/40 text-xs text-center mt-6">
            Demo: try "dayrade" or "vault"
          </p>
        </div>
      </motion.div>
    </div>
  );
}