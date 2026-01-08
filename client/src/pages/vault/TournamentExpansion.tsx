import { useLocation } from "wouter";
import { ScrollytellingProvider } from '@/context/ScrollytellingContext';
import { ScrollytellingPage } from '@/components/ScrollytellingPage';
import { tournamentExpansionJourney } from '@/content/journeys/vaultTournamentExpansion';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';
import {
    CalendarLanes,
    CustomFormatsOverlay,
    GlobeTimeBand,
    WorldRegionsMap,
    ChampionsBracket,
    AssetLeagueSelector,
    ScaleOutcomeStack
} from '@/components/illustrations';

// Local Visual Registry for this specific journey
const TOURNAMENT_VISUAL_REGISTRY = {
    'CalendarLanes': CalendarLanes,
    'CustomFormatsOverlay': CustomFormatsOverlay,
    'GlobeTimeBand': GlobeTimeBand,
    'WorldRegionsMap': WorldRegionsMap,
    'WorldRegionsMapExtended': () => <WorldRegionsMap extended={true} />,
    'ChampionsBracket': ChampionsBracket,
    'AssetLeagueSelector': AssetLeagueSelector,
    'ScaleOutcomeStack': ScaleOutcomeStack
};

// Local visual registry passed to the enhanced ScrollytellingPage

const TournamentExpansionContent = () => {
    const [, setLocation] = useLocation();

    return (
        <div className="relative w-full h-full">
            {/* Nav Back */}
            <div className="absolute top-6 left-6 z-50">
                <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setLocation('/vault')}
                    className="text-white/40 hover:text-white"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Back to Vault
                </Button>
            </div>

            {/* Scrollytelling Engine */}
            <ScrollytellingPage
                journey={tournamentExpansionJourney}
                heroTitle={tournamentExpansionJourney.title}
                heroSubtitle={tournamentExpansionJourney.subtitle || ''}
                // @ts-ignore - We will add this prop next
                visualRegistry={TOURNAMENT_VISUAL_REGISTRY}
            />
        </div>
    );
};

export default function TournamentExpansion() {
    return (
        <ScrollytellingProvider journey={tournamentExpansionJourney}>
            <TournamentExpansionContent />
        </ScrollytellingProvider>
    );
}
