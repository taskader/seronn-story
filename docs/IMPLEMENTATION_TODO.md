# Implementation To-Do List

## P0: Critical Fixes (Must Do)

- [ ] **Fix ROI Pillars Copy**: Replace placeholder Lorem Ipsum/generic text in `ROIPillars.tsx` with real value props.
- [ ] **Restore Visuals**: The `PodcastStudio` and `LeagueLadder` components are currently weak/static. Re-implement or import better assets.
- [ ] **Mobile Responsive Check**: Verify `TrafficGravity` and `FilmStrip` don't break on iPhone screens (currently wide overflows).

## P1: Narrative Polish

- [ ] **Expand Narration Scripts**: Rewrite `seronnDayradeLanding.ts` `narration.text` fields to be 2-3 sentences each.
- [ ] **Better Voice**: Switch from `window.speechSynthesis` to a pre-fetched MP3 system or a better TTS API key.
- [ ] **Industry Specifics**: Add more explicit text overrides for "Crypto Casino" mode (currently too similar to Broker).

## P2: Vault Expansion

- [ ] **Flesh out Economics**: The `VaultEconomics` page is sparse. Add a calculator or spreadsheet view.
- [ ] **Real Gating**: Connect `AccessContext` to a simple backend check instead of purely client-side logic.
- [ ] **Downloadable Assets**: Add a "Press Kit" or "Brand Assets" section in the Vault with real ZIP downloads.

## P3: Nice to Have

- [ ] **Sound Effects**: Add subtle "whoosh" or "click" sounds on scroll triggers (AudioContext).
- [ ] **Confetti on Join**: Add particle effects when clicking "Apply".
- [ ] **Dark Mode Toggle**: (Low priority as the brand is inherently Dark Mode).
