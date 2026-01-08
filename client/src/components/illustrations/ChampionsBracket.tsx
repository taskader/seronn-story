import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

export const ChampionsBracket = () => {
    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-4 md:p-8">
            <h3 className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4">GLOBAL CHAMPIONSHIP</h3>

            <div className="w-full max-w-4xl flex items-center justify-center relative">
                {/* SVG Connections Layer */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid meet">
                    <defs>
                        <linearGradient id="bracketGradient" x1="0" y1="0" x2="1" y2="0">
                            <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
                            <stop offset="100%" stopColor="rgba(34,211,238,0.5)" />
                        </linearGradient>
                    </defs>

                    {/* Top Bracket Path */}
                    <motion.path
                        d="M150,80 L250,80 L250,150 L350,150"
                        fill="none"
                        stroke="url(#bracketGradient)"
                        strokeWidth="2"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                    />

                    {/* Bottom Bracket Path */}
                    <motion.path
                        d="M150,220 L250,220 L250,150 L350,150"
                        fill="none"
                        stroke="url(#bracketGradient)"
                        strokeWidth="2"
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut", delay: 0.2 }}
                    />

                    {/* Traveling Particle */}
                    <circle r="3" fill="#22D3EE">
                        <animateMotion
                            repeatCount="indefinite"
                            dur="3s"
                            path="M150,80 L250,80 L250,150 L350,150"
                        />
                    </circle>
                    <circle r="3" fill="#22D3EE">
                        <animateMotion
                            repeatCount="indefinite"
                            dur="3s"
                            path="M150,220 L250,220 L250,150 L350,150"
                        />
                    </circle>
                </svg>

                <div className="relative z-10 flex gap-12 md:gap-24 items-center">
                    {/* Round 1 Column */}
                    <div className="flex flex-col gap-24">
                        <MatchCard seed={1} region="NA" name="Alpha Squad" delay={0} />
                        <MatchCard seed={3} region="EU" name="Nexus Prime" delay={0.2} />
                    </div>

                    {/* Final Column */}
                    <div className="flex items-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 1 }}
                            className="relative w-48 h-24 bg-gradient-to-br from-slate-900 to-black border border-cyan-500 rounded-xl flex items-center justify-center shadow-[0_0_50px_rgba(34,211,238,0.15)] overflow-hidden"
                        >
                            {/* Shine effect */}
                            <motion.div
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ repeat: Infinity, duration: 3, delay: 2 }}
                            />

                            <div className="flex flex-col items-center gap-2 relative z-10">
                                <Trophy className="w-8 h-8 text-yellow-400 drop-shadow-[0_0_10px_rgba(250,204,21,0.5)]" />
                                <div className="text-center">
                                    <div className="text-[10px] text-cyan-400 uppercase tracking-widest font-bold">Season Champion</div>
                                    <div className="text-white font-display text-sm tracking-wide">TBD</div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>

            <p className="text-cyan-400 font-mono text-xs opacity-60">
                LIVE FINALS • LAS VEGAS
            </p>
        </div>
    );
};

const MatchCard = ({ seed, region, name, delay }: { seed: number, region: string, name: string, delay: number }) => (
    <motion.div
        initial={{ x: -20, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay }}
        className="w-40 h-16 bg-slate-900/80 border border-white/10 rounded-lg flex flex-col justify-center px-4 relative overflow-hidden backdrop-blur-sm"
    >
        <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] text-white/40">{region} • #{seed}</span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
        </div>
        <div className="text-white font-medium text-sm truncate">{name}</div>

        {/* Progress Bar under match */}
        <div className="absolute bottom-0 left-0 w-full h-0.5 bg-white/10">
            <motion.div
                className="h-full bg-cyan-500"
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ duration: 2, delay: delay + 0.5 }}
            />
        </div>
    </motion.div>
);

export default ChampionsBracket;
