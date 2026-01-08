import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export const CalendarLanes = () => {
    const lanes = [
        { name: 'NOV', color: 'bg-cyan-500', label: 'Novice' },
        { name: 'ENT', color: 'bg-indigo-500', label: 'Enthusiast' },
        { name: 'PRO', color: 'bg-purple-500', label: 'Pro' }
    ];

    const blocks = Array.from({ length: 8 }); // Representing time blocks

    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-4 md:p-8">
            <h3 className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4">LIVE TOURNAMENT LANES</h3>

            <div className="w-full max-w-3xl space-y-4">
                {lanes.map((lane, i) => (
                    <motion.div
                        key={lane.name}
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.2, duration: 0.5, ease: "easeOut" }}
                        className="relative h-16 bg-slate-900/50 border border-white/10 rounded-lg overflow-hidden flex items-center"
                    >
                        {/* Lane Label */}
                        <div className="w-24 flex-shrink-0 h-full flex items-center justify-center border-r border-white/10 bg-white/5">
                            <span className="text-xs font-bold text-white/80">{lane.label}</span>
                        </div>

                        {/* Scrolling Blocks */}
                        <div className="flex-1 flex gap-1 px-2 overflow-hidden">
                            {blocks.map((_, j) => (
                                <motion.div
                                    key={j}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: (i * 0.2) + (j * 0.05) + 0.5 }}
                                    className={`h-8 w-12 rounded mx-1 ${j === 4 ? `${lane.color} shadow-[0_0_15px_rgba(0,0,0,0.5)] z-10 scale-110` : 'bg-white/5'}`}
                                >
                                    {j === 4 && (
                                        <motion.div
                                            animate={{ opacity: [0.5, 1, 0.5] }}
                                            transition={{ repeat: Infinity, duration: 2 }}
                                            className="w-full h-full bg-white/20"
                                        />
                                    )}
                                </motion.div>
                            ))}
                        </div>

                        {/* Live Indicator */}
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2">
                            <motion.div
                                animate={{ opacity: [0.4, 1, 0.4] }}
                                transition={{ repeat: Infinity, duration: 1.5 }}
                                className="w-2 h-2 rounded-full bg-red-500"
                            />
                            <span className="text-[10px] text-red-400 font-medium tracking-wide">LIVE</span>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>
    );
};

export default CalendarLanes;
