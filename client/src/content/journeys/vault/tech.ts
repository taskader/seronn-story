import { JourneyData } from '../types';

export const techJourney: JourneyData = {
  id: 'vault-tech',
  name: 'Tech Architecture',
  sections: [
    {
      id: 'infrastructure',
      title: 'Infrastructure',
      shortSubtitle: 'Cloud-Native Architecture',
      narrationScript: 'Built on modern cloud infrastructure designed for scale, reliability, and global distribution.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Global CDN',
          body: 'Content delivered from edge locations worldwide for minimal latency and fast load times.'
        },
        {
          headline: 'Auto-Scaling',
          body: 'Infrastructure scales automatically to handle traffic spikes during market hours and events.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'No infrastructure management needed from partner' }
      ]
    },
    {
      id: 'ai-stack',
      title: 'AI Stack',
      shortSubtitle: 'Machine Learning Pipeline',
      narrationScript: 'Cutting-edge AI models power content generation, avatar creation, and personalization.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Content Generation',
          body: 'LLMs generate scripts, commentary, and social content with consistent brand voice.'
        },
        {
          headline: 'Video Synthesis',
          body: 'AI avatars and automated video editing produce broadcast-quality content.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'AI replaces content production staff' }
      ]
    },
    {
      id: 'data-platform',
      title: 'Data Platform',
      shortSubtitle: 'Analytics & Insights',
      narrationScript: 'Real-time analytics power personalization, optimization, and partner reporting.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Real-Time Processing',
          body: 'Event streaming captures every interaction for immediate personalization and analytics.'
        },
        {
          headline: 'Partner Dashboards',
          body: 'Custom reporting dashboards give partners visibility into acquisition and engagement metrics.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Data-driven optimization improves conversion' }
      ]
    },
    {
      id: 'security-compliance',
      title: 'Security & Compliance',
      shortSubtitle: 'Enterprise-Grade Protection',
      narrationScript: 'Built with security and compliance at the core to meet partner regulatory requirements.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Data Protection',
          body: 'End-to-end encryption, SOC 2 compliance, and GDPR-ready data handling.'
        },
        {
          headline: 'KYC Integration',
          body: 'Compliant identity verification integrated with leading KYC providers.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Pre-verified users meet compliance requirements' }
      ]
    }
  ]
};
