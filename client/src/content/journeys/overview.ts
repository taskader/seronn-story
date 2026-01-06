import { JourneyData } from './types';

export const overviewJourney: JourneyData = {
  id: 'overview',
  name: 'Executive Overview',
  sections: [
    {
      id: 'intro',
      title: 'The Opportunity',
      shortSubtitle: 'Finance Meets Entertainment',
      narrationScript: 'Imagine owning the definitive platform where trading meets entertainment. Dayrade transforms your brand into a media powerhouse that attracts, engages, and converts traders at scale.',
      componentId: 'hero',
      steps: [
        {
          headline: 'Trading Tournaments Meet Media Empire',
          body: 'Dayrade combines competitive trading with autonomous content production, creating a self-sustaining ecosystem that acquires customers, builds brand, and generates revenue.',
          industryCopy: {
            propFirm: { body: 'Attract and evaluate funded trader candidates through gamified competitions that showcase skill and commitment.' },
            brokerExchange: { body: 'Drive platform adoption through competitive trading that demonstrates your execution quality and market access.' },
            cryptoCasino: { body: 'Blend prediction markets with trading tournaments for an entertainment experience that drives deposits and engagement.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Qualified traders self-select through competition' },
        { pillar: 'Brand Amplification', text: 'Organic content reaches millions monthly' }
      ]
    },
    {
      id: 'pillars',
      title: 'Five Value Pillars',
      shortSubtitle: 'ROI Across Every Dimension',
      narrationScript: 'Our partnership delivers value across five distinct pillars: sponsorship revenue, employee cost offset, customer acquisition, brand amplification, and category ownership upside.',
      componentId: 'pillars',
      steps: [
        {
          headline: 'Sponsorship Opportunities',
          body: 'Premium inventory across dashboard overlays, broadcast graphics, podcasts, ancillary shows, and social media placements.',
          optionalPopupId: 'sponsorship'
        },
        {
          headline: 'Employee Offset',
          body: 'Our automation replaces roles across production, editing, research, community management, support, and operations.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Customer Acquisition',
          body: 'Qualified acquisition events by vertical with exclusive access logic, attribution tracking, and proven conversion mechanics.'
        },
        {
          headline: 'Brand Amplification',
          body: 'Multi-platform distribution blitz with commentary, ancillary shows, and community engagement loops.'
        },
        {
          headline: 'Category Ownership',
          body: 'Become the de facto finance esports league with media asset potential and expansion to other asset classes.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Multiple revenue streams from media inventory' },
        { pillar: 'Employee Offset', text: '6+ FTE roles automated' },
        { pillar: 'Customer Acquisition', text: '3x conversion vs paid ads' },
        { pillar: 'Brand Amplification', text: '12+ platform simultaneous presence' },
        { pillar: 'Category Ownership Upside', text: 'First-mover in finance esports' }
      ]
    },
    {
      id: 'scale',
      title: 'Built for Scale',
      shortSubtitle: 'Global Reach, Local Impact',
      narrationScript: 'Content publishes across twelve platforms in eight languages, reaching over four billion potential users. All with human oversight ensuring quality and compliance.',
      componentId: 'scale',
      steps: [
        {
          headline: '12 Platforms, 8 Languages',
          body: 'Instagram, YouTube, TikTok, X, LinkedIn, Reddit, Discord, and more. Native content in English, Chinese, Arabic, Spanish, Portuguese, Hindi, and beyond.'
        },
        {
          headline: 'Human-in-the-Loop Compliance',
          body: 'Every piece of automated content passes through editorial review before publication. Brand safety and regulatory compliance guaranteed.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Access 4B+ users in non-English markets' },
        { pillar: 'Brand Amplification', text: 'Unified presence across all channels' }
      ],
      complianceNote: 'Human review required before all automated publishing'
    },
    {
      id: 'cta',
      title: 'Get Started',
      shortSubtitle: 'Request Access',
      narrationScript: 'Ready to transform your trading platform into a media powerhouse? Request access to see the full capabilities and discuss partnership terms.',
      componentId: 'cta',
      steps: [
        {
          headline: 'See the Full Picture',
          body: 'Request access to explore our deep-dive materials, live demos, and detailed ROI projections tailored to your business.'
        }
      ],
      roiCallouts: []
    }
  ]
};
