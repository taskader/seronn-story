import React from 'react';
import { motion } from 'framer-motion';

export const ScaleOutcomeStack = () => {
    const stack = [
        { label: 'More Regions', color: 'bg-slate-800' },
        { label: 'More Leagues', color: 'bg-slate-700' },
        { label: 'More Seasons', color: 'bg-slate-600' },
        { label: 'More Inventory', color: 'bg-cyan-900/50 border-cyan-500/50 border' }
    ];

    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-4 md:p-8">
            <h3 className="text-white/40 uppercase tracking-widest text-xs font-bold mb-8">THE FLYWHEEL</h3>

            <div className="relative flex flex-col-reverse items-center gap-1">
                {/* Base Plate */}
                <div className="w-48 h-2 bg-white/10 rounded-full mb-4" />

                {/* Stacking Blocks */}
                {stack.map((item, i) => (
                    <motion.div
                        key={item.label}
                        initial={{ y: -100, opacity: 0, scale: 0.9 }}
                        animate={{ y: 0, opacity: 1, scale: 1 }}
                        transition={{
                            delay: i * 0.2,
                            type: 'spring',
                            damping: 12,
                            stiffness: 100
                        }}
                        className={`w-40 h-12 rounded-lg flex items-center justify-center text-sm font-bold text-white shadow-lg ${item.color} border border-white/5 relative z-${i}`}
                    >
                        {item.label}

                        {/* Impact Ripple on land */}
                        <motion.div
                            initial={{ scale: 1, opacity: 0 }}
                            animate={{ scale: 1.5, opacity: [0, 0.5, 0] }}
                            transition={{ delay: i * 0.2 + 0.2, duration: 0.5 }}
                            className="absolute inset-0 border border-white/50 rounded-lg"
                        />
                    </motion.div>
                ))}
            </div>

            {/* Outcome Icons */}
            <div className="flex gap-8 mt-8">
                <OutcomeIcon label="Sponsorship" delay={1.5} />
                <OutcomeIcon label="Acquisition" delay={1.7} />
                <OutcomeIcon label="Brand" delay={1.9} />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.2 }}
                className="flex items-center gap-2 text-cyan-400 font-bold border border-cyan-500/30 px-4 py-2 rounded-full bg-cyan-950/30 mt-4"
            >
                <span>Category Ownership</span>
            </motion.div>
        </div>
    );
};

const OutcomeIcon = ({ label, delay }: { label: string, delay: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay }}
        className="flex flex-col items-center gap-2"
    >
        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
            <div className="w-2 h-2 bg-white/40 rounded-full" />
        </div>
        <span className="text-[10px] uppercase tracking-wide text-white/40">{label}</span>
    </motion.div>
);

export default ScaleOutcomeStack;
