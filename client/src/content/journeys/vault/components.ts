import { JourneyData } from '../types';

export const componentsJourney: JourneyData = {
  id: 'vault-components',
  name: 'Component Library',
  sections: [
    {
      id: 'ui-components',
      title: 'UI Components',
      shortSubtitle: 'Interface Elements',
      narrationScript: 'Reusable UI components that power the Dayrade platform experience.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Player Cards',
          body: 'Dynamic cards displaying user stats, achievements, and Spirit Animal avatars.'
        },
        {
          headline: 'Leaderboard Widgets',
          body: 'Embeddable leaderboard components for real-time tournament rankings.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Consistent brand experience' }
      ]
    },
    {
      id: 'content-components',
      title: 'Content Components',
      shortSubtitle: 'Media Elements',
      narrationScript: 'Building blocks for content production and display across platforms.',
      componentId: 'podcastStudio',
      steps: [
        {
          headline: 'Video Players',
          body: 'Custom video players with engagement tracking and partner branding.'
        },
        {
          headline: 'Clip Cards',
          body: 'Social-ready clip previews with auto-play and sharing integration.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Branded content distribution' }
      ]
    },
    {
      id: 'gamification-components',
      title: 'Gamification Components',
      shortSubtitle: 'Engagement Elements',
      narrationScript: 'Components that drive engagement through gamification and rewards.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Progress Bars',
          body: 'Visual indicators for level progress, achievements, and rewards.'
        },
        {
          headline: 'Badge Displays',
          body: 'Achievement badge collections with rarity indicators and details.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Gamification drives retention' }
      ]
    },
    {
      id: 'analytics-components',
      title: 'Analytics Components',
      shortSubtitle: 'Reporting Elements',
      narrationScript: 'Dashboard components for visualizing metrics and performance data.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Metric Cards',
          body: 'Key performance indicators displayed in clear, actionable formats.'
        },
        {
          headline: 'Chart Widgets',
          body: 'Interactive charts for trend analysis and performance tracking.'
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Self-service analytics' }
      ]
    }
  ]
};
