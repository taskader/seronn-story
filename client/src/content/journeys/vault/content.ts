import { JourneyData } from '../types';

export const contentJourney: JourneyData = {
  id: 'vault-content',
  name: 'Content Factory Pipeline',
  sections: [
    {
      id: 'signal-scraping',
      title: 'Signal Scraping',
      shortSubtitle: 'Stage 1: Intelligence Gathering',
      narrationScript: 'The content factory begins with signal scraping. AI monitors public trading conversations across X, Reddit, Discord, Stocktwits, and specialized forums. Topics, tickers, catalysts, and sentiment extracted in real-time.',
      componentId: 'contentFactory',
      steps: [
        {
          headline: 'Public Conversation Monitoring',
          body: 'AI crawls major trading communities continuously. No private data, only public discourse that shapes market narratives.',
        },
        {
          headline: 'Signal Extraction',
          body: 'Topics, mentioned tickers, potential catalysts, and overall sentiment extracted and structured for content generation.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces research and curation roles' }
      ]
    },
    {
      id: 'ai-commentary',
      title: 'AI Commentary',
      shortSubtitle: 'Stage 2: Script Generation',
      narrationScript: 'Raw signals transform into show scripts. Our influencer commentator personas have consistent voices, styles, and entertainment value. AI writes the words, characters deliver the personality.',
      componentId: 'complianceGate',
      steps: [
        {
          headline: 'Persona-Based Scripting',
          body: 'Each commentator character has defined voice, style, and perspective. Scripts generated in their voice, maintaining consistency.',
          optionalPopupId: 'employeeOffset'
        },
        {
          headline: 'Market Education',
          body: 'Educational content woven into entertainment. Viewers learn while they engage, building value beyond pure competition.',
        },
        {
          headline: 'Segment Structure',
          body: 'Shows structured with opening hooks, segment beats, transitions, and calls-to-action. Professional format, automated production.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces writers and script editors' },
        { pillar: 'Brand Amplification', text: 'Consistent voice at scale' }
      ]
    },
    {
      id: 'episode-assembly',
      title: 'Full Episode Assembly',
      shortSubtitle: 'Stage 3: Video Production',
      narrationScript: 'Approved scripts flow into automated video production. Virtual commentators present, graphics overlay, sponsor placements appear, and full episodes emerge without manual editing.',
      componentId: 'verificationGate',
      steps: [
        {
          headline: 'Virtual Commentator Rendering',
          body: 'AI-driven personas present content with consistent character. Lip sync, expressions, and delivery automated.',
        },
        {
          headline: 'Graphics & Overlays',
          body: 'Partner branding, ticker displays, sponsor placements, and visual effects applied from templates.',
        },
        {
          headline: 'Full Episode Output',
          body: '30-60 minute daily shows produced automatically. Post-market recaps, weekly roundups, special events.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces video editors and production staff' },
        { pillar: 'Sponsorship', text: 'Pre-roll and mid-roll inventory' }
      ]
    },
    {
      id: 'highlight-detection',
      title: 'Highlight Detection',
      shortSubtitle: 'Stage 4: Moment Identification',
      narrationScript: 'AI watches completed episodes and identifies the moments worth sharing. Dramatic trades, key insights, quotable lines, reaction-worthy content. The algorithm knows what goes viral.',
      componentId: 'oneClickOnboard',
      steps: [
        {
          headline: 'Engagement Prediction',
          body: 'AI identifies moments with viral potential. Dramatic reversals, sharp insights, humorous exchanges flagged automatically.',
        },
        {
          headline: 'Timestamp Marking',
          body: 'Start and end points set for each highlight. Context preserved, payoffs included, hooks positioned.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'AI identifies best moments for maximum reach' }
      ]
    },
    {
      id: 'clip-extraction',
      title: 'Clip Extraction',
      shortSubtitle: 'Stage 5: Multi-Format Rendering',
      narrationScript: 'Marked highlights become platform-ready clips. Vertical for TikTok, square for Instagram, landscape for YouTube. 15 to 60 seconds optimized for each algorithm.',
      componentId: 'identityCard',
      steps: [
        {
          headline: 'Multi-Aspect Rendering',
          body: 'Single source clip rendered in vertical (9:16), square (1:1), and landscape (16:9) formats automatically.',
        },
        {
          headline: 'Platform Optimization',
          body: 'Duration, hook placement, text style, and CTA positioning tailored per platform best practices.',
        }
      ],
      roiCallouts: [
        { pillar: 'Employee Offset', text: 'Replaces clip editors and format specialists' }
      ]
    },
    {
      id: 'caption-generation',
      title: 'Caption Generation',
      shortSubtitle: 'Stage 6: Copy & Hooks',
      narrationScript: 'Every clip needs captions, hashtags, and hooks. AI generates platform-specific copy that drives engagement and directs traffic.',
      componentId: 'rewardsLoop',
      steps: [
        {
          headline: 'Platform-Native Copy',
          body: 'Captions written for each platform\'s audience and algorithm. Hashtags, mentions, and CTAs optimized.',
        },
        {
          headline: 'Hook Optimization',
          body: 'Opening lines designed to stop scrolling. AI tests patterns that drive watch-through and engagement.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Platform-native copy increases reach' }
      ]
    },
    {
      id: 'thumbnail-creation',
      title: 'Thumbnail Creation',
      shortSubtitle: 'Stage 7: Visual Hooks',
      narrationScript: 'Click-worthy thumbnails generated automatically. Text overlays, facial expressions, visual contrast designed for maximum click-through.',
      componentId: 'heroStadium',
      steps: [
        {
          headline: 'Attention-Grabbing Design',
          body: 'Thumbnails designed with proven click-through patterns. High contrast, clear text, emotional expressions.',
        },
        {
          headline: 'Variant Testing',
          body: 'Multiple thumbnail variants generated for A/B testing. Performance data informs future optimization.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Optimized thumbnails increase click-through' }
      ]
    },
    {
      id: 'quality-check',
      title: 'Quality Check',
      shortSubtitle: 'Stage 8: Human Approval',
      narrationScript: 'Before anything publishes, human review is available. Brand safety, accuracy, compliance all verified. AI proposes, humans approve.',
      componentId: 'termsLock',
      steps: [
        {
          headline: 'Editorial Review',
          body: 'All content can be queued for human review. Scripts, graphics, clips, and captions verified before publishing.',
        },
        {
          headline: 'Brand Safety',
          body: 'Partner brand guidelines enforced. Sensitive topics, potential controversies, and compliance issues flagged.',
        },
        {
          headline: 'Approval Workflow',
          body: 'Approve, request changes, or reject. Human judgment at the final gate.',
        }
      ],
      roiCallouts: [
        { pillar: 'Brand Amplification', text: 'Human oversight ensures quality and safety' }
      ],
      complianceNote: 'Human approval available before all automated publishing'
    }
  ]
};
