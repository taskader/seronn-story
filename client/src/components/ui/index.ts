/**
 * Dayrade V2 Design System
 * 
 * Global UI components following the premium, minimal aesthetic
 * Design language: Bloomberg Terminal meets esports
 * Colors: Monochrome base + Electric cyan accent (#22D3EE)
 * 
 * Usage:
 * import { PrimaryButton, SectionTitle, StatTile } from '@/components/ui';
 */

// Buttons
export { 
  PrimaryButton, 
  SecondaryButton, 
  GhostButton,
  type ButtonProps 
} from './Button';

// Layout & Structure
export { 
  SectionTitle,
  type SectionTitleProps 
} from './SectionTitle';

export { 
  Card, 
  HighlightedCard, 
  DangerCard, 
  SuccessCard,
  type CardProps 
} from './Card';

// Data Display
export { 
  StatTile,
  type StatTileProps 
} from './StatTile';

export { 
  IconChip,
  type IconChipProps 
} from './IconChip';

// Controls
export { 
  ToggleSwitch,
  type ToggleSwitchProps,
  type ToggleSwitchOption 
} from './ToggleSwitch';

export { 
  TabBar,
  type TabBarProps,
  type TabBarItem 
} from './TabBar';

// Typography
export { 
  Footnote,
  Eyebrow,
  OutcomeStatement,
  Label,
  type FootnoteProps,
  type EyebrowProps,
  type OutcomeStatementProps,
  type LabelProps 
} from './Typography';
