# Design System Component Tree

Visual hierarchy and relationships between all UI components.

---

## 🌳 Component Hierarchy

```
DAYRADE V2 DESIGN SYSTEM
│
├─── ACTIONS
│    │
│    ├─── PrimaryButton
│    │    ├─ Props: size, icon, iconPosition, fullWidth
│    │    ├─ Variants: PRIMARY (white bg)
│    │    └─ Use: Main CTAs, "Request Access", "Submit"
│    │
│    ├─── SecondaryButton
│    │    ├─ Props: size, icon, iconPosition, fullWidth
│    │    ├─ Variants: SECONDARY (outlined)
│    │    └─ Use: Alternative actions, "Schedule", "Cancel"
│    │
│    └─── GhostButton
│         ├─ Props: size, icon, iconPosition, fullWidth
│         ├─ Variants: GHOST (minimal)
│         └─ Use: Tertiary actions, inline links, "Learn More"
│
│
├─── STRUCTURE
│    │
│    ├─── SectionTitle
│    │    ├─ Props: title, eyebrow, subtitle, icon, align
│    │    ├─ Pattern: [Icon] Eyebrow → Title → Subtitle
│    │    └─ Use: Major section headings
│    │
│    ├─── PageLayout
│    │    ├─ Props: variant, maxWidth, className
│    │    ├─ Variants: public | vault
│    │    ├─ Grid: 12 columns, 32px gap
│    │    └─ Use: Wrapper for all pages
│    │
│    ├─── ContentColumn
│    │    ├─ Props: span, start, className
│    │    ├─ Span options: full | main | sidebar | 1-12
│    │    └─ Use: Column within PageLayout grid
│    │
│    └─── SectionSpacer
│         ├─ Props: size
│         ├─ Sizes: sm (64px), md (96px), lg (128px), xl (192px)
│         └─ Use: Consistent vertical rhythm
│
│
├─── DATA DISPLAY
│    │
│    ├─── StatTile
│    │    ├─ Props: value, label, icon, description, variant, size
│    │    ├─ Variants: default | cyan | red | green
│    │    ├─ Sizes: sm | md | lg
│    │    └─ Use: Key metrics "$2.16M", "53%", "16 FTEs"
│    │
│    ├─── Card
│    │    ├─ Props: title, description, icon, variant, hoverable, onClick
│    │    ├─ Variants: default | highlighted | danger | success
│    │    └─ Use: Content containers, feature blocks
│    │
│    ├─── HighlightedCard
│    │    ├─ Extends: Card
│    │    ├─ Variant: highlighted (cyan accent)
│    │    └─ Use: Featured content, primary focus
│    │
│    ├─── DangerCard
│    │    ├─ Extends: Card
│    │    ├─ Variant: danger (red accent)
│    │    └─ Use: Warnings, traditional costs
│    │
│    ├─── SuccessCard
│    │    ├─ Extends: Card
│    │    ├─ Variant: success (green accent)
│    │    └─ Use: Positive metrics, achievements
│    │
│    └─── IconChip
│         ├─ Props: icon, label, count, variant, size, onClick
│         ├─ Variants: default | cyan | success | warning | danger
│         ├─ Sizes: sm | md | lg
│         └─ Use: Tags, categories, status indicators
│
│
├─── CONTROLS
│    │
│    ├─── ToggleSwitch
│    │    ├─ Props: options, value, onChange, size
│    │    ├─ States: 2-state or 3-state
│    │    ├─ Sizes: sm | md | lg
│    │    └─ Use: Mode switching, view toggles
│    │
│    └─── TabBar
│         ├─ Props: tabs, activeTab, onTabChange, variant
│         ├─ Variants: default (underline) | vault (contained)
│         └─ Use: Multi-view navigation
│
│
└─── TYPOGRAPHY
     │
     ├─── Eyebrow
     │    ├─ Props: children, className
     │    ├─ Style: Uppercase, tracked, cyan, text-xs
     │    └─ Use: Section labels, category markers
     │
     ├─── OutcomeStatement
     │    ├─ Props: children, className
     │    ├─ Style: text-lg, white/60
     │    └─ Use: Short benefit statements
     │
     ├─── Label
     │    ├─ Props: children, variant, className
     │    ├─ Variants: default | muted
     │    └─ Use: Form labels, metric descriptions
     │
     └─── Footnote
          ├─ Props: children, variant, className
          ├─ Variants: default | muted | cyan
          └─ Use: Legal, disclaimers, small context
```

---

## 🔗 Component Relationships

### **Parent-Child Relationships**

```
PageLayout
  └── ContentColumn (multiple)
      ├── SectionTitle
      ├── StatTile
      ├── Card
      │   ├── Eyebrow
      │   ├── OutcomeStatement
      │   └── IconChip
      ├── ToggleSwitch
      ├── TabBar
      └── Buttons
          ├── PrimaryButton
          ├── SecondaryButton
          └── GhostButton
```

### **Composition Patterns**

#### **Pattern 1: Section Header**
```
SectionTitle
  ├── Eyebrow (optional)
  ├── Icon (optional)
  ├── Title (required)
  └── Subtitle (optional)
```

#### **Pattern 2: Metric Grid**
```
ContentColumn (span=full)
  └── ContentColumn x 4 (span=3 each)
      └── StatTile
```

