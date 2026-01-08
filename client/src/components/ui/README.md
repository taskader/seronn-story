# Dayrade V2 Design System

Global UI components following the premium, minimal aesthetic.

**Design Language:** Bloomberg Terminal meets esports  
**Colors:** Monochrome base (#000000, #FFFFFF) + Electric cyan accent (#22D3EE)  
**Tone:** Professional, data-driven, high-conversion focus

---

## Components

### 🎯 Buttons

Three hierarchy levels for different action priorities:

```tsx
import { PrimaryButton, SecondaryButton, GhostButton } from '@/components/ui';

// Primary - White background, high contrast, main CTAs
<PrimaryButton size="lg" icon={ArrowRight}>
  Request Vault Access
</PrimaryButton>

// Secondary - Outlined, lower emphasis
<SecondaryButton size="md" icon={Calendar} iconPosition="left">
  Schedule the Architect
</SecondaryButton>

// Ghost - Minimal, lowest emphasis
<GhostButton size="sm">
  Learn More
</GhostButton>
```

**Sizes:** `sm` | `md` | `lg`  
**Icon position:** `left` | `right`

---

### 📋 Section Title

Structured heading blocks with optional eyebrow and subtitle:

```tsx
import { SectionTitle } from '@/components/ui';

<SectionTitle 
  eyebrow="The Promise"
  title="We replace expensive human media ops with an autonomous acquisition engine"
  subtitle="Market day content factory plus live tournaments plus rewards loops"
  icon={Zap}
  align="center"
/>
```

**Pattern:** [Icon] Eyebrow (cyan) → Title (h2) → Subtitle (muted)

---

### 📊 Stat Tile

Display key metrics and statistics:

```tsx
import { StatTile } from '@/components/ui';

<StatTile 
  value="$2.16M"
  label="Year 1 Total Contract Value"
  description="vs. $4.6M traditional"
  icon={DollarSign}
  variant="cyan"
  size="md"
/>
```

**Variants:** `default` | `cyan` | `red` | `green`  
**Sizes:** `sm` | `md` | `lg`

---

### 🎴 Cards

Four variants for different contexts:

```tsx
import { Card, HighlightedCard, DangerCard, SuccessCard } from '@/components/ui';

// Default - Standard container
<Card title="Feature" description="Details" icon={Code}>
  Content goes here
</Card>

// Highlighted - Featured content with cyan accent
<HighlightedCard title="Important" icon={Zap} hoverable onClick={handleClick}>
  Primary focus content
</HighlightedCard>

// Success - Positive metrics
<SuccessCard title="Achievement" icon={CheckCircle}>
  Positive outcome
</SuccessCard>

// Danger - Warnings, cost comparisons
<DangerCard title="Warning" icon={AlertTriangle}>
  Traditional approach costs
</DangerCard>
```

**Props:** `hoverable` | `onClick` for interactivity

---

### 🏷️ Icon Chip

Compact indicators with icon, label, and optional count:

```tsx
import { IconChip } from '@/components/ui';

<IconChip 
  icon={Users} 
  label="16 FTEs" 
  count="53" 
  variant="cyan" 
  size="md"
  onClick={handleClick}
/>
```

**Variants:** `default` | `cyan` | `success` | `warning` | `danger`  
**Sizes:** `sm` | `md` | `lg`

---

### 🔀 Toggle Switch

2-state or 3-state mode switchers:

```tsx
import { ToggleSwitch } from '@/components/ui';

// 2-state
<ToggleSwitch 
  options={[
    { value: 'market-days', label: 'Market Days' },
    { value: 'expanded', label: 'Expanded' }
  ]}
  value={mode}
  onChange={setMode}
  size="md"
/>

// 3-state with descriptions
<ToggleSwitch 
  options={[
    { value: 'timeline', label: 'Timeline', description: 'Visual flow' },
    { value: 'table', label: 'Table', description: 'Data grid' },
    { value: 'chart', label: 'Chart', description: 'Analytics' }
  ]}
  value={view}
  onChange={setView}
/>
```

**Sizes:** `sm` | `md` | `lg`

---

### 📑 Tab Bar

Navigation tabs with two visual styles:

```tsx
import { TabBar } from '@/components/ui';

// Default variant (underline indicator)
<TabBar 
  tabs={[
    { id: 'overview', label: 'Overview', icon: Code },
    { id: 'details', label: 'Details', badge: '3' },
    { id: 'settings', label: 'Settings', disabled: true }
  ]}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  variant="default"
/>

// Vault variant (contained style)
<TabBar 
  tabs={[...]}
  activeTab={activeTab}
  onTabChange={setActiveTab}
  variant="vault"
/>
```

**Variants:** `default` (underline) | `vault` (contained)

---

### 📝 Typography

Semantic text components for consistent messaging:

```tsx
import { Eyebrow, OutcomeStatement, Label, Footnote } from '@/components/ui';

// Eyebrow - Section labels
<Eyebrow>The Promise</Eyebrow>

// Outcome Statement - Benefit statements
<OutcomeStatement>
  Market day content factory plus live tournaments plus rewards loops
</OutcomeStatement>

// Label - Form labels, metric descriptions
<Label variant="default">Year 1 Total Contract Value</Label>
<Label variant="muted">Helper text</Label>

// Footnote - Legal, disclaimers, small context
<Footnote variant="default">Password access provided after meeting booking</Footnote>
<Footnote variant="muted">All costs are Year 1 estimates</Footnote>
<Footnote variant="cyan">Market days: Monday-Friday 9:30 AM - 4:00 PM ET</Footnote>
```

---

## Usage

### Import Components

```tsx
// Individual imports
import { PrimaryButton, SectionTitle, StatTile } from '@/components/ui';

// Or import from specific files
import { PrimaryButton } from '@/components/ui/Button';
```

### View Showcase

To see all components in action:

```tsx
import { DesignSystemShowcase } from '@/components/ui/DesignSystemShowcase';

// Render in your app
<DesignSystemShowcase />
```

---

## Design Principles

1. **Minimal & Premium** - Like Linear and Stripe, every pixel serves a purpose
2. **Hierarchy Through Contrast** - White on black for primary, subtle borders for secondary
3. **Electric Cyan Accent** - #22D3EE used sparingly for active states and highlights
4. **Consistent Spacing** - 8px grid system, generous white space
5. **Short Outcome Statements** - No long paragraphs, only outcome-driven copy
6. **Bloomberg Terminal Precision** - Data-driven, professional, authoritative
7. **Esports Energy** - Dynamic animations, competitive edge, engagement focus

---

## Color Palette

```
Background:   #000000 (Pure black)
Text:         #FFFFFF (White)
              rgba(255,255,255,0.8) (80% white)
              rgba(255,255,255,0.6) (60% white - body text)
              rgba(255,255,255,0.4) (40% white - muted)
              rgba(255,255,255,0.2) (20% white - borders)
              
Accent:       #22D3EE (Electric cyan)
              rgba(34,211,238,0.4) (Cyan 40% - subtle)
              rgba(34,211,238,0.1) (Cyan 10% - backgrounds)

Success:      #10B981 (Green)
Warning:      #F59E0B (Yellow)
Danger:       #EF4444 (Red)
```

---

## Key Phrases (Brand Consistency)

Always use these exact terms:

- **Dayrade V2** (not "Dayrade 2" or "V2" alone)
- **Market days** (not "market hours" or "trading hours")
- **Year 1 Total Contract Value** (not "first year cost" or "Y1 TCV")
- **Autonomous** (emphasize zero staff)
- **Market day broadcasts** (not "daily shows")
- **Viral growth loops** (not "viral marketing")
- **Career mode retention** (gaming metaphor)
- **Users become advocates** (flywheel concept)
- **Partner owns V2** (unique value prop)

---

## File Structure

```
/components/ui/
├── index.ts                    # Main export file
├── Button.tsx                  # Primary, Secondary, Ghost buttons
├── SectionTitle.tsx            # Section heading block
├── StatTile.tsx                # Metric display tiles
├── Card.tsx                    # Card variants
├── IconChip.tsx                # Tag/badge component
├── ToggleSwitch.tsx            # 2/3-state toggle
├── TabBar.tsx                  # Navigation tabs
├── Typography.tsx              # Text styles (Footnote, Eyebrow, etc.)
├── DesignSystemShowcase.tsx    # Interactive component demo
└── README.md                   # This file
```

---

**Built for C-level executives • High-conversion focus • Bloomberg Terminal meets esports**
