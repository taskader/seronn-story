import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ChevronDown, ChevronRight, MessageCircle, Mail } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

const FAQ_DATA: FAQItem[] = [
  {
    category: 'Platform',
    question: 'What is Dayrade?',
    answer: 'Dayrade is a trading tournament platform combined with an autonomous content production engine. We create competitive trading experiences that generate engaging content, build audiences, and convert viewers into qualified customers for our partners.'
  },
  {
    category: 'Platform',
    question: 'What verticals do you support?',
    answer: 'We support three primary verticals: prop firms (funded trader programs), broker/exchanges (retail trading platforms), and crypto casinos (prediction and trading games). Each vertical has customized onboarding flows and qualified acquisition event definitions.'
  },
  {
    category: 'Platform',
    question: 'What is the Spirit Animal identity system?',
    answer: 'Users create anthropomorphic animal personas that reflect their trading style. This unlocks creative range beyond traditional bulls, bears, and candles, creating engaging characters that audiences follow across tournaments, content, and social media.'
  },
  {
    category: 'Content',
    question: 'How does the content engine work?',
    answer: 'Tournament moments are captured in real-time and transformed into multi-platform content: shorts, highlights, daily shows, post-match analysis, and podcasts. Content is distributed across 12+ platforms with optional human review gates at every stage.'
  },
  {
    category: 'Content',
    question: 'Is there human oversight on automated content?',
    answer: 'Yes. All automated content can pass through human editorial review before publication. Partners can configure approval workflows for scripts, graphics, and social posts. Brand safety and compliance controls are available at every stage.'
  },
  {
    category: 'Content',
    question: 'What languages do you support?',
    answer: 'We produce native language content in English, Chinese, Arabic, Spanish, Portuguese, Hindi, and more. Content is culturally adapted, not just translated, ensuring authentic resonance in each market.'
  },
  {
    category: 'Business',
    question: 'What is a Qualified Acquisition Event (QAE)?',
    answer: 'A QAE is a meaningful action that indicates real intent. For crypto casinos: first deposit + verification. For prop firms: paid challenge purchase. For brokers: verified account + first trade. You pay for qualified actions, not impressions.'
  },
  {
    category: 'Business',
    question: 'How does the sponsorship model work?',
    answer: 'Partners get primary inventory rights plus majority share (70%) of co-sponsor revenue from non-competing brands. Seronn retains 30% for alignment. Exclusive ad-free packages are available with adjusted pricing.'
  },
  {
    category: 'Business',
    question: 'What roles does the platform offset?',
    answer: 'The automation is designed to offset producers, video editors, social media managers, writers, researchers, community managers, customer support, and tournament operations staff. Estimated 6+ FTE equivalent depending on operation scale.'
  },
  {
    category: 'Business',
    question: 'Is there a buyout option?',
    answer: 'Yes. Partners can exercise a buyout option at specific milestones. The buyout transfers the league instance, brand assets, workflows, user graph, and history. Pricing is based on a multiple of trailing twelve month recurring fees with a floor value.'
  },
  {
    category: 'Getting Started',
    question: 'How do I request access to internal materials?',
    answer: 'Submit the access request form on the /apply page. We will review your submission and follow up to discuss fit and next steps. Approved partners receive access to detailed internal materials, pricing, and partnership terms.'
  },
  {
    category: 'Getting Started',
    question: 'What is the implementation timeline?',
    answer: 'Typical implementation takes 8-12 weeks from signing to go-live, depending on customization requirements and partner readiness. We provide a dedicated implementation team and ongoing support.'
  }
];

const CATEGORIES = ['Platform', 'Content', 'Business', 'Getting Started'];

export default function FAQ() {
  const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const toggleItem = (index: number) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedItems(newExpanded);
  };

  const filteredFAQ = activeCategory 
    ? FAQ_DATA.filter(item => item.category === activeCategory)
    : FAQ_DATA;

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <motion.div 
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-4" data-testid="text-faq-title">Frequently Asked Questions</h1>
          <p className="text-white/60 max-w-2xl mx-auto">
            Common questions about the Dayrade platform, partnership model, and implementation process.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-2 mb-8">
          <Button
            variant={activeCategory === null ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setActiveCategory(null)}
            className={activeCategory === null ? 'bg-cyan-500 text-black' : 'text-white/60'}
            data-testid="button-category-all"
          >
            All
          </Button>
          {CATEGORIES.map(category => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={activeCategory === category ? 'bg-cyan-500 text-black' : 'text-white/60'}
              data-testid={`button-category-${category.toLowerCase().replace(/\s+/g, '-')}`}
            >
              {category}
            </Button>
          ))}
        </div>

        <div className="space-y-3">
          {filteredFAQ.map((item, index) => {
            const isExpanded = expandedItems.has(index);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card 
                  className="bg-white/5 border-white/10 cursor-pointer hover-elevate"
                  onClick={() => toggleItem(index)}
                  data-testid={`card-faq-${index}`}
                >
                  <CardHeader className="flex flex-row items-center justify-between gap-4 py-4">
                    <CardTitle className="text-white text-base font-medium text-left">
                      {item.question}
                    </CardTitle>
                    {isExpanded ? (
                      <ChevronDown className="h-5 w-5 text-white/40 flex-shrink-0" />
                    ) : (
                      <ChevronRight className="h-5 w-5 text-white/40 flex-shrink-0" />
                    )}
                  </CardHeader>
                  {isExpanded && (
                    <CardContent className="pt-0 pb-4">
                      <p className="text-white/60 text-sm leading-relaxed">{item.answer}</p>
                    </CardContent>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div 
          className="mt-12 p-6 bg-white/5 rounded-lg border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <h3 className="text-lg font-semibold text-white mb-4">Still have questions?</h3>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href="/apply" className="flex-1">
              <Button className="w-full bg-cyan-500 hover:bg-cyan-400 text-black" data-testid="button-request-access-faq">
                <MessageCircle className="mr-2 h-4 w-4" />
                Request Access
              </Button>
            </Link>
            <a href="mailto:partners@dayrade.com" className="flex-1">
              <Button variant="outline" className="w-full border-white/20 text-white" data-testid="button-contact-email">
                <Mail className="mr-2 h-4 w-4" />
                Contact Us
              </Button>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
