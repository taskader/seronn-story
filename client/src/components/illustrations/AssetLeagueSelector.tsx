import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CircleDollarSign, Bitcoin, Banknote, LineChart } from 'lucide-react';

export const AssetLeagueSelector = () => {
    const assets = [
        { id: 'equities', label: 'US Equities', icon: LineChart, locked: false, color: 'text-cyan-400', border: 'border-cyan-500/50' },
        { id: 'crypto', label: 'Crypto', icon: Bitcoin, locked: true, color: 'text-purple-400', border: 'border-white/10' },
        { id: 'fx', label: 'FX', icon: Banknote, locked: true, color: 'text-green-400', border: 'border-white/10' },
        { id: 'other', label: 'Futures', icon: CircleDollarSign, locked: true, color: 'text-orange-400', border: 'border-white/10' }
    ];

    const [active, setActive] = useState(0);

    // Auto cycle through locked states to show potential
    useEffect(() => {
        const interval = setInterval(() => {
            setActive(prev => (prev + 1) % assets.length);
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-4 md:p-8">
            <h3 className="text-white/40 uppercase tracking-widest text-xs font-bold mb-8">MULTI-ASSET ENGINE</h3>

            <div className="flex gap-4 md:gap-6">
                {assets.map((asset, i) => {
                    const isActive = i === 0; // Only Equities is truly active
                    const isPreview = active === i && i !== 0; // Others pulse as "coming soon"

                    return (
                        <motion.div
                            key={asset.id}
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className={`
                                relative w-24 h-32 md:w-32 md:h-40 rounded-xl flex flex-col items-center justify-center gap-3 transition-colors duration-500
                                bg-slate-900 border 
                                ${isActive ? 'border-cyan-500 shadow-[0_0_20px_rgba(34,211,238,0.2)]' :
                                    isPreview ? `${asset.border.replace('/10', '/40')} shadow-[0_0_15px_rgba(255,255,255,0.05)]` : 'border-white/5 opacity-50'}
                            `}
                        >
                            <div className={`
                                w-10 h-10 rounded-full flex items-center justify-center 
                                ${isActive ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/5 text-white/40'}
                            `}>
                                <asset.icon className="w-5 h-5" />
                            </div>

                            <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-white/50'}`}>
                                {asset.label}
                            </span>

                            {isActive && (
                                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_5px_#22D3EE]" />
                            )}

                            {!isActive && (
                                <div className="absolute top-2 right-2 text-[8px] uppercase tracking-wider text-white/30 border border-white/10 px-1 rounded">
                                    Soon
                                </div>
                            )}

                            {/* Teaser Glow on hover/cycle */}
                            {isPreview && (
                                <motion.div
                                    layoutId="glow"
                                    className="absolute inset-0 rounded-xl bg-white/5"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                />
                            )}
                        </motion.div>
                    );
                })}
            </div>

            <p className="text-white/40 text-sm mt-4">
                Same Engine. New Leagues.
            </p>
        </div>
    );
};

export default AssetLeagueSelector;
