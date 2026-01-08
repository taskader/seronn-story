import { JourneyData } from '../types';

export const featuresJourney: JourneyData = {
  id: 'vault-features',
  name: 'Feature Library',
  sections: [
    {
      id: 'content-features',
      title: 'Content Features',
      shortSubtitle: 'Production Capabilities',
      narrationScript: 'A comprehensive library of content production features powering the automated media pipeline.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'AI Commentators',
          body: 'Virtual influencer personas with consistent characters, voices, and presentation styles.'
        },
        {
          headline: 'Multi-Format Output',
          body: 'Episodes, clips, podcasts, social posts, and written content from single source material.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'No production staff required' }
      ]
    },
    {
      id: 'engagement-features',
      title: 'Engagement Features',
      shortSubtitle: 'User Interaction Tools',
      narrationScript: 'Features designed to maximize user engagement, retention, and community building.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Live Chat',
          body: 'Real-time chat during streams with moderation and engagement tracking.'
        },
        {
          headline: 'Predictions',
          body: 'In-content prediction games let users test their market intuition.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'High engagement drives conversion' }
      ]
    },
    {
      id: 'tournament-features',
      title: 'Tournament Features',
      shortSubtitle: 'Competition System',
      narrationScript: 'Full-featured tournament system with leagues, divisions, and real-time leaderboards.',
      componentId: 'leagueLadder',
      steps: [
        {
          headline: 'Division System',
          body: 'Bronze, Silver, and Gold divisions with promotion and relegation mechanics.'
        },
        {
          headline: 'Live Leaderboards',
          body: 'Real-time rankings updated throughout trading sessions.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Competition drives engagement' }
      ]
    },
    {
      id: 'integration-features',
      title: 'Integration Features',
      shortSubtitle: 'Partner Connections',
      narrationScript: 'Flexible integration capabilities for seamless partner platform connections.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'SSO Support',
          body: 'Single sign-on integration for seamless partner platform transitions.'
        },
        {
          headline: 'API Access',
          body: 'RESTful APIs for custom integrations and data synchronization.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Frictionless handoff to partner platforms' }
      ]
    }
  ]
};
