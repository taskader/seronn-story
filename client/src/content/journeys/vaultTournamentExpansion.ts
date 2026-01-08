import { JourneyData, JourneySection } from './types';

export const tournamentExpansionJourney: JourneyData = {
    id: 'tournament-expansion',
    name: 'Tournament Expansion',
    title: 'Tournament Expansion',
    subtitle: 'From three tournaments to a global, multi-league sport',
    sections: [
        {
            id: 'core-lanes',
            title: 'Three Live Lanes',
            shortSubtitle: 'Core Structure',
            narrationScript: "Dayrade starts with three tournament lanes running in parallel. Novice, Enthusiast, and Pro. Each lane has its own leaderboard, its own narrative, and its own reason to come back. This is the foundation: a sport-like structure built around the markets.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/01.mp3',
            componentId: 'CalendarLanes',
            steps: [
                {
                    headline: 'Three divisions running in parallel',
                    body: 'Dayrade launches with three sequential tournaments aligned to skill level: Novice, Enthusiast, and Pro. Each division is a live competitive lane with its own storyline, rankings, and highlights.',
                }
            ],
            roiCallouts: []
        },
        {
            id: 'custom-formats',
            title: 'Custom Formats',
            shortSubtitle: 'Flexibility',
            narrationScript: "The three core lanes are only the start. Custom tournaments are already supported, so the league can introduce special formats that keep the experience fresh. Think theme weeks, risk discipline challenges, sector showdowns, or team battles. Same engine, different game.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/02.mp3',
            componentId: 'CustomFormatsOverlay',
            steps: [
                {
                    headline: 'Special formats without rebuilding',
                    body: 'Beyond the core lanes, Dayrade can run custom tournaments that change the rules, themes, and objectives. The platform supports these formats as first-class events, not one-off experiments.'
                }
            ],
            roiCallouts: []
        },
        {
            id: 'global-event',
            title: 'Global Event',
            shortSubtitle: 'Worldwide',
            narrationScript: "This is global by design. The league isn’t limited to a single audience or region. Participation and viewership can come from anywhere, while the broadcast and content engine keeps the experience alive across time zones.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/03.mp3',
            componentId: 'GlobeTimeBand',
            steps: [
                {
                    headline: 'A global event from day one',
                    body: 'The league is designed for a worldwide audience. Players and viewers can participate from anywhere while the broadcast and content engine keeps pace across time zones.'
                }
            ],
            roiCallouts: []
        },
        {
            id: 'regional-leagues',
            title: 'Regional Expansion',
            shortSubtitle: 'Localization',
            narrationScript: "As the league grows, it expands into regional circuits. North America, Europe, Asia, Latin America, Oceania. This is how a global sport becomes personal: local identity, local rivalries, and a clear pathway into the top tier.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/04.mp3',
            componentId: 'WorldRegionsMap',
            steps: [
                {
                    headline: 'Scale into regional leagues',
                    body: 'As participation grows, the league structure expands naturally into regional circuits. Local heroes, local storylines, and a steady pipeline into global finals.'
                }
            ],
            roiCallouts: []
        },
        {
            id: 'consistent-ladder',
            title: 'Consistent Ladder',
            shortSubtitle: 'Standardization',
            narrationScript: "Every region runs the same ladder: Novice, Enthusiast, Pro. Consistency matters. It makes progression obvious, it keeps competition fair, and it allows the league to scale without reinventing the format.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/05.mp3',
            componentId: 'WorldRegionsMapExtended', // Variant or reuse
            steps: [
                {
                    headline: 'Three divisions, replicated per region',
                    body: 'Each region runs the same three-division ladder. That consistency makes progression clear and keeps competition fair while expanding scale without reinventing the system.'
                }
            ],
            roiCallouts: []
        },
        {
            id: 'champions',
            title: 'Champions Bracket',
            shortSubtitle: 'Playoffs',
            narrationScript: "Regional champions advance into global playoffs. This is where the league becomes a real sport: seasons, finals, and moments worth watching live. These peaks drive the largest attention spikes and the highest-value sponsorship inventory.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/06.mp3',
            componentId: 'ChampionsBracket',
            steps: [
                {
                    headline: 'Inter-region finals and season moments',
                    body: 'Regional champions qualify for global playoffs. This is where the league becomes a marquee sport: seasons, finals, and moments that drive viewership and sponsorship demand.'
                }
            ],
            roiCallouts: []
        },
        {
            id: 'multi-asset',
            title: 'Multi-Asset',
            shortSubtitle: 'Asset Classes',
            narrationScript: "Dayrade starts with US equities. But the league engine is reusable. It can expand into crypto, FX, and other liquid markets over time. The structure remains consistent, only the playing field changes.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/07.mp3',
            componentId: 'AssetLeagueSelector',
            steps: [
                {
                    headline: 'Equities first, then crypto and FX',
                    body: 'The initial league runs on US equities. The same league engine can be replicated for crypto, FX, and other open, liquid markets as the ecosystem expands.'
                }
            ],
            roiCallouts: []
        },
        {
            id: 'flywheel',
            title: 'The Flywheel',
            shortSubtitle: 'Network Effects',
            narrationScript: "At scale, this becomes a flywheel. More competition creates more content. More content creates more audience. More audience creates more participants. That compound effect unlocks sponsorship inventory, customer acquisition, and brand amplification. And if it goes supernova, it becomes category ownership.",
            narrationAudioSrc: '/audio/vault/tournament-expansion/08.mp3',
            componentId: 'ScaleOutcomeStack',
            steps: [
                {
                    headline: 'A flywheel, not a one-off tournament',
                    body: 'Scale turns the league into a flywheel: more competition creates more content, which drives more audience, which drives more participants. That unlocks sponsorship inventory, customer acquisition, and brand gravity.'
                }
            ],
            roiCallouts: []
        }
    ],
    industryOverrides: {}
};
