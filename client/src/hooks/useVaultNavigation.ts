import { useLocation } from "wouter";

export function useVaultNavigation() {
    const [, setLocation] = useLocation();

    const routeMap: Record<string, string> = {
        'vault-home': '/vault',
        'vault-journey': '/vault/journey',
        'vault-operations': '/vault/operations',
        'vault-economics': '/vault/economics',
        'vault-content-factory': '/vault/content',
        'vault-social-engine': '/vault/social',
        'vault-live-tournaments': '/vault/tournament',
        'vault-tech-architecture': '/vault/tech',
        'vault-activation-plan': '/vault/activation',
        'vault-rewards-growth': '/vault/rewards',
        'vault-identity-merch': '/vault/identity',
        'vault-feature-library': '/vault/features',
        'vault-component-library': '/vault/components',
        'vault-website-conversion': '/vault/conversion',
        'vault-faq': '/vault/faq',
        'vault-team': '/vault/tech', // Mapped based on previous observation
        'vault-legal': '/vault/faq', // Mapped based on previous observation
        'vault-player-cards': '/vault/identity', // Mapped based on previous observation
        'vault-roadmap': '/vault/activation', // Mapped based on previous observation
        'vault-metrics': '/vault/economics', // Mapped based on previous observation
    };

    const onNavigate = (pageId: string) => {
        const route = routeMap[pageId];
        if (route) {
            setLocation(route);
        } else {
            console.warn(`No route found for pageId: ${pageId}`);
            // Fallback or stay on page
        }
    };

    return { onNavigate };
}
