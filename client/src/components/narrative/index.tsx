/**
 * Narrative Timeline Component Family
 * 
 * Reusable visual storytelling components for explaining complex operations
 * with minimal text. These components should be used across multiple pages
 * to maintain a consistent narrative visual language.
 * 
 * Component Types:
 * 
 * 1. NarrativeTimeline - Vertical scrollytelling with progress tracking
 *    Use for: Sequential processes, stage-by-stage journeys
 * 
 * 2. FilmStrip - Horizontal episode timeline with highlight windows
 *    Use for: Showing content across time, identifying key moments
 * 
 * 3. ClipExtractionOverlay - Visual showing highlights becoming clips
 *    Use for: AI processing, content transformation workflows
 * 
 * 4. DistributionFanOut - Clips spreading to multiple platforms
 *    Use for: Multi-channel distribution, platform strategy
 * 
 * 5. TrafficGravity - Eyeballs/traffic flowing into website
 *    Use for: Acquisition funnels, traffic sources, viral mechanics
 * 
 * 6. ConversionStates - User journey states with conversion metrics
 *    Use for: Onboarding flows, conversion optimization, user progression
 * 
 * Design Principles:
 * - Minimal text, maximum visual clarity
 * - Consistent color coding (cyan for content, purple for distribution, green for growth)
 * - Animated to reveal complexity progressively
 * - Scroll-driven where appropriate
 * - Mobile responsive
 */

export { NarrativeTimeline } from './NarrativeTimeline';
export type { TimelineNode } from './NarrativeTimeline';

export { FilmStrip } from './FilmStrip';
export type { FilmFrame } from './FilmStrip';

export { ClipExtractionOverlay } from './ClipExtractionOverlay';
export type { ExtractedClip } from './ClipExtractionOverlay';

export { DistributionFanOut } from './DistributionFanOut';
export type { PlatformDistribution } from './DistributionFanOut';

export { TrafficGravity } from './TrafficGravity';
export type { TrafficSource } from './TrafficGravity';

export { ConversionStates } from './ConversionStates';
export type { ConversionState } from './ConversionStates';

export { ConversionLadder } from './ConversionLadder';

export { 
  EpisodeTimelineThumbnail,
  ClipPreviewThumbnail,
  SocialPostThumbnail,
  DashboardThumbnail,
  VerificationBadgeThumbnail
} from './MicroThumbnails';