import { JourneyData } from './types';

export const overviewJourney: JourneyData = {
  id: 'overview',
  name: 'Dayrade Platform Overview',
  sections: [
    {
      id: 'intro',
      title: 'Finance Meets Esports',
      shortSubtitle: 'A New Category',
      narrationScript: 'Imagine owning the platform where trading competition meets media entertainment. Dayrade transforms your brand into a self-sustaining ecosystem that acquires customers, builds audience, and creates lasting value.',
      componentId: 'source',
      steps: [
        {
          headline: 'Trading Tournaments Meet Media Empire',
          body: 'Dayrade combines competitive trading with autonomous content production. Participants compete, content flows, audiences grow, and customers convert.',
          industryCopy: {
            propFirm: { body: 'Attract and evaluate funded trader candidates through gamified competitions that showcase skill and commitment before capital allocation.' },
            brokerExchange: { body: 'Drive platform adoption through competitive trading that demonstrates your execution quality, market access, and trading experience.' },
            cryptoCasino: { body: 'Blend prediction markets with trading tournaments for an entertainment experience that drives deposits, engagement, and retention.' }
          }
        },
        {
          headline: 'Spirit Animal Identity System',
          body: 'Users create anthropomorphic animal personas that reflect their trading style. This unlocks massive creative range beyond traditional bulls, bears, and candles.',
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
      narrationScript: 'Our partnership delivers value across five distinct pillars: sponsorship inventory, employee cost offset, customer acquisition, brand amplification, and category ownership upside.',
      componentId: 'dashboard',
      steps: [
        {
          headline: 'Sponsorship Inventory',
          body: 'Premium placement across dashboard overlays, broadcast graphics, podcasts, ancillary shows, and social media. Non-competing co-sponsors welcome.',
          optionalPopupId: 'sponsorship'
        },
        {
          headline: 'Employee Offset',
          body: 'Our automation is designed to replace roles across production, editing, research, community management, support, and tournament operations.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Customer Acquisition',
          body: 'Qualified acquisition events by vertical with exclusive partner handoff. Viewer becomes user, user becomes verified, verified becomes player, player becomes your customer.'
        },
        {
          headline: 'Brand Amplification',
          body: 'Always-on content from tournaments, daily shows, post-match analysis, shorts, highlights, and participant-generated content across 12+ platforms.'
        },
        {
          headline: 'Category Ownership Upside',
          body: 'Potential to become the de facto finance esports league with media asset value and expansion across asset classes.'
        }
      ],
      roiCallouts: [
        { pillar: 'Sponsorship', text: 'Multiple revenue streams from media inventory' },
        { pillar: 'Employee Offset', text: '6+ FTE roles can be offset' },
        { pillar: 'Customer Acquisition', text: 'Higher conversion vs paid ads' },
        { pillar: 'Brand Amplification', text: '12+ platform simultaneous presence' },
        { pillar: 'Category Ownership Upside', text: 'First-mover in finance esports' }
      ]
    },
    {
      id: 'commentators',
      title: 'Influencer Commentators',
      shortSubtitle: 'Owned Talent Network',
      narrationScript: 'Our commentators are not just talent. They are influencer brands we develop and grow. The same characters appear across live tournaments, daily shows, post-match analysis, shorts, and social.',
      componentId: 'ai',
      steps: [
        {
          headline: 'Character-Driven Content',
          body: 'Consistent personalities that audiences follow across tournament broadcasts, daily market shows, post-match recaps, and social media engagement.'
        },
        {
          headline: 'Cross-Platform Presence',
          body: 'Each commentator persona maintains presence on YouTube, TikTok, Instagram, X, and podcast channels, building audience loyalty over time.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Owned talent creates consistent brand voice' },
        { pillar: 'Category Ownership Upside', text: 'Talent IP value grows with audience' }
      ]
    },
    {
      id: 'distribution',
      title: 'Multi-Platform Distribution',
      shortSubtitle: 'Everywhere Your Audience Lives',
      narrationScript: 'Content publishes simultaneously across twelve platforms in multiple languages, reaching potential users globally. All with human oversight ensuring quality and compliance.',
      componentId: 'platform',
      steps: [
        {
          headline: '12+ Platform Publishing',
          body: 'X, Threads, Instagram, Facebook, YouTube, TikTok, Reddit, Discord, Twitch, Bluesky, and expanding. Native content for each platform algorithm.'
        },
        {
          headline: 'Streaming on Twitch & YouTube',
          body: 'Live tournament broadcasts on Twitch and YouTube first, with optional expansion to additional streaming platforms.'
        },
        {
          headline: 'Human-in-the-Loop Compliance',
          body: 'All outbound media can be reviewed by a human gate before publishing. Brand safety and partner approval workflows built in.'
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Unified presence across all major channels' }
      ],
      complianceNote: 'Human review available before all automated publishing'
    },
    {
      id: 'cta',
      title: 'Request Partner Access',
      shortSubtitle: 'See the Full Picture',
      narrationScript: 'Ready to explore a partnership? Request access to see our deep-dive materials, live demos, and ROI projections tailored to your business.',
      componentId: 'join',
      steps: [
        {
          headline: 'Request Access',
          body: 'Submit your details to explore our internal materials, pricing, and partnership terms. We will follow up to discuss fit and next steps.'
        }
      ],
      roiCallouts: []
    }
  ]
};
