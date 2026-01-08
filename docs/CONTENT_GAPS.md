# Content Gaps & Missing Assets

## Scrollytelling Visuals

| Section / Component | Status | Missing Elements |
| :--- | :--- | :--- |
| `PodcastStudio` | **Static** | Uses a placeholder. Needs full stylized animation of a podcast setup. |
| `LeagueLadder` | **Basic** | Needs more dynamic motion to show players climbing ranks. |
| `RewardsLoop` | **Basic** | Needs to visually better represent the "Token/Credit" flow back to user. |
| `AccessGate` | **Partial** | Animation of the gate opening is stiff. |

## Text & Copy

-   **Intro / Hook**: Strong, but generic industry terms. Needs more "punch" specific to Dayrade's unique vibe.
-   **ROI Pillars**: Currently uses generic "placeholder" text in `ROIPillars.tsx`. Needs specific financial modeling examples.
-   **Vault Pages**: Many vault pages (e.g., `VaultActivation`) are just skeletons with "Coming Soon" or generic lists.

## Narration (Audio)

-   **Voice**: Currently relies on browser default. Needs a custom ElevenLabs or similar high-quality integration for a "TV Presenter" feel.
-   **Scripts**: The narration text in `seronnDayradeLanding.ts` is brief. Needs to be expanded to full paragraphs for a true "audiobook" experience.

## Proof Points

-   **Modals**: The "View Example" buttons often open empty modals or placeholders. We need:
    -   Real clip examples (mp4).
    -   Real screenshot of the admin dashboard.
    -   Real example of a "Payout Confirmation" email.
