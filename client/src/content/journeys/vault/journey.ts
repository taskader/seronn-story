import { JourneyData } from '../types';

export const journeyJourney: JourneyData = {
  id: 'vault-journey',
  name: 'The Journey',
  sections: [
    {
      id: 'viewer-stage',
      title: 'Viewer Stage',
      shortSubtitle: 'Discovery & First Impressions',
      narrationScript: 'Every journey begins with discovery. Users encounter Dayrade content across social platforms, drawn in by viral clips and engaging commentary.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Content Discovery',
          body: 'Users discover trading content through viral clips on TikTok, YouTube Shorts, Instagram Reels, and X posts.'
        },
        {
          headline: 'Brand Exposure',
          body: 'Partner branding seamlessly integrated into every piece of content, building awareness without interruption.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Organic reach across 10+ social platforms' }
      ]
    },
    {
      id: 'user-stage',
      title: 'User Stage',
      shortSubtitle: 'Account Creation & Identity',
      narrationScript: 'Viewers become users when they create an account to unlock personalization features and earn reward points.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Spirit Animal Avatar',
          body: 'Every user gets a unique AI-generated Spirit Animal avatar representing their trading personality.'
        },
        {
          headline: 'Reward Points',
          body: 'Engagement earns points that unlock features, merchandise discounts, and tournament entries.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Low-friction account creation' }
      ]
    },
    {
      id: 'verified-stage',
      title: 'Verified Stage',
      shortSubtitle: 'Identity Confirmation',
      narrationScript: 'Users who verify their identity unlock premium features and become eligible for real tournament rewards.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Identity Verification',
          body: 'Compliant KYC process verifies user identity without friction, meeting partner regulatory requirements.'
        },
        {
          headline: 'Verified Badge',
          body: 'Verified users earn a badge displayed on their profile and player cards.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Pre-verified users ready for partner handoff' }
      ]
    },
    {
      id: 'player-stage',
      title: 'Player Stage',
      shortSubtitle: 'Tournament Competition',
      narrationScript: 'Verified users become players when they enter tournaments, competing for leaderboard positions and rewards.',
      componentId: 'leagueLadder',
      steps: [
        {
          headline: 'Tournament Entry',
          body: 'Players join daily, weekly, and monthly competitions in their preferred trading categories.'
        },
        {
          headline: 'Leaderboard Climbing',
          body: 'Performance tracked in real-time with live rankings across Bronze, Silver, and Gold divisions.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Highly engaged trading enthusiasts' }
      ]
    },
    {
      id: 'partner-customer',
      title: 'Partner Customer',
      shortSubtitle: 'Qualified Acquisition Event',
      narrationScript: 'The ultimate conversion: players become partner customers through qualified acquisition events tailored to each vertical.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'One-Click Handoff',
          body: 'Seamless transition from Dayrade to partner platform with pre-filled data and verified credentials.'
        },
        {
          headline: 'QAE Completion',
          body: 'First deposit, challenge purchase, or verified trade completes the acquisition event.'
        }
      ],
      roiCallouts: [
        { pillar: 'Customer Acquisition', text: 'Exclusive qualified leads with verified intent' }
      ]
    }
  ]
};
