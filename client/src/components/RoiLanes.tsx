import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DollarSign, Users, Target, Megaphone, Trophy, ArrowRight, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface RoiLane {
    id: string;
    icon: React.ElementType;
    title: string;
    subtitle: string;
    description: string;
    benefits: string[];
    color: string;
    stat?: string;
}

const LANES: RoiLane[] = [
    {
        id: 'sponsorship',
        icon: DollarSign,
        title: 'Sponsorship',
        subtitle: 'Monetize Attention',
        description: 'Turn automated content into premium inventory. Sell placements across the broadcast, dashboard, tournament segments, and social clips.',
        benefits: [
            'Dashboard banner & takeover slots',
            'In-stream logo overlays & segment sponsors',
            'Podcast & short-form ad insertions'
        ],
        color: 'from-green-400 to-emerald-500',
        stat: '12+ Platforms'
    },
    {
        id: 'offset',
        icon: Users,
        title: 'Employee Offset',
        subtitle: 'Automated Operations',
        description: 'Replace entire operational teams with our autonomous engine. Content production, moderation, and support handles itself with human-in-the-loop oversight.',
        benefits: [
            'Replace 6+ content production roles',
            'Automated 24/7 community moderation',
            'Zero-touch tournament administration'
        ],
        color: 'from-blue-400 to-indigo-500',
        stat: '-6 Headcount'
    },
    {
        id: 'acquisition',
        icon: Target,
        title: 'Acquisition',
        subtitle: 'Exclusive Funnel',
        description: 'The league is an exclusive acquisition engine. Viewers become verified players, and player onboarding seamlessly converts them into your clients.',
        benefits: [
            'Gamified signup increases traffic conversion',
            'Verification filters for high-quality leads',
            'One-click onboarding into your platform'
        ],
        color: 'from-orange-400 to-red-500',
        stat: '3x Conversion'
    },
    {
        id: 'amplification',
        icon: Megaphone,
        title: 'Amplification',
        subtitle: 'Always-On Brand',
        description: 'Dominate the narrative with high-frequency content. Your brand stays top-of-mind across every social channel without lifting a finger.',
        benefits: [
            'Daily podcasts & video shorts',
            'Context-aware social replies',
            'Multilingual content expansion'
        ],
        color: 'from-purple-400 to-pink-500',
        stat: 'Daily Content'
    },
    {
        id: 'ownership',
        icon: Trophy,
        title: 'Ownership',
        subtitle: 'Category Equity',
        description: 'Don’t just participate—own the sport. As the exclusive partner, you capture the equity of the entire "Finance Esports" category.',
        benefits: [
            'First-mover advantage in a new sector',
            'Own the de facto standard league',
            'Long-term enterprise value accretion'
        ],
        color: 'from-amber-400 to-yellow-500',
        stat: 'Equity Upside'
    }
];

export function RoiLanes() {
    const [activeLaneIndex, setActiveLaneIndex] = useState(0);

    return (
        <div className="w-full max-w-5xl mx-auto">
            {/* Mobile/Tablet vertical layout */}
            <div className="md:hidden space-y-4">
                {LANES.map((lane, idx) => (
                    <div
                        key={lane.id}
                        onClick={() => setActiveLaneIndex(idx)}
                        className={`p-4 rounded-xl border transition-all ${activeLaneIndex === idx
                                ? 'bg-white/10 border-cyan-500/50'
                                : 'bg-white/5 border-white/10'
                            }`}
                    >
                        <div className="flex items-center gap-3 mb-2">
                            <div className={`p-2 rounded-lg bg-gradient-to-br ${lane.color}`}>
                                <lane.icon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <div className="font-bold text-white">{lane.title}</div>
                                <div className="text-white/60 text-xs">{lane.subtitle}</div>
                            </div>
                        </div>
                        {activeLaneIndex === idx && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="pt-2 text-sm text-white/80"
                            >
                                {lane.description}
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>

            {/* Desktop Tabs Layout */}
            <div className="hidden md:block">
                {/* Tabs */}
                <div className="flex justify-between items-center bg-white/5 rounded-2xl p-1 mb-8 border border-white/10">
                    {LANES.map((lane, idx) => {
                        const isActive = activeLaneIndex === idx;
                        return (
                            <button
                                key={lane.id}
                                onClick={() => setActiveLaneIndex(idx)}
                                className={`relative flex-1 flex flex-col items-center py-4 px-2 rounded-xl transition-all duration-300 ${isActive ? 'text-white' : 'text-white/40 hover:text-white/60'
                                    }`}
                            >
                                {isActive && (
                                    <motion.div
                                        layoutId="activeTab"
                                        className="absolute inset-0 bg-white/10 rounded-xl border border-white/10"
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                                    />
                                )}
                                <span className="relative z-10 font-bold mb-1 text-sm tracking-wide">{lane.title}</span>
                                <span className="relative z-10 text-[10px] uppercase tracking-wider opacity-60">{lane.subtitle}</span>
                            </button>
                        );
                    })}
                </div>

                {/* Content Area */}
                <div className="relative min-h-[400px]">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeLaneIndex}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="grid grid-cols-2 gap-12 items-center"
                        >
                            {/* Left: Text Content */}
                            <div className="space-y-6">
                                <div className="space-y-2">
                                    <div className={`inline-block px-3 py-1 rounded-full text-xs font-bold bg-gradient-to-r ${LANES[activeLaneIndex].color} text-white shadow-lg`}>
                                        ROI LANE #{activeLaneIndex + 1}
                                    </div>
                                    <h3 className="text-4xl font-display font-bold text-white">
                                        {LANES[activeLaneIndex].title}
                                    </h3>
                                    <p className="text-white/60 text-lg leading-relaxed">
                                        {LANES[activeLaneIndex].description}
                                    </p>
                                </div>

                                <div className="space-y-3">
                                    {LANES[activeLaneIndex].benefits.map((benefit, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.1 * i }}
                                            className="flex items-center gap-3"
                                        >
                                            <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center border border-white/10 shrink-0">
                                                <Check className="w-3 h-3 text-cyan-400" />
                                            </div>
                                            <span className="text-white/80">{benefit}</span>
                                        </motion.div>
                                    ))}
                                </div>

                                <div className="pt-4">
                                    <Button className="group bg-white/10 hover:bg-white/20 text-white border border-white/10">
                                        Explore Strategy
                                        <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                                    </Button>
                                </div>
                            </div>

                            {/* Right: Visual/Stat Card */}
                            <div className="relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-purple-500/20 to-pink-500/20 blur-3xl rounded-full opacity-30" />
                                <div className="relative bg-black/40 backdrop-blur-xl border border-white/10 rounded-3xl p-8 aspect-square flex flex-col items-center justify-center text-center">
                                    <div className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${LANES[activeLaneIndex].color} flex items-center justify-center mb-6 shadow-2xl`}>
                                        {(() => {
                                            const Icon = LANES[activeLaneIndex].icon;
                                            return <Icon className="w-10 h-10 text-white" />;
                                        })()}
                                    </div>
                                    <div className="text-5xl font-display font-bold text-white mb-2">
                                        {LANES[activeLaneIndex].stat}
                                    </div>
                                    <div className="text-white/40 uppercase tracking-widest text-sm">
                                        Projected Impact
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
