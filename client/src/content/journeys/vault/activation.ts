import { JourneyData } from '../types';

export const activationJourney: JourneyData = {
  id: 'vault-activation',
  name: 'Activation Plan',
  sections: [
    {
      id: 'mobilization',
      title: 'Mobilization',
      shortSubtitle: 'Launch Preparation',
      narrationScript: 'The activation begins with partner onboarding, branding integration, and platform configuration.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Brand Integration',
          body: 'Partner logos, colors, and messaging integrated into content templates and platform UI.'
        },
        {
          headline: 'Handoff Configuration',
          body: 'Partner platform integration, API connections, and attribution tracking setup.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Turnkey setup requires minimal partner resources' }
      ]
    },
    {
      id: 'soft-launch',
      title: 'Soft Launch',
      shortSubtitle: 'Controlled Release',
      narrationScript: 'A controlled soft launch tests all systems with limited audience before full public release.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Beta Testing',
          body: 'Invite-only access for initial users to validate flows and gather feedback.'
        },
        {
          headline: 'System Validation',
          body: 'End-to-end testing of content production, distribution, and conversion tracking.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Optimized flows before scale' }
      ]
    },
    {
      id: 'full-launch',
      title: 'Full Launch',
      shortSubtitle: 'Public Release',
      narrationScript: 'Full public launch with coordinated marketing push across all distribution channels.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Launch Campaign',
          body: 'Coordinated content release across all platforms with partner co-marketing.'
        },
        {
          headline: 'Tournament Kickoff',
          body: 'Launch tournaments drive immediate engagement and competitive dynamics.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Coordinated multi-platform launch' }
      ]
    },
    {
      id: 'optimization',
      title: 'Optimization',
      shortSubtitle: 'Continuous Improvement',
      narrationScript: 'Ongoing optimization based on data, feedback, and market conditions.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Performance Monitoring',
          body: 'Real-time dashboards track content performance, engagement, and conversion metrics.'
        },
        {
          headline: 'Iterative Improvement',
          body: 'Continuous A/B testing and optimization of content, flows, and partner handoffs.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Data-driven optimization improves ROI' }
      ]
    }
  ]
};
