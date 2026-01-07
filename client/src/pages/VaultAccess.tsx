import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Key, ArrowRight, Check, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocation } from "wouter";

export default function VaultAccess() {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [, navigate] = useLocation();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    
    const validCode = import.meta.env.VITE_PARTNER_ACCESS_CODE || "PARTNER2024";
    
    if (code.trim().toUpperCase() === validCode.toUpperCase()) {
      localStorage.setItem('vaultAccess', 'true');
      setSuccess(true);
      setTimeout(() => {
        navigate('/vault');
      }, 1500);
    } else {
      setError("Invalid access code. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-slate-950 to-black flex items-center justify-center px-4">
      <motion.div 
        className="max-w-md w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-8">
          <motion.div 
            className="w-20 h-20 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 flex items-center justify-center"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 3, repeat: Infinity }}
          >
            <Lock className="w-10 h-10 text-cyan-400" />
          </motion.div>
          
          <h1 className="text-3xl font-display font-bold text-white mb-2">Partner Vault Access</h1>
          <p className="text-white/60">Enter your access code to view deep-dive content and full terms</p>
        </div>

        {success ? (
          <motion.div 
            className="bg-green-500/10 border border-green-500/30 rounded-xl p-6 text-center"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <Check className="w-12 h-12 text-green-400 mx-auto mb-4" />
            <div className="text-green-400 font-semibold">Access Granted</div>
            <div className="text-white/60 text-sm mt-1">Redirecting to Vault...</div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
              <Input
                type="text"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Enter access code"
                className="bg-white/5 border-white/10 text-white pl-12 h-14 text-lg tracking-widest uppercase"
                data-testid="input-access-code"
              />
            </div>
            
            {error && (
              <motion.div 
                className="flex items-center gap-2 text-red-400 text-sm"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
              >
                <AlertCircle className="w-4 h-4" />
                {error}
              </motion.div>
            )}
            
            <Button 
              type="submit" 
              className="w-full h-14 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-lg"
              data-testid="button-submit-code"
            >
              <span>Unlock Vault</span>
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </form>
        )}

        <div className="mt-8 text-center">
          <p className="text-white/40 text-sm">
            Don't have an access code?{" "}
            <a href="/apply" className="text-cyan-400 hover:underline">
              Request access
            </a>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
