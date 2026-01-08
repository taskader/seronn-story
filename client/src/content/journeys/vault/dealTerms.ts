import { JourneyData } from '../types';

export const dealTermsJourney: JourneyData = {
  id: 'vault-deal-terms',
  name: 'Deal Terms',
  sections: [
    {
      id: 'partnership-structure',
      title: 'Partnership Structure',
      shortSubtitle: 'How the Deal Works',
      narrationScript: 'The partnership is structured for long-term alignment. Mobilization fee to start, monthly operations to run, performance payments for results, and buyout option for ownership.',
      componentId: 'termsLock',
      steps: [
        {
          headline: 'Exclusive Partnership',
          body: 'One partner per vertical per region. You own the relationship. No competition from other partners.',
        },
        {
          headline: 'Aligned Incentives',
          body: 'Payment structure ties our success to your success. We win when you win.',
        },
        {
          headline: 'Long-Term Commitment',
          body: 'Partnership designed for multi-year engagement. Building value together over time.',
        }
      ],
      roiCallouts: [
        { pillar: 'Category Ownership Upside', text: 'Exclusive positioning in your market' }
      ]
    },
    {
      id: 'mobilization-fee',
      title: 'Mobilization Fee',
      shortSubtitle: 'One-Time Implementation',
      narrationScript: 'The mobilization fee covers implementation and setup. Branding integration, content templates, tournament configuration, and platform customization.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Implementation Scope',
          body: 'Brand integration, content templates, tournament configuration, platform customization, and initial content production.',
        },
        {
          headline: 'Payment Timing',
          body: 'Due at contract signing. Work begins immediately upon receipt.',
        },
        {
          headline: 'What\'s Included',
          body: 'Full platform setup, initial content library, template creation, and launch preparation.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Full brand integration from day one' }
      ]
    },
    {
      id: 'monthly-operations',
      title: 'Monthly Operations',
      shortSubtitle: 'Ongoing Platform Costs',
      narrationScript: 'Monthly operations cover platform licensing, content production, distribution, community management, and technical infrastructure.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Platform Licensing',
          body: 'Access to the full Dayrade platform, tournament engine, content pipeline, and distribution network.',
        },
        {
          headline: 'Content Production',
          body: 'Daily shows, clips, podcasts, and engagement content produced continuously.',
        },
        {
          headline: 'Distribution & Management',
          body: 'Multi-platform publishing, engagement monitoring, and community operations.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Monthly fee vs. $505K-$705K+ in team costs' }
      ]
    },
    {
      id: 'performance-component',
      title: 'Performance Component',
      shortSubtitle: 'Pay for Results',
      narrationScript: 'Performance fees are tied to Qualified Acquisition Events. You pay for action, not impressions. Each vertical has clear QAE definitions.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Qualified Acquisition Events',
          body: 'Payment triggered by meaningful user actions, not registrations or impressions.',
        },
        {
          headline: 'Prop Firm QAE',
          body: 'Paid challenge purchase. User demonstrates real intent with capital commitment.',
          industryCopy: {
            propFirm: { body: 'You pay when users purchase challenges, not when they fund or pass. Intent-based pricing.' }
          }
        },
        {
          headline: 'Broker QAE',
          body: 'Verified account plus first trade. Real trading activity, not just registration.',
          industryCopy: {
            brokerExchange: { body: 'You pay when users complete verification and execute their first trade.' }
          }
        },
        {
          headline: 'Crypto Casino QAE',
          body: 'First deposit plus verification threshold. Real money commitment.',
          industryCopy: {
            cryptoCasino: { body: 'You pay when users deposit and verify. Real customers, not tire-kickers.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Pay for qualified actions only' }
      ]
    },
    {
      id: 'sponsorship-model',
      title: 'Sponsorship Model',
      shortSubtitle: '70/30 Revenue Share',
      narrationScript: 'Third-party sponsors can be brought in across all inventory. Partner receives 70% of sponsor revenue, Seronn receives 30%. Partner approval required for all sponsors.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Revenue Share',
          body: 'Partner receives 70% of third-party sponsor revenue. Seronn receives 30% for operations overhead.',
          optionalPopupId: 'sponsorship'
        },
        {
          headline: 'Partner Approval',
          body: 'All co-sponsors require partner approval. No competing brands without your consent.',
        },
        {
          headline: 'Exclusive Option',
          body: 'Exclusive/ad-free package available with price uplift. Remove all third-party sponsors.',
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: '70% of third-party sponsor revenue to partner' }
      ]
    },
    {
      id: 'inventory-types',
      title: 'Sponsorship Inventory',
      shortSubtitle: 'Where Sponsors Appear',
      narrationScript: 'Sponsorship inventory spans broadcast graphics, podcast segments, platform overlays, and social media. Multiple touchpoints across the entire ecosystem.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Broadcast Graphics',
          body: 'Lower thirds, overlays, bumpers, and sponsored segments during live tournament coverage.',
        },
        {
          headline: 'Podcast Segments',
          body: 'Pre-roll, mid-roll, and sponsor segments across multi-language podcast network.',
        },
        {
          headline: 'Platform Placements',
          body: 'Dashboard overlays, tournament branding, and in-platform sponsor visibility.',
        },
        {
          headline: 'Social Distribution',
          body: 'Sponsor visibility across 10+ social platforms. Clips, posts, and engagement.',
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Premium inventory across all touchpoints' }
      ]
    },
    {
      id: 'buyout-option',
      title: 'Buyout Option',
      shortSubtitle: 'Path to Ownership',
      narrationScript: 'Partners can acquire full platform ownership at 3-4x trailing twelve months revenue. Transition support, training, and full IP transfer included.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Valuation Formula',
          body: '3-4x trailing twelve months (TTM) revenue. Clear, predictable valuation methodology.',
        },
        {
          headline: 'Transition Support',
          body: 'Full transition support and training included. Smooth handoff of operations.',
        },
        {
          headline: 'IP Transfer',
          body: 'Complete intellectual property transfer and licensing rights. Own everything.',
        },
        {
          headline: 'Strategic Timing',
          body: 'Exercise buyout when the platform has proven value and audience. Buy the asset, not the promise.',
        }
      ],
      roiCallouts: [
        { pillar: 'Category Ownership Upside', text: 'Option to own the platform outright' }
      ]
    },
    {
      id: 'summary-terms',
      title: 'Summary Terms',
      shortSubtitle: 'What You\'re Getting',
      narrationScript: 'To summarize: exclusive partnership, autonomous content production, multi-platform distribution, tournament engagement, and customer acquisition. All with human oversight and buyout option.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Exclusive Partner Status',
          body: 'One partner per vertical per region. Your customers, your brand, your opportunity.',
        },
        {
          headline: 'Full Automation Stack',
          body: 'Content production, distribution, engagement, and community. 6+ FTE roles replaced.',
        },
        {
          headline: 'Customer Acquisition',
          body: 'Pay for qualified actions. Higher LTV customers at lower acquisition cost.',
        },
        {
          headline: 'Ownership Upside',
          body: 'Buyout option at 3-4x TTM. Own the asset when it\'s proven.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: '6+ FTE roles automated' },
        { pillar: 'Customer Acquisition', text: 'Qualified acquisition events' },
        { pillar: 'Sponsorship', text: '70% sponsor revenue share' },
        { pillar: 'Brand Amplification', text: 'Multi-platform presence' },
        { pillar: 'Category Ownership Upside', text: 'Buyout option available' }
      ]
    }
  ]
};
