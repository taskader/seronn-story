import React from 'react';
import { motion } from 'framer-motion';

export const CustomFormatsOverlay = () => {
    // Reuse specific visual language but focused on the custom overlay
    const coreLanes = ['Novice', 'Enthusiast', 'Pro'];
    const customTypes = ['Theme Week', 'Risk Discipline', 'Sector Showdown', 'Team Battle'];

    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-4 md:p-8">
            <h3 className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4">LEAGUE ARCHITECTURE</h3>

            <div className="w-full max-w-3xl relative">
                {/* Background Core Lanes (Faded) */}
                <div className="space-y-4 opacity-30 blur-[1px]">
                    {coreLanes.map((lane, i) => (
                        <div key={lane} className="h-14 bg-slate-900/50 border border-white/10 rounded-lg flex items-center px-4">
                            <div className="w-20 text-xs font-bold text-white/50">{lane}</div>
                            <div className="flex-1 flex gap-2">
                                {[1, 2, 3, 4, 5].map(k => <div key={k} className="h-6 w-10 bg-white/10 rounded" />)}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Hero Overlay: Custom Formats Lane */}
                <motion.div
                    initial={{ y: -40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5, type: 'spring', stiffness: 100 }}
                    className="absolute top-1/2 left-0 right-0 -translate-y-1/2 bg-slate-900/90 backdrop-blur-md border border-cyan-500/30 rounded-xl p-6 shadow-2xl shadow-cyan-900/20"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 font-bold">
                                +
                            </div>
                            <h4 className="text-white font-display font-medium">Custom Formats Layer</h4>
                        </div>
                        <span className="text-xs text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">Supported</span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {customTypes.map((type, i) => (
                            <motion.div
                                key={type}
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 1 + (i * 0.15) }}
                                className="px-4 py-2 bg-gradient-to-r from-slate-800 to-slate-800 border border-white/10 rounded-full text-sm text-cyan-50 shadow-lg flex items-center gap-2"
                            >
                                <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                {type}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default CustomFormatsOverlay;
