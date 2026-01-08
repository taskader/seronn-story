import { JourneyData, JourneySection, IndustryType } from './types';

// Tech Deep Dive Journey
const TECH_DEEP_DIVE: JourneyData = {
    id: 'tech-deep-dive',
    name: 'Tech Deep Dive',
    title: 'Technology Architecture',
    subtitle: 'The Engine Behind the League',
    sections: [
        {
            id: 'ai-core',
            title: 'Autonomous AI Core',
            shortSubtitle: 'AI Engine',
            narrationScript: "Our proprietary AI engine handles the heavy lifting. From real-time commentary generation to automated camera directing, the system operates with minimal human intervention.",
            componentId: 'ai', // Maps to AIEngine
            steps: [
                { headline: 'Real-time Processing', body: 'Sub-second latency analysis of market data converted into narrative events.' },
                { headline: 'Narrative Generation', body: 'LLM-driven commentary generation with personality constraints and context awareness.' }
            ],
            roiCallouts: []
        },
        {
            id: 'viral-engine',
            title: 'Viral Clip Factory',
            shortSubtitle: 'Content Gen',
            narrationScript: "The system identifies high-emotion moments—big wins, crushing losses—and automatically packages them into vertical, platform-optimized clips instantly.",
            componentId: 'viral', // Maps to ViralClips
            steps: [
                { headline: 'Moment Detection', body: 'Algorithmic identification of peak volatility and trader reaction.' },
                { headline: 'Auto-Editing', body: 'Instant cropping, captioning, and branding of clips.' }
            ],
            roiCallouts: []
        }
    ],
    industryOverrides: {}
};

// Operations Journey
const OPERATIONS_MANUAL: JourneyData = {
    id: 'operations-manual',
    name: 'Operations Manual',
    title: 'Operational Excellence',
    subtitle: 'Compliance & Scale',
    sections: [
        {
            id: 'compliance-stack',
            title: 'Compliance First',
            shortSubtitle: 'Risk Mgmt',
            narrationScript: "Built for regulated environments. Our compliance gate ensures every trader is verified, and every trade is monitored for irregularities before it hits the leaderboard.",
            componentId: 'complianceGate',
            steps: [
                { headline: 'KYC/AML Integration', body: 'Seamless verification via major providers.' },
                { headline: 'Trade Surveillance', body: 'Real-time monitoring for wash trading and collusion.' }
            ],
            roiCallouts: []
        },
        {
            id: 'global-scale',
            title: 'Global Infrastructure',
            shortSubtitle: 'Scalability',
            narrationScript: "Deploy anywhere. Our distributed architecture ensures low-latency performance for traders in Tokyo, London, and New York simultaneously.",
            componentId: 'global',
            steps: [
                { headline: 'Region Sharding', body: 'Data residency compliance and latency optimization.' },
                { headline: 'Auto-Scaling', body: 'Infrastructure that grows with your tournament volume.' }
            ],
            roiCallouts: []
        }
    ],
    industryOverrides: {}
};

// Economics Journey (Locked Initially)
const DEAL_ECONOMICS: JourneyData = {
    id: 'deal-terms',
    name: 'Deal Economics',
    title: 'Partnership Economics',
    subtitle: 'Revenue & Equity',
    sections: [
        {
            id: 'rev-share',
            title: 'Revenue Sharing Model',
            shortSubtitle: 'Cash Flow',
            narrationScript: "We align our incentives with yours. You keep the majority of tournament entry increases, while we take a technology fee. It's simple, transparent, and profitable.",
            componentId: 'roiPillars', // Reusing ROI visualization
            steps: [
                { headline: '80/20 Split', body: 'Partner retains 80% of net tournament revenue.' },
                { headline: 'No Cap', body: 'Unlimited upside on expanding player pools.' }
            ],
            roiCallouts: []
        },
        {
            id: 'buyout-formula',
            title: 'The Exit Strategy',
            shortSubtitle: 'Buyout',
            narrationScript: "We build toward an exit. The contract includes a pre-defined buyout formula based on active player metrics, giving you a clear path to owning the IP entirely.",
            componentId: 'heroStadium',
            steps: [
                { headline: 'Multiplier Base', body: 'Valuation based on trailing 12-month active player average.' },
                { headline: '5-Year Term', body: 'Option to execute buyout starting year 3.' }
            ],
            roiCallouts: []
        }
    ],
    industryOverrides: {}
};

// Tournament Expansion Journey
const TOURNAMENT_EXPANSION: JourneyData = {
    id: 'tournament-expansion',
    name: 'Tournament Expansion',
    title: 'Tournament Expansion',
    subtitle: 'Global Scale & Multi-Asset',
    sections: [], // Content loaded in dedicated page
    industryOverrides: {}
};

export const VAULT_JOURNEYS = [TECH_DEEP_DIVE, OPERATIONS_MANUAL, DEAL_ECONOMICS, TOURNAMENT_EXPANSION];
