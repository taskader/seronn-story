import React from 'react';
import { motion } from 'framer-motion';

export const WorldRegionsMap = ({ extended = false }: { extended?: boolean }) => {
    // Coordinates approximate to a Mercator-ish projection for visual balance
    const regions = [
        { id: 'na', label: 'North America', code: 'USA-CAN', x: 20, y: 35 },
        { id: 'eu', label: 'Europe', code: 'EUR-UK', x: 48, y: 28 },
        { id: 'asia', label: 'Asia Pacific', code: 'JPN-CHN', x: 78, y: 35 },
        { id: 'latam', label: 'Latin America', code: 'BRA-MEX', x: 28, y: 65 },
        { id: 'oce', label: 'Oceania', code: 'AUS-NZ', x: 85, y: 75 },
    ];

    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-4 md:p-8">
            <h3 className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4">REGIONAL EXPANSION</h3>

            <div className="relative w-full max-w-4xl aspect-video bg-black/40 border border-white/10 rounded-xl overflow-hidden backdrop-blur-sm shadow-2xl">
                {/* Technical Grid Background */}
                <div className="absolute inset-0 opacity-20"
                    style={{
                        backgroundImage: `linear-gradient(rgba(34, 211, 238, 0.1) 1px, transparent 1px),
                                          linear-gradient(90deg, rgba(34, 211, 238, 0.1) 1px, transparent 1px)`,
                        backgroundSize: '40px 40px'
                    }}
                />

                {/* World Map Silhouette (Abstract) */}
                <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" viewBox="0 0 100 50" preserveAspectRatio="none">
                    {/* Extremely simplified map shapes just for texture */}
                    <path d="M10,10 Q20,5 30,15 T40,20 T50,10 T80,15 T90,30" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1 2" />
                    <path d="M25,40 Q30,50 35,45" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="1 2" />
                </svg>

                {/* Scanning Radar Line */}
                <motion.div
                    className="absolute top-0 bottom-0 w-1 bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent shadow-[0_0_15px_#22D3EE]"
                    animate={{ left: ['0%', '100%'] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                />

                {/* Regions */}
                {regions.map((region, i) => (
                    <motion.div
                        key={region.id}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: i * 0.2 }}
                        className="absolute"
                        style={{ left: `${region.x}%`, top: `${region.y}%` }}
                    >
                        {/* Target Crosshair */}
                        <div className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 pointer-events-none">
                            <div className="absolute top-1/2 left-0 w-full h-px bg-cyan-500/30" />
                            <div className="absolute left-1/2 top-0 h-full w-px bg-cyan-500/30" />
                            <motion.div
                                className="absolute inset-0 border border-cyan-500/30 rounded-full"
                                animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.2, 0.5, 0.2] }}
                                transition={{ repeat: Infinity, duration: 2 }}
                            />
                        </div>

                        {/* Node */}
                        <div className="absolute -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-cyan-400 rounded-full shadow-[0_0_8px_#22D3EE] z-10" />

                        {/* Text Label */}
                        <div className="absolute left-4 top-4 w-32">
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.2 + 0.3 }}
                                className="flex flex-col"
                            >
                                <span className="text-[10px] text-cyan-500 font-mono tracking-tighter">{region.code}</span>
                                <span className="text-white text-xs font-bold tracking-wide shadow-black drop-shadow-md">{region.label}</span>
                            </motion.div>

                            {/* Extended Mode: Show Ladder Metrics */}
                            {extended && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    transition={{ delay: 1.5 + (i * 0.1) }}
                                    className="mt-1 bg-slate-900/90 border border-white/10 p-1.5 rounded flex gap-2 w-fit backdrop-blur-md"
                                >
                                    {['Novice', 'Pro'].map((tier, idx) => (
                                        <div key={tier} className="flex flex-col items-center">
                                            <div className="w-8 h-1 bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    className="h-full bg-cyan-500"
                                                    initial={{ width: 0 }}
                                                    animate={{ width: idx === 0 ? '80%' : '30%' }}
                                                    transition={{ delay: 2 + i * 0.1, duration: 1 }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* Legend */}
            <div className="flex gap-4 opacity-50">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-cyan-400 rounded-full" />
                    <span className="text-[10px] text-white">ACTIVE HUB</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 border border-cyan-500 rounded-full" />
                    <span className="text-[10px] text-white">EXPANSION ZONE</span>
                </div>
            </div>
        </div>
    );
};

export default WorldRegionsMap;