#### **Pattern 3: Feature Cards**
```
ContentColumn (span=full)
  └── ContentColumn x 3 (span=4 each)
      └── Card
          ├── Icon
          ├── Title
          ├── Description
          └── Content
```

#### **Pattern 4: Toggle with Stats**
```
ContentColumn (span=full)
  ├── SectionTitle
  └── ToggleSwitch

ContentColumn x 4 (span=3 each)
  └── StatTile (dynamic based on toggle)
```

---

## 🎨 Variant Matrix

### **StatTile Variants**

| Variant | Border | Text | Background | Use Case |
|---------|--------|------|------------|----------|
| default | white/20 | white | white/5 | Neutral metrics |
| cyan | cyan/30 | cyan | cyan/5 | Highlighted values |
| red | red/30 | red | red/5 | Cost comparisons |
| green | green/30 | green | green/5 | Positive metrics |

### **Card Variants**

| Variant | Border | Accent | Shadow | Use Case |
|---------|--------|--------|--------|----------|
| default | white/20 | - | - | Standard content |
| highlighted | cyan/30 | cyan | cyan/10 | Featured content |
| danger | red/30 | red | - | Warnings, costs |
| success | green/30 | green | - | Achievements |

### **Button Variants**

| Variant | Background | Text | Border | Use Case |
|---------|-----------|------|--------|----------|
| primary | white | black | - | Main CTAs |
| secondary | white/5 | white | white/20 | Alternative actions |
| ghost | transparent | white/80 | - | Tertiary actions |

---

## 📏 Size Scale

### **Consistent Sizing**

```
SMALL (sm)
├─ Button: px-6 py-3 text-sm
├─ StatTile: text-3xl, p-4
├─ IconChip: px-2 py-1.5 text-xs
└─ ToggleSwitch: px-3 py-1.5 text-xs

MEDIUM (md) - DEFAULT
├─ Button: px-8 py-4 text-base
├─ StatTile: text-4xl, p-6
├─ IconChip: px-3 py-1.5 text-sm
└─ ToggleSwitch: px-4 py-2 text-sm

LARGE (lg)
├─ Button: px-10 py-5 text-lg
├─ StatTile: text-5xl, p-8
├─ IconChip: px-4 py-2 text-base
└─ ToggleSwitch: px-6 py-3 text-base
```

---

## 🎯 Usage Frequency by Page Type

### **Public Pages**

```
HIGH FREQUENCY
├─ SectionTitle (4-6 per page)
├─ PrimaryButton (2-3 per page)
├─ SecondaryButton (1-2 per page)
└─ Card (3-6 per page)

MEDIUM FREQUENCY
├─ StatTile (4-8 per page)
├─ OutcomeStatement (2-4 per page)
└─ Footnote (1-3 per page)

LOW FREQUENCY
├─ IconChip (0-2 per page)
├─ ToggleSwitch (0-1 per page)
└─ TabBar (0-1 per page)
```

### **Vault Pages**

```
HIGH FREQUENCY
├─ StatTile (4-12 per page)
├─ Card (4-10 per page)
├─ SectionTitle (2-4 per page)
└─ IconChip (2-8 per page)

MEDIUM FREQUENCY
├─ ToggleSwitch (0-2 per page)
├─ TabBar (0-1 per page)
├─ Label (3-8 per page)
└─ Footnote (2-5 per page)

LOW FREQUENCY
├─ PrimaryButton (0-2 per page)
├─ SecondaryButton (0-2 per page)
└─ GhostButton (0-2 per page)
```

---

## 🔄 State Management

### **Interactive Components**

```
ToggleSwitch
  State: value (controlled)
  Handler: onChange(newValue)
  
TabBar
  State: activeTab (controlled)
  Handler: onTabChange(tabId)
  
Button (all variants)
  State: disabled (optional)
  Handler: onClick()
  
Card (hoverable)
  State: hover (internal)
  Handler: onClick() (optional)
  
IconChip (clickable)
  State: hover (internal)
  Handler: onClick() (optional)
```

---

## 📦 Import Paths

### **Recommended Pattern**

```tsx
// Single import from ui index
import { 
  PrimaryButton, 
  SectionTitle, 
  StatTile,
  Card,
  ToggleSwitch 
} from '@/components/ui';

// Or specific imports
import { PrimaryButton } from '@/components/ui/Button';
import { SectionTitle } from '@/components/ui/SectionTitle';
```

### **Layout Components**

```tsx
import { 
  PageLayout, 
  ContentColumn, 
  SectionSpacer 
} from '@/components/layout';
```

---

## ✅ Composition Guidelines

### **DO:**
✅ Use SectionTitle at the top of each major section
✅ Group related StatTiles in a grid (3-4 columns)
✅ Add SectionSpacer between major sections (lg or xl)
✅ Use ContentColumn span="full" for section headers
✅ Combine IconChip with Cards for category tags
✅ Use ToggleSwitch near SectionTitle for mode switching

### **DON'T:**
❌ Nest Cards inside Cards (use simple divs instead)
❌ Use multiple SectionTitles without SectionSpacer
❌ Mix button variants in the same button group
❌ Use StatTile for non-numeric data
❌ Forget to provide span prop on ContentColumn

---

**Component Tree Complete • Ready for composition • Built for scale**
