import React, { useState } from 'react';
import { 
  PrimaryButton, 
  SecondaryButton, 
  GhostButton,
  SectionTitle,
  Card,
  HighlightedCard,
  DangerCard,
  SuccessCard,
  StatTile,
  IconChip,
  ToggleSwitch,
  TabBar,
  Footnote,
  Eyebrow,
  OutcomeStatement,
  Label
} from './index';
import { 
  ArrowRight, 
  Calendar, 
  DollarSign, 
  Users, 
  Zap, 
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  Code,
  Play
} from 'lucide-react';

/**
 * Design System Showcase
 * 
 * Interactive demonstration of all global UI components
 * Use this as a reference and testing ground for the design system
 */
export function DesignSystemShowcase() {
  const [toggleValue, setToggleValue] = useState<'option1' | 'option2'>('option1');
  const [toggle3Value, setToggle3Value] = useState<'view1' | 'view2' | 'view3'>('view1');
  const [activeTab, setActiveTab] = useState('tab1');

  return (
    <div className="min-h-screen bg-black text-white p-8 space-y-16">
      
      {/* Header */}
      <div className="text-center space-y-4 border-b border-white/10 pb-16">
        <Eyebrow>Design System</Eyebrow>
        <h1 className="text-white">Dayrade V2 UI Components</h1>
        <OutcomeStatement>
          Bloomberg Terminal meets esports — monochrome base with electric cyan accents
        </OutcomeStatement>
      </div>

      {/* Buttons Section */}
      <section className="space-y-8">
        <SectionTitle 
          title="Buttons"
          eyebrow="Actions"
          subtitle="Three hierarchy levels for different action priorities"
        />
        
        <div className="space-y-6">
          {/* Large Buttons */}
          <div>
            <Label className="mb-3 block">Large (lg) - Main CTAs</Label>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton size="lg" icon={ArrowRight}>
                Request Vault Access
              </PrimaryButton>
              <SecondaryButton size="lg" icon={Calendar} iconPosition="left">
                Schedule the Architect
              </SecondaryButton>
              <GhostButton size="lg">
                Learn More
              </GhostButton>
            </div>
          </div>

          {/* Medium Buttons */}
          <div>
            <Label className="mb-3 block">Medium (md) - Standard Actions</Label>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton size="md" icon={ArrowRight}>
                Continue
              </PrimaryButton>
              <SecondaryButton size="md" icon={Play} iconPosition="left">
                Watch Demo
              </SecondaryButton>
              <GhostButton size="md">
                Cancel
              </GhostButton>
            </div>
          </div>

          {/* Small Buttons */}
          <div>
            <Label className="mb-3 block">Small (sm) - Inline Actions</Label>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton size="sm" icon={ArrowRight}>
                Submit
              </PrimaryButton>
              <SecondaryButton size="sm">
                Edit
              </SecondaryButton>
              <GhostButton size="sm">
                Dismiss
              </GhostButton>
            </div>
          </div>
        </div>
      </section>

      {/* Section Titles */}
      <section className="space-y-8">
        <SectionTitle 
          title="Section Titles"
          eyebrow="Typography"
          subtitle="Structured heading blocks with optional eyebrow and subtitle"
        />
        
        <div className="space-y-8 bg-white/5 p-8 rounded-xl">
          <SectionTitle 
            title="The complete autonomous media engine"
            eyebrow="The Promise"
            subtitle="Market day content factory plus live tournaments plus rewards loops"
          />
          
          <div className="border-t border-white/10 pt-8">
            <SectionTitle 
              title="Total Operations Audit"
              eyebrow="Economics"
              icon={DollarSign}
              align="left"
            />
          </div>
        </div>
      </section>

      {/* Stat Tiles */}
      <section className="space-y-8">
        <SectionTitle 
          title="Stat Tiles"
          eyebrow="Data Display"
          subtitle="Highlight key metrics and statistics"
        />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatTile 
            value="$2.16M"
            label="Year 1 Total Contract Value"
            icon={DollarSign}
            variant="default"
          />
          
          <StatTile 
            value="53%"
            label="First Year Savings"
            icon={TrendingUp}
            variant="cyan"
            description="vs. $4.6M traditional"
          />
          
          <StatTile 
            value="16 FTEs"
            label="Replaced by automation"
            icon={Users}
            variant="green"
            size="md"
          />
          
          <StatTile 
            value="0"
            label="Ongoing Staff Required"
            icon={Zap}
            variant="default"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <StatTile 
            value="$2.16M"
            label="Large Size"
            size="lg"
            variant="cyan"
          />
          <StatTile 
            value="$2.16M"
            label="Medium Size"
            size="md"
          />
          <StatTile 
            value="$2.16M"
            label="Small Size"
            size="sm"
          />
        </div>
      </section>

      {/* Cards */}
      <section className="space-y-8">
        <SectionTitle 
          title="Cards"
          eyebrow="Containers"
          subtitle="Four variants for different contexts and emphasis levels"
        />
        
        <div className="grid md:grid-cols-2 gap-6">
          <Card 
            title="Default Card"
            description="Standard container for content"
            icon={Code}
          >
            <p className="text-sm text-white/60">
              Subtle border, dark background, minimal elevation. Use for general content blocks.
            </p>
          </Card>

          <HighlightedCard 
            title="Highlighted Card"
            description="Featured content with cyan accent"
            icon={Zap}
          >
            <p className="text-sm text-white/60">
              Cyan accent, subtle glow, elevated appearance. Use for primary CTAs and important info.
            </p>
          </HighlightedCard>

          <SuccessCard 
            title="Success Card"
            description="Positive metrics and achievements"
            icon={CheckCircle}
          >
            <p className="text-sm text-white/60">
              Green accent for confirmations and positive outcomes.
            </p>
          </SuccessCard>

          <DangerCard 
            title="Danger Card"
            description="Warnings and cost comparisons"
            icon={AlertTriangle}
          >
            <p className="text-sm text-white/60">
              Red accent for warnings, errors, and traditional approach costs.
            </p>
          </DangerCard>
        </div>

        <div>
          <Label className="mb-3 block">Hoverable & Clickable</Label>
          <div className="grid md:grid-cols-3 gap-6">
            <Card 
              title="Hover Effect"
              hoverable
              icon={Play}
            >
              <p className="text-sm text-white/60">Hover over me</p>
            </Card>
            <Card 
              title="Clickable Card"
              onClick={() => alert('Card clicked!')}
              hoverable
              icon={ArrowRight}
            >
              <p className="text-sm text-white/60">Click me</p>
            </Card>
            <HighlightedCard 
              title="Featured Action"
              onClick={() => alert('Featured action!')}
              hoverable
              icon={Zap}
            >
              <p className="text-sm text-white/60">Primary action</p>
            </HighlightedCard>
          </div>
        </div>
      </section>

      {/* Icon Chips */}
      <section className="space-y-8">
        <SectionTitle 
          title="Icon Chips"
          eyebrow="Tags & Badges"
          subtitle="Compact indicators with icon, label, and optional count"
        />
        
        <div className="space-y-6">
          <div>
            <Label className="mb-3 block">Variants</Label>
            <div className="flex flex-wrap gap-3">
              <IconChip icon={Code} label="Default" />
              <IconChip icon={Zap} label="Cyan Accent" variant="cyan" />
              <IconChip icon={CheckCircle} label="Success" variant="success" />
              <IconChip icon={AlertTriangle} label="Warning" variant="warning" />
              <IconChip icon={Users} label="Danger" variant="danger" />
            </div>
          </div>

          <div>
            <Label className="mb-3 block">Sizes with Counts</Label>
            <div className="flex flex-wrap gap-3 items-center">
              <IconChip icon={Users} label="Small" count="12" size="sm" variant="cyan" />
              <IconChip icon={Users} label="Medium" count="53" size="md" variant="cyan" />
              <IconChip icon={Users} label="Large" count="128" size="lg" variant="cyan" />
            </div>
          </div>

          <div>
            <Label className="mb-3 block">Use Cases</Label>
            <div className="flex flex-wrap gap-3">
              <IconChip icon={DollarSign} label="$2.16M" variant="cyan" />
              <IconChip icon={Users} label="16 FTEs" variant="default" />
              <IconChip icon={TrendingUp} label="53% Savings" variant="success" />
              <IconChip icon={Zap} label="AI Processing" count="4" variant="cyan" />
              <IconChip icon={Play} label="Live Tournament" variant="default" />
            </div>
          </div>
        </div>
      </section>

      {/* Toggle Switch */}
      <section className="space-y-8">
        <SectionTitle 
          title="Toggle Switch"
          eyebrow="Controls"
          subtitle="2-state and 3-state mode switchers"
        />
        
        <div className="space-y-6 bg-white/5 p-8 rounded-xl">
          <div>
            <Label className="mb-3 block">2-State Toggle</Label>
            <ToggleSwitch 
              options={[
                { value: 'option1', label: 'Market Days' },
                { value: 'option2', label: 'Expanded' }
              ]}
              value={toggleValue}
              onChange={setToggleValue}
            />
            <Footnote className="mt-2">Current: {toggleValue}</Footnote>
          </div>

          <div>
            <Label className="mb-3 block">3-State Toggle</Label>
            <ToggleSwitch 
              options={[
                { value: 'view1', label: 'Timeline' },
                { value: 'view2', label: 'Table' },
                { value: 'view3', label: 'Chart' }
              ]}
              value={toggle3Value}
              onChange={setToggle3Value}
            />
            <Footnote className="mt-2">Current: {toggle3Value}</Footnote>
          </div>

          <div>
            <Label className="mb-3 block">Sizes</Label>
            <div className="space-y-3">
              <ToggleSwitch 
                options={[
                  { value: 'option1', label: 'Small' },
                  { value: 'option2', label: 'Toggle' }
                ]}
                value={toggleValue}
                onChange={setToggleValue}
                size="sm"
              />
              <ToggleSwitch 
                options={[
                  { value: 'option1', label: 'Medium' },
                  { value: 'option2', label: 'Toggle' }
                ]}
                value={toggleValue}
                onChange={setToggleValue}
                size="md"
              />
              <ToggleSwitch 
                options={[
                  { value: 'option1', label: 'Large' },
                  { value: 'option2', label: 'Toggle' }
                ]}
                value={toggleValue}
                onChange={setToggleValue}
                size="lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tab Bar */}
      <section className="space-y-8">
        <SectionTitle 
          title="Tab Bar"
          eyebrow="Navigation"
          subtitle="Two variants: default with underline, vault with contained style"
        />
        
        <div className="space-y-6">
          <div>
            <Label className="mb-3 block">Default Variant (Underline)</Label>
            <TabBar 
              tabs={[
                { id: 'tab1', label: 'Overview', icon: Code },
                { id: 'tab2', label: 'Details', icon: Zap, badge: '3' },
                { id: 'tab3', label: 'Settings' }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              variant="default"
            />
          </div>

          <div>
            <Label className="mb-3 block">Vault Variant (Contained)</Label>
            <TabBar 
              tabs={[
                { id: 'tab1', label: 'System', icon: Code },
                { id: 'tab2', label: 'Economics', icon: DollarSign, badge: '13' },
                { id: 'tab3', label: 'Timeline', icon: Calendar }
              ]}
              activeTab={activeTab}
              onTabChange={setActiveTab}
              variant="vault"
            />
          </div>
        </div>
      </section>

      {/* Typography */}
      <section className="space-y-8">
        <SectionTitle 
          title="Typography"
          eyebrow="Text Styles"
          subtitle="Semantic text components for consistent messaging"
        />
        
        <div className="space-y-6 bg-white/5 p-8 rounded-xl">
          <div>
            <Label className="mb-2 block">Eyebrow</Label>
            <Eyebrow>The Promise</Eyebrow>
          </div>

          <div>
            <Label className="mb-2 block">Outcome Statement</Label>
            <OutcomeStatement>
              Market day content factory plus live tournaments plus rewards loops
            </OutcomeStatement>
          </div>

          <div>
            <Label className="mb-2 block">Label (Default)</Label>
            <Label>Year 1 Total Contract Value</Label>
          </div>

          <div>
            <Label className="mb-2 block">Label (Muted)</Label>
            <Label variant="muted">Additional context or helper text</Label>
          </div>

          <div>
            <Label className="mb-2 block">Footnote (Default)</Label>
            <Footnote>Password access provided after meeting booking</Footnote>
          </div>

          <div>
            <Label className="mb-2 block">Footnote (Muted)</Label>
            <Footnote variant="muted">All costs are Year 1 estimates</Footnote>
          </div>

          <div>
            <Label className="mb-2 block">Footnote (Cyan)</Label>
            <Footnote variant="cyan">Market days: Monday-Friday 9:30 AM - 4:00 PM ET</Footnote>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="text-center border-t border-white/10 pt-16">
        <Footnote>
          Dayrade V2 Design System • Built for premium, minimal aesthetics • Bloomberg Terminal meets esports
        </Footnote>
      </div>
    </div>
  );
}
