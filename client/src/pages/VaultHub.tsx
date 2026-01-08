import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Unlock, ArrowRight, Database, Shield, DollarSign, Trophy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import { useScrollytelling } from "@/context/ScrollytellingContext";
import { VAULT_JOURNEYS } from "@/content/journeys/vaultJourneys";

const JOURNEY_ICONS = {
    'tech-deep-dive': Database,
    'operations-manual': Shield,
    'deal-terms': DollarSign,
    'tournament-expansion': Trophy
};

export default function VaultHub() {
    const [location, setLocation] = useLocation();
    const [unlocked, setUnlocked] = useState(false);
    const [passcode, setPasscode] = useState("");
    const [error, setError] = useState(false);

    // Terms unlock state
    const [termsUnlocked, setTermsUnlocked] = useState(() => {
        return localStorage.getItem('termsUnlocked') === 'true';
    });

    useEffect(() => {
        // Check if previously unlocked
        const vaultAccess = localStorage.getItem('vaultAccess');
        if (vaultAccess === 'granted') {
            setUnlocked(true);
        }
    }, []);

    const handleUnlock = (e: React.FormEvent) => {
        e.preventDefault();
        // Simple mock auth for now - in production use real auth
        if (passcode.toLowerCase() === 'seronn' || passcode.toLowerCase() === 'partner') {
            setUnlocked(true);
            localStorage.setItem('vaultAccess', 'granted');
            setError(false);
        } else {
            setError(true);
        }
    };

    const handleJourneySelect = (journeyId: string) => {
        if (journeyId === 'tournament-expansion') {
            setLocation('/vault/tournament-expansion');
        } else {
            setLocation(`/vault/${journeyId}`);
        }
    };

    if (!unlocked) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="max-w-md w-full bg-slate-900 border border-white/10 rounded-2xl p-8"
                >
                    <div className="flex justify-center mb-6">
                        <div className="w-16 h-16 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                            <Lock className="w-8 h-8 text-cyan-400" />
                        </div>
                    </div>
                    <h1 className="text-2xl font-display font-bold text-center text-white mb-2">Partner Vault</h1>
                    <p className="text-center text-white/60 text-sm mb-8">
                        Restricted access. Please enter your partner key.
                    </p>

                    <form onSubmit={handleUnlock} className="space-y-4">
                        <div>
                            <input
                                type="password"
                                placeholder="Enter access key"
                                value={passcode}
                                onChange={(e) => setPasscode(e.target.value)}
                                className="w-full bg-black/50 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-cyan-500 transition-colors"
                            />
                            {error && <p className="text-red-400 text-xs mt-2 pl-1">Invalid access key</p>}
                        </div>
                        <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-500 text-white">
                            Unlock Access
                        </Button>
                    </form>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-950 to-black text-white p-4 md:p-8">
            <header className="max-w-6xl mx-auto flex justify-between items-center mb-16">
                <div className="text-xl font-display font-bold">
                    <span className="text-cyan-400">Seronn</span> / Vault
                </div>
                <Button variant="ghost" onClick={() => {
                    localStorage.removeItem('vaultAccess');
                    setUnlocked(false);
                }} className="text-white/40 hover:text-white">
                    Lock Vault
                </Button>
            </header>

            <main className="max-w-6xl mx-auto">
                <div className="mb-12">
                    <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Deep Dive Modules</h1>
                    <p className="text-white/60 text-lg max-w-2xl">
                        Explore the technical architecture, operational playbooks, and economic models that power the partnership.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {VAULT_JOURNEYS.map((journey) => {
                        const Icon = JOURNEY_ICONS[journey.id as keyof typeof JOURNEY_ICONS] || Database;
                        const isLocked = journey.id === 'deal-terms' && !termsUnlocked;

                        return (
                            <motion.div
                                key={journey.id}
                                whileHover={!isLocked ? { y: -5 } : {}}
                                className={`group relative rounded-2xl border ${isLocked ? 'border-white/5 bg-white/5 opacity-60' : 'border-white/10 bg-slate-900/50 hover:border-cyan-500/30'
                                    } p-8 overflow-hidden transition-all`}
                            >
                                {/* Background Glow */}
                                {!isLocked && (
                                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                )}

                                <div className="relative z-10">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isLocked ? 'bg-white/5 text-white/20' : 'bg-cyan-500/20 text-cyan-400'
                                            }`}>
                                            <Icon className="w-6 h-6" />
                                        </div>
                                        {isLocked && <Lock className="w-5 h-5 text-white/20" />}
                                    </div>

                                    <h3 className="text-xl font-bold mb-2 text-white">{journey.title}</h3>
                                    <p className="text-white/60 text-sm mb-8 min-h-[40px]">{journey.subtitle}</p>

                                    {isLocked ? (
                                        <div className="flex items-center gap-2 text-white/40 text-xs uppercase tracking-wider font-medium">
                                            <span>Complete Pitch to Unlock</span>
                                        </div>
                                    ) : (
                                        <Button
                                            onClick={() => handleJourneySelect(journey.id)}
                                            className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 group-hover:border-cyan-500/50 group-hover:text-cyan-400 transition-all"
                                        >
                                            Enter Module <ArrowRight className="w-4 h-4 ml-2" />
                                        </Button>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </main>
        </div>
    );
}
