import { motion } from 'framer-motion';
import { useState } from 'react';
import { 
  HelpCircle,
  ChevronRight,
  Shield,
  Scale,
  TrendingUp,
  Lock,
  Zap,
  Radio,
  Target,
  BarChart3,
  AlertCircle,
  CheckCircle2
} from 'lucide-react';

interface FAQ {
  question: string;
  answer: string;
  linkText?: string;
  linkPage?: string;
  icon: any;
  category: string;
}

const faqs: FAQ[] = [
  {
    category: 'Risk & Compliance',
    question: 'How do you ensure brand safety with AI-generated content?',
    answer: 'Multi-layer safety system: AI content filters pre-publication, human review for sensitive topics, configurable brand guidelines enforcement, and real-time monitoring with instant takedown capability. Partner maintains final editorial control.',
    linkText: 'See Content Factory →',
    linkPage: 'vault-content-factory',
    icon: Shield
  },
  {
    category: 'Risk & Compliance',
    question: 'What is your moderation strategy for community content?',
    answer: 'Automated moderation for spam and violations, escalation protocols for edge cases, partner-defined community guidelines, and transparent appeals process. Moderation dashboard provides real-time visibility and control.',
    linkText: 'See Social Engine →',
    linkPage: 'vault-social-engine',
    icon: AlertCircle
  },
  {
    category: 'Risk & Compliance',
    question: 'What is your compliance posture for regulated industries?',
    answer: 'SOC 2 Type II compliant infrastructure, GDPR and CCPA data handling, configurable data retention policies, and audit trail for all content decisions. Partner controls all user data and PII.',
    icon: Scale
  },
  {
    category: 'Risk & Compliance',
    question: 'How do you ensure content accuracy and prevent misinformation?',
    answer: 'Source verification requirements, fact-checking workflows for sensitive claims, citation tracking for all drama sources, and correction protocols. AI flags questionable claims for human review before publication.',
    linkText: 'See Content Factory →',
    linkPage: 'vault-content-factory',
    icon: Target
  },
  {
    category: 'Technical & Scale',
    question: 'Can the platform scale to millions of users?',
    answer: 'Cloud-native architecture auto-scales to demand. Current infrastructure supports 10M+ MAU without degradation. Tournament system tested to 100K concurrent users. No manual intervention required for growth.',
    linkText: 'See Tech Architecture →',
    linkPage: 'vault-tech-architecture',
    icon: TrendingUp
  },
  {
    category: 'Technical & Scale',
    question: 'What integration effort is required from our team?',
    answer: 'Minimal technical lift. Standard OAuth for account linking (optional), webhook or API for content delivery, embeddable widget for partner sites. Full implementation possible in 2-4 weeks with our support.',
    linkText: 'See Tech Architecture →',
    linkPage: 'vault-tech-architecture',
    icon: Zap
  },
  {
    category: 'Technical & Scale',
    question: 'What streaming and distribution options are available?',
    answer: 'Multi-platform native: YouTube, TikTok, Instagram, X, Reddit, Discord, Twitch. API and RSS feeds for custom distribution. Partner embed widget for owned properties. All formats optimized per platform.',
    linkText: 'See Social Engine →',
    linkPage: 'vault-social-engine',
    icon: Radio
  },
  {
    category: 'Ownership & IP',
    question: 'Who owns the platform code and content IP?',
    answer: 'Partner owns 100% of V2 source code, all digital personalities, and content IP. Zero vendor lock-in. You can operate independently or expand partnership at any time.',
    linkText: 'See Economics →',
    linkPage: 'vault-economics',
    icon: Lock
  },
  {
    category: 'Ownership & IP',
    question: 'What IP risks exist with clean room development?',
    answer: 'Minimal risk: built to partner spec with partner governance, all code reviewed and transferred, no third-party dependencies requiring ongoing licensing, and clear ownership documentation. Partner legal reviews code before acceptance.',
    linkText: 'See Tech Architecture →',
    linkPage: 'vault-tech-architecture',
    icon: Shield
  },
  {
    category: 'Measurement & ROI',
    question: 'What measurement and reporting capabilities are included?',
    answer: 'Real-time analytics dashboard: content performance, user engagement, tournament metrics, revenue attribution, and cohort analysis. Custom reporting available. API access for integration with partner BI tools.',
    linkText: 'See Feature Library →',
    linkPage: 'vault-feature-library',
    icon: BarChart3
  },
  {
    category: 'Measurement & ROI',
    question: 'How do we measure ROI and success?',
    answer: 'Clear KPIs established in discovery phase: user acquisition cost, engagement rates, tournament participation, revenue per user, and viral coefficient. Monthly executive dashboard shows progress against targets.',
    linkText: 'See Activation Plan →',
    linkPage: 'vault-activation-plan',
    icon: Target
  },
  {
    category: 'Partnership Model',
    question: 'What happens if the partnership doesn\'t work out?',
    answer: 'Partner keeps all code, content, and user relationships. Platform continues operating independently. No ongoing fees or obligations beyond agreed contract term. Clean exit at any phase gate.',
    linkText: 'See Economics →',
    linkPage: 'vault-economics',
    icon: CheckCircle2
  }
];

const categories = Array.from(new Set(faqs.map(f => f.category)));

