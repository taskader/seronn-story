import { JourneyData } from '../types';

export const conversionJourney: JourneyData = {
  id: 'vault-conversion',
  name: 'Website Conversion',
  sections: [
    {
      id: 'landing-optimization',
      title: 'Landing Optimization',
      shortSubtitle: 'First Impressions That Convert',
      narrationScript: 'Every visitor journey starts with optimized landing experiences designed to maximize engagement and minimize bounce.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Dynamic Content',
          body: 'Landing pages adapt based on traffic source, showing relevant content and calls-to-action.'
        },
        {
          headline: 'A/B Testing',
          body: 'Continuous optimization through variant testing of headlines, CTAs, and page layouts.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Optimized conversion funnels' }
      ]
    },
    {
      id: 'signup-flow',
      title: 'Signup Flow',
      shortSubtitle: 'Frictionless Account Creation',
      narrationScript: 'The signup process is designed for speed, using social auth and progressive disclosure to capture users quickly.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Social Authentication',
          body: 'One-click signup via Google, Apple, Discord, or X authentication.'
        },
        {
          headline: 'Progressive Profile',
          body: 'Collect additional information progressively as users engage with the platform.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Reduced signup friction' }
      ]
    },
    {
      id: 'verification-funnel',
      title: 'Verification Funnel',
      shortSubtitle: 'Compliant Identity Verification',
      narrationScript: 'Identity verification is positioned as a value unlock, not a barrier, driving high completion rates.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Value-First Messaging',
          body: 'Users understand verification unlocks real rewards and tournament eligibility.'
        },
        {
          headline: 'Streamlined KYC',
          body: 'Quick document verification with automated processing and clear status updates.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Pre-verified users for partner compliance' }
      ]
    },
    {
      id: 'partner-handoff',
      title: 'Partner Handoff',
      shortSubtitle: 'Seamless Platform Transition',
      narrationScript: 'The handoff to partner platforms is designed to feel like a natural extension of the Dayrade experience.',
      componentId: 'accessGate',
      steps: [
        {
          headline: 'Data Pre-Fill',
          body: 'Verified user data pre-populates partner registration forms for instant onboarding.'
        },
        {
          headline: 'Exclusive Offers',
          body: 'Partner-specific welcome bonuses and incentives drive completion of acquisition events.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'High-intent qualified leads' }
      ]
    }
  ]
};
