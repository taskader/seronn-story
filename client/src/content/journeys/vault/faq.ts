import { JourneyData } from '../types';

export const faqJourney: JourneyData = {
  id: 'vault-faq',
  name: 'FAQ',
  sections: [
    {
      id: 'partnership-questions',
      title: 'Partnership Questions',
      shortSubtitle: 'Getting Started',
      narrationScript: 'Common questions about partnership structure, requirements, and onboarding process.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Minimum Commitment',
          body: 'Initial 6-month pilot period with option to extend or exit at partner discretion.'
        },
        {
          headline: 'Resource Requirements',
          body: 'Minimal partner resources needed - Dayrade handles operations, content, and technology.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Turnkey operation requires minimal partner staff' }
      ]
    },
    {
      id: 'economics-questions',
      title: 'Economics Questions',
      shortSubtitle: 'Costs & Returns',
      narrationScript: 'Questions about pricing, costs, and return on investment.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Pricing Structure',
          body: 'Mobilization fee + monthly operations fee + performance-based acquisition payments.'
        },
        {
          headline: 'ROI Timeline',
          body: 'Partners typically see positive ROI within 3-6 months of full launch.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Performance-based pricing aligns incentives' }
      ]
    },
    {
      id: 'compliance-questions',
      title: 'Compliance Questions',
      shortSubtitle: 'Regulatory Considerations',
      narrationScript: 'Questions about compliance, KYC, and regulatory alignment.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Content Compliance',
          body: 'All content reviewed for compliance with financial services regulations and partner guidelines.'
        },
        {
          headline: 'User Verification',
          body: 'KYC process meets regulatory requirements for all major jurisdictions.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Pre-verified users ready for partner platforms' }
      ]
    },
    {
      id: 'technical-questions',
      title: 'Technical Questions',
      shortSubtitle: 'Integration & Security',
      narrationScript: 'Questions about technical integration, security, and data handling.',
      componentId: 'accessGate',
      steps: [
        {
          headline: 'Integration Options',
          body: 'SSO, API, and embed options for flexible partner platform integration.'
        },
        {
          headline: 'Data Security',
          body: 'SOC 2 compliant infrastructure with end-to-end encryption and GDPR-ready data handling.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'No technical staff needed from partner' }
      ]
    }
  ]
};