export function VaultFAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleNavigate = (page: string) => {
    // This would normally use the navigation handler from parent
    console.log('Navigate to:', page);
  };

  return (
    <div className="space-y-12">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-400 text-xs tracking-wider mb-6">
          <HelpCircle size={14} />
          <span>EXECUTIVE FAQ</span>
        </div>
        <h1 className="text-white mb-4">Frequently Asked Questions</h1>
        <p className="text-white/60 text-lg">
          Answers to common executive concerns about risk, scale, and partnership
        </p>
      </motion.div>

      {/* Quick Navigation */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-gradient-to-br from-purple-500/10 to-cyan-600/10 border border-purple-500/20 rounded-xl p-6"
      >
        <div className="text-purple-400 text-xs tracking-wider mb-4">TOPICS</div>
        <div className="grid md:grid-cols-4 gap-3">
          {categories.map((category, index) => (
            <motion.button
              key={category}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
              onClick={() => {
                const firstFaqInCategory = faqs.findIndex(f => f.category === category);
                setOpenIndex(firstFaqInCategory);
                // Scroll to the FAQ
                setTimeout(() => {
                  const element = document.getElementById(`faq-${firstFaqInCategory}`);
                  element?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }, 100);
              }}
              className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white/80 text-sm hover:border-purple-500/30 hover:bg-white/10 transition-colors text-left"
            >
              {category}
            </motion.button>
          ))}
        </div>
      </motion.div>

      {/* FAQ Accordion */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="space-y-8"
      >
        {categories.map((category, catIndex) => {
          const categoryFaqs = faqs.filter(f => f.category === category);
          
          return (
            <div key={category}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + catIndex * 0.1 }}
                className="mb-4"
              >
                <div className="text-cyan-400 text-xs tracking-wider mb-2">{category.toUpperCase()}</div>
                <div className="h-px bg-gradient-to-r from-cyan-500/30 to-transparent" />
              </motion.div>

              <div className="space-y-3">
                {categoryFaqs.map((faq, faqIndex) => {
                  const globalIndex = faqs.indexOf(faq);
                  const isOpen = openIndex === globalIndex;
                  const Icon = faq.icon;
                  
                  return (
                    <motion.div
                      key={globalIndex}
                      id={`faq-${globalIndex}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 + catIndex * 0.1 + faqIndex * 0.05 }}
                      className={`bg-white/5 border ${
                        isOpen ? 'border-cyan-500/30' : 'border-white/10'
                      } rounded-xl overflow-hidden transition-colors`}
                    >
                      {/* Question */}
                      <button
                        onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                        className="w-full p-6 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors"
                      >
                        {/* Icon */}
                        <div className={`p-3 ${
                          isOpen ? 'bg-cyan-500/20 border-cyan-500/30' : 'bg-white/5 border-white/10'
                        } border rounded-lg flex-shrink-0 transition-colors`}>
                          <Icon size={20} className={isOpen ? 'text-cyan-400' : 'text-white/60'} />
                        </div>

                        {/* Question text */}
                        <div className="flex-1">
                          <div className={`${
                            isOpen ? 'text-cyan-400' : 'text-white'
                          } transition-colors`}>
                            {faq.question}
                          </div>
                        </div>

                        {/* Arrow */}
                        <motion.div
                          animate={{ rotate: isOpen ? 90 : 0 }}
                          transition={{ duration: 0.2 }}
                          className="flex-shrink-0"
                        >
                          <ChevronRight size={20} className={isOpen ? 'text-cyan-400' : 'text-white/40'} />
                        </motion.div>
                      </button>

                      {/* Answer */}
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          className="border-t border-white/10"
                        >
                          <div className="p-6 pt-4">
                            <p className="text-white/80 leading-relaxed mb-4">
                              {faq.answer}
                            </p>

                            {/* Link to vault page */}
                            {faq.linkText && faq.linkPage && (
                              <button
                                onClick={() => handleNavigate(faq.linkPage!)}
                                className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/20 rounded-lg text-cyan-400 text-sm hover:bg-cyan-500/20 transition-colors"
                              >
                                <span>{faq.linkText}</span>
                              </button>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </motion.div>

      {/* Additional Support CTA */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.6 }}
        className="bg-gradient-to-br from-green-500/10 to-cyan-600/10 border border-green-500/20 rounded-2xl p-8 text-center"
      >
        <HelpCircle size={48} className="text-green-400 mx-auto mb-4" />
        <h2 className="text-white mb-3">Still have questions?</h2>
        <p className="text-white/60 mb-6 max-w-2xl mx-auto">
          Our team is ready to provide detailed answers specific to your use case, infrastructure, and compliance requirements.
        </p>
        <div className="flex items-center justify-center gap-4">
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
            <div className="text-white/60 text-xs mb-1">Response time</div>
            <div className="text-green-400">{'<24 hours'}</div>
          </div>
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
            <div className="text-white/60 text-xs mb-1">Availability</div>
            <div className="text-green-400">24/7 support</div>
          </div>
          <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg">
            <div className="text-white/60 text-xs mb-1">Format</div>
            <div className="text-green-400">Call or email</div>
          </div>
        </div>
      </motion.div>

      {/* Key Assurances */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="space-y-6"
      >
        <div>
          <div className="text-green-400 text-xs tracking-wider mb-2">CORE PRINCIPLES</div>
          <h2 className="text-white mb-2">Our Commitments</h2>
          <p className="text-white/60 text-sm">Non-negotiable partnership values</p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Lock size={20} className="text-green-400" />
              <div className="text-white">Partner Ownership</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              You own the code, content, and user relationships. Zero lock-in, maximum control.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <Shield size={20} className="text-cyan-400" />
              <div className="text-white">Brand Safety First</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Multiple safety layers, partner editorial control, and instant takedown capability.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="bg-white/5 border border-white/10 rounded-xl p-6"
          >
            <div className="flex items-center gap-3 mb-3">
              <CheckCircle2 size={20} className="text-purple-400" />
              <div className="text-white">Transparent Partnership</div>
            </div>
            <p className="text-white/60 text-sm leading-relaxed">
              Clear contracts, honest timelines, and real-time visibility into all operations.
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
export default VaultFAQPage;
