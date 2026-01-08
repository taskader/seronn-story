# Seronn Story - Review Packet

## 1. Current Live Flow

The visitor journey consists of two main experiences:

1.  **Public Pitch (Scrollytelling)**:
    -   **Entry**: `http://localhost:5173/`
    -   **Experience**: A continuous vertical scroll pitch deck with animated visual components and optional AI-narrated audio track.
    -   **Industry Toggle**: User can toggle between "Prop Firm", "Broker/Exchange", and "Crypto Casino" modes which subtly alters text copy.
    -   **Gate**: The bottom of the scroll hits an "apply" CTA.

2.  **Partner Vault (Private/Gated)**:
    -   **Entry**: Requires an access token (e.g., `/access/SECRET_TOKEN`) or setting `vaultAccess=true` in localStorage.
    -   **Experience**: A "Dayrade" branded internal dashboard with deep-dive documentation on operations, tech, and rewards.
    -   **Navigation**: Dedicated sidebar navigation in the Vault.

## 2. Route Map (Client)

Defined in `client/src/App.tsx`.

| Route | Component | Purpose |
| :--- | :--- | :--- |
| `/` | `PitchLanding.tsx` | Main public scrollytelling deck. |
| `/apply` | `Apply.tsx` | Partner application form (currently static). |
| `/terms` | `Terms.tsx` | Public terms of service (unlocks after scrolling). |
| `/vault-access` | `VaultAccess.tsx` | Gate page requesting a password/token. |
| `/access/:token` | `AccessGrant.tsx` | Logic to validate token and grant vault access. |
| `/vault` | `VaultHome` | Vault dashboard overview. |
| `/vault/journey` | `VaultJourney` | Interactive user journey map. |
| `/vault/operations` | `VaultOperations` | Daily operations visualizer. |
| `/vault/content` | `VaultContent` | Content factory pipeline view. |
| `/vault/social` | `VaultSocial` | Social engine analytics view. |
| `/vault/conversion` | `VaultConversion` | Website conversion metrics. |
| `/vault/tournament` | `VaultTournament` | Live tournament setup view. |
| `/vault/rewards` | `VaultRewards` | Reward loop mechanics. |
| `/vault/identity` | `VaultIdentity` | Identity verification flows. |
| `/vault/economics` | `VaultEconomics` | Economic model breakdown. |
| `/vault/tech` | `VaultTech` | Technical architecture diagrams. |
| `/vault/components` | `VaultComponents` | **Component Library (Dev only)**. |

## 3. Narrative Component Inventory

Visuals used in `PitchLanding.tsx`.

| Visual Key | Component File | Description |
| :--- | :--- | :--- |
| `HeroStadium` | `illustrations/HeroStadium.tsx` | Opening visual, stadium metaphor. |
| `SourceCluster` | `SourceCluster.tsx` | Floating logos of traffic sources. |
| `TrafficGravity` | `narrative/TrafficGravity.tsx` | Particles flowing into a funnel. |
| `DistributionFanOut` | `narrative/DistributionFanOut.tsx` | One clip exploding to many platforms. |
| `ConversionStates` | `narrative/ConversionStates.tsx` | User state transitions (Locked -> Verified). |
| `FilmStrip` | `narrative/FilmStrip.tsx` | Scrolling horizontal rail of content clips. |
| `ViralClips` | `ViralClips.tsx` | Stack of "viral" video cards. |
| `Dashboard` | `Dashboard.tsx` | Mockup of the user tournament dashboard. |
| `AIEngine` | `AIEngine.tsx` | Abstract node graph of AI processing. |
| `ROIPillars` | `illustrations/ROIPillars.tsx` | 3 distinct ROI value props. |

## 4. Journey Schema Inventory

The source of truth for the copy and flow is **`client/src/content/pitch/seronnDayradeLanding.ts`**.

-   **Steps**: Array of `LandingStep` objects.
-   **Structure**:
    -   `id`: Unique slug.
    -   `bigLines`: Huge display text.
    -   `bodyBullets`: Support copy.
    -   `visualKey`: Maps to `VISUAL_REGISTRY` in `PitchLanding.tsx`.
    -   `narration`: `{ text: "..." }` script for TTS.
    -   `industryOverrides`: Dictionary for 'prop', 'broker', 'crypto' copy variants.

## 5. Audio System Inventory

-   **Controller**: `client/src/components/AudioControls.tsx`
-   **Engine**: Browser native `window.speechSynthesis` (Web Speech API).
-   **Logic**:
    -   `PitchLanding.tsx` contains the `speakNarration` function.
    -   It attempts to find a "Male / UK / Deep" voice.
    -   Auto-advances scroll when narration finishes if `autoMode` is true.
-   **Trigger**:
    -   User must verify audio enable (click).
    -   Audio fires `useEffect` on `currentSection` change.

## 6. Auth & Gating Inventory

-   **Context**: `client/src/context/AccessContext.tsx`.
-   **Storage**: `localStorage.getItem('dayrade_access_token')`.
-   **Guard**: `VaultGuard` component in `App.tsx` wraps all `/vault/*` routes.
-   **Missing**: Real backend validation. Currently assumes any token stored is valid (client-side only).

## 7. Industry Variants

-   **Selector**: `client/src/components/IndustrySelector.tsx`.
-   **Implementation**:
    -   State `industry` lives in `PitchLanding.tsx` (top level).
    -   Passed down to `getStepContent` helper which merges `industryOverrides` over base content.

## 8. Known Problems & No IP Leakage

-   **Missing Illustrations:** Many components (e.g., `PodcastStudio`) are static or placeholders.
-   **Shallow Copy:** "ROI Pillars" text is generic.
-   **No IP Leakage:** This repository is for **demonstration / pitch purposes only**. It does not contain the actual proprietary trading engine, real user data, or live production keys. It is a "shell" that explains the value proposition.
