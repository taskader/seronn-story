# Voice & Narration Spec

## Goal
The audio track should feel like a **Netflix Documentary** or a **High-End Tech Keynote**. It should not sound like a default robotic screen reader.

## Requirements

1.  **Tone**: Confident, deep, paced, "Presenter" style. Male aesthetic preferred for this brand alignment (Sports/Action).
2.  **Behavior**:
    -   **Auto-Play**: Only if user has explicitly enabled "Audio Mode".
    -   **Interrupt**: Scrolling to a new section immediately stops the previous line and starts the new one.
    -   **Sync**: If "Auto-Scroll" is on, the page waits for the audio to finish before scrolling.

## Technical Implementation

### Current State
Using `window.speechSynthesis` (Web Speech API).
-   *Pros*: Free, no network lag.
-   *Cons*: Quality varies wildly by user OS. "Google UK English Male" is decent, but others are robotic.

### Recommended Upgrade (ElevenLabs)
Switch to pre-rendered MP3s for the fixed pitch content.

1.  **Generate**: Use ElevenLabs "Adam" or "Antoni" voice for all 20 steps.
2.  **Store**: `/public/audio/step_01.mp3`, `/public/audio/step_02.mp3`...
3.  **Code Change**:
    Modify `PitchLanding.tsx`:
    ```typescript
    // instead of speechRef.current.speak(utterance)
    const audio = new Audio(\`/audio/\${step.id}.mp3\`);
    audio.play();
    ```

## Scripting Guidelines

-   **Keep it Short**: Max 15 seconds per step.
-   **Conversational**: "And here's the best part..." instead of "Feature list item one."
-   **Call to Action**: The final audio should explicitly ask the user to "Click the apply button below."
