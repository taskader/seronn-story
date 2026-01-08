import { JourneyData } from '../types';

export const economicsJourney: JourneyData = {
  id: 'vault-economics',
  name: 'Economics & Employee Offset',
  sections: [
    {
      id: 'traditional-team',
      title: 'Traditional Team Costs',
      shortSubtitle: 'What You\'d Pay Otherwise',
      narrationScript: 'Let\'s examine what building this operation traditionally would cost. Video editors, social managers, community leads, content producers, podcast staff, and engagement specialists. The numbers add up fast.',
      componentId: 'roiPillars',
      steps: [
        {
          headline: 'Video Production Staff',
          body: '2-3 full-time video editors at $60-90K each. Senior editor for oversight, junior editors for volume. $180K-$270K annually.',
        },
        {
          headline: 'Social Media Team',
          body: '1-2 social media managers at $80K each. Platform specialists, scheduling, engagement tracking. $80K-$160K annually.',
        },
        {
          headline: 'Community Management',
          body: '1 community manager at $70K. Discord moderation, comment responses, user support. Often overwhelmed at scale.',
        },
        {
          headline: 'Content Production',
          body: '1 content producer at $90K. Show planning, script development, asset coordination. The person who makes it all work.',
        },
        {
          headline: 'Podcast & Audio',
          body: '0.5 FTE podcast producer at $45K. Recording, editing, distribution. Often a side duty for someone else.',
        },
        {
          headline: 'Engagement Specialist',
          body: '0.5 FTE engagement specialist at $40K. Comment responses, community growth, retention tactics.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Traditional team costs $505K-$705K+ annually' }
      ]
    },
    {
      id: 'dayrade-automation',
      title: 'Dayrade Automation',
      shortSubtitle: 'Zero Dedicated Staff Required',
      narrationScript: 'Dayrade\'s autonomous pipeline replaces all these roles. No video editors. No social managers. No community staff. The AI does the work, humans provide oversight.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Video Production',
          body: 'AI generates full episodes, highlight clips, and multi-format content automatically. No video editors required.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Social Management',
          body: 'AI handles scheduling, formatting, posting, and platform optimization across 10+ channels simultaneously.',
        },
        {
          headline: 'Community Engagement',
          body: 'AI monitors comments, generates responses, flags issues, and maintains community presence with human oversight.',
        },
        {
          headline: 'Content Production',
          body: 'AI handles script generation, asset creation, show planning, and coordination. The pipeline runs itself.',
        },
        {
          headline: 'Podcast Production',
          body: 'Multi-language podcasts generated automatically. Chinese, Spanish, Arabic, Portuguese, Hindi, and more.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: '6+ FTE roles automated by AI pipeline' }
      ]
    },
    {
      id: 'output-comparison',
      title: 'Output Comparison',
      shortSubtitle: 'More Output, Less Cost',
      narrationScript: 'The comparison isn\'t just about cost savings. Dayrade produces more content, faster, with greater consistency than any human team could match.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Content Volume',
          body: 'Traditional team: 2-3 videos per week. Dayrade: Daily shows plus 50+ clips. 10x+ content output.',
        },
        {
          headline: 'Platform Coverage',
          body: 'Traditional team: 2-3 platforms actively managed. Dayrade: 10+ platforms with simultaneous publishing.',
        },
        {
          headline: 'Response Time',
          body: 'Traditional team: 4-24 hours for engagement responses. Dayrade: Under 1 hour with human approval.',
        },
        {
          headline: 'Language Coverage',
          body: 'Traditional team: Usually English only. Dayrade: 6+ languages for podcasts and content.',
        },
        {
          headline: 'Scaling Cost',
          body: 'Traditional team: Linear cost increase with output. Dayrade: Minimal marginal cost for additional content.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: '10x content output at fraction of cost' },
        { pillar: 'Brand Amplification', text: 'Consistency impossible for human teams' }
      ]
    },
    {
      id: 'roi-calculation',
      title: 'ROI Calculation',
      shortSubtitle: 'Value Across All Pillars',
      narrationScript: 'Employee offset is just one pillar of value. Add sponsorship revenue, customer acquisition, brand amplification, and category ownership upside for total ROI.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Employee Offset Value',
          body: '$505K-$705K+ annual value from replaced roles. Real costs eliminated or never incurred.',
        },
        {
          headline: 'Sponsorship Revenue',
          body: 'Partner receives 70% of third-party sponsor revenue across broadcast, podcast, social, and platform inventory.',
        },
        {
          headline: 'Customer Acquisition',
          body: 'Qualified acquisition events priced per your vertical. Pay for action, not impressions. Higher LTV customers.',
        },
        {
          headline: 'Brand Amplification',
          body: 'Organic reach worth 40-60% reduction in paid acquisition costs. Content that compounds over time.',
        },
        {
          headline: 'Category Ownership',
          body: 'First-mover advantage in finance esports. Media asset value grows with audience. Buyout option at 3-4x TTM.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: '$505K-$705K+ annual offset value' },
        { pillar: 'Sponsorship', text: '70% of third-party sponsor revenue' },
        { pillar: 'Customer Acquisition', text: 'Pay for qualified actions only' },
        { pillar: 'Brand Amplification', text: '40-60% paid acquisition offset' },
        { pillar: 'Category Ownership Upside', text: 'First-mover in finance esports' }
      ]
    },
    {
      id: 'infinite-scale',
      title: 'Infinite Scale Potential',
      shortSubtitle: 'No Marginal Headcount',
      narrationScript: 'The most powerful economic advantage: scaling without proportional cost. Double the tournaments, triple the content, expand to new languages, no new hires required.',
      componentId: 'accessGate',
      steps: [
        {
          headline: 'Content Scale',
          body: 'More tournaments, more shows, more clips. AI capacity grows without headcount.',
        },
        {
          headline: 'Language Expansion',
          body: 'New language markets added with same infrastructure. Spanish, Chinese, Arabic, Portuguese, Hindi, and beyond.',
        },
        {
          headline: 'Asset Class Expansion',
          body: 'Crypto, FX, commodities, indices. New league instances replicate the same automated system.',
          industryCopy: {
            propFirm: { body: 'Multi-asset leagues identify traders with diverse strategy skills.' },
            brokerExchange: { body: 'Asset class expansion aligns with your multi-market product offerings.' },
            cryptoCasino: { body: 'Crypto leagues and prediction markets expand engagement opportunities.' }
          }
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Scale without proportional headcount' },
        { pillar: 'Category Ownership Upside', text: 'Network effects compound over time' }
      ]
    }
  ]
};
