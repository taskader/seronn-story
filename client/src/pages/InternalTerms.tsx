import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, FileText, DollarSign, Target, Radio, Repeat } from 'lucide-react';

export default function InternalTerms() {
  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-4xl mx-auto px-4 py-16">
        <Link href="/internal">
          <Button variant="ghost" className="text-white/60 mb-6" data-testid="button-back">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Hub
          </Button>
        </Link>

        <motion.div 
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold mb-4">Partnership Terms</h1>
          <p className="text-white/60 max-w-2xl">
            Summary of commercial structure, payment schedule, and key terms. Specific pricing discussed in partnership conversations.
          </p>
        </motion.div>

        <div className="space-y-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-cyan-400" />
                </div>
                <CardTitle className="text-white">Schedule C: Payment Structure</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Upfront Mobilization</h4>
                    <p className="text-white/60 text-sm">Infrastructure reserve at signing. Covers servers, software licensing, initial setup, and launch preparation.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Monthly Managed Services Fee</h4>
                    <p className="text-white/60 text-sm">Fixed monthly fee covering platform operation, content production, distribution, and community management.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Go-Live Bonus</h4>
                    <p className="text-white/60 text-sm">Paid at launch milestone. Can be structured as creditable toward variable minimum so totals remain clean.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">CPA Per Qualified Acquisition Event</h4>
                    <p className="text-white/60 text-sm">Variable fee per QAE. Partner pays for qualified actions, not impressions or registrations.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Quarterly Minimum True-Up</h4>
                    <p className="text-white/60 text-sm">Minimum variable commitment per quarter. Ensures baseline revenue for Seronn regardless of acquisition volume.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-green-500/10 flex items-center justify-center">
                  <Target className="h-5 w-5 text-green-400" />
                </div>
                <CardTitle className="text-white">QAE Definitions by Vertical</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="p-4 bg-white/5 rounded-lg border-l-2 border-purple-400">
                    <h4 className="font-semibold text-white mb-1">Crypto Casino</h4>
                    <p className="text-white/60 text-sm">First-time deposit + identity verification threshold. Real money commitment, not just account creation.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border-l-2 border-blue-400">
                    <h4 className="font-semibold text-white mb-1">Prop Firm</h4>
                    <p className="text-white/60 text-sm">Paid challenge purchase. Not funded trader conversion. Partner pays for qualified intent, not post-funding performance.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg border-l-2 border-cyan-400">
                    <h4 className="font-semibold text-white mb-1">Broker / Exchange</h4>
                    <p className="text-white/60 text-sm">Verified trading account + first trade execution. Proven trading interest, not just registration.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-purple-500/10 flex items-center justify-center">
                  <Radio className="h-5 w-5 text-purple-400" />
                </div>
                <CardTitle className="text-white">Schedule D: Sponsorship Terms</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Standard Co-Sponsor Model</h4>
                    <p className="text-white/60 text-sm">Partner gets primary inventory rights plus majority share (70%) of third-party co-sponsor revenue. Seronn retains 30% for alignment.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Exclusive / Ad-Free Package</h4>
                    <p className="text-white/60 text-sm">If partner blocks all third-party sponsors, explicit price uplift applies. Compensates Seronn for foregone sponsorship opportunity.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Brand Safety Rules</h4>
                    <p className="text-white/60 text-sm">Partner approval required for all co-sponsors. No competing categories. Full brand guidelines enforcement.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-yellow-500/10 flex items-center justify-center">
                  <Repeat className="h-5 w-5 text-yellow-400" />
                </div>
                <CardTitle className="text-white">Schedule N: Buyout Option</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Timing</h4>
                    <p className="text-white/60 text-sm">Available at partner option after Year 3 or end of Year 5. Earlier buyout may be negotiated with adjusted terms.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Buyout Formula</h4>
                    <p className="text-white/60 text-sm">Multiple of trailing twelve month recurring fees (managed services + Seronn share of sponsorship). Illustrative range: 3.0x to 4.0x TTM. Floor: $5M.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">Buyout Credit</h4>
                    <p className="text-white/60 text-sm">25% of last 12 months capacity fees credited against buyout price. Recognition of ongoing partnership investment.</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-lg">
                    <h4 className="font-semibold text-white mb-1">What Transfers</h4>
                    <p className="text-white/60 text-sm">League instance, brand assets, workflows, user graph, and history. The audience is the value. Post-buyout support retainer available.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-white/10 flex items-center justify-center">
                  <FileText className="h-5 w-5 text-white/60" />
                </div>
                <CardTitle className="text-white">Schedule B: Deliverables</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-white/60 text-sm space-y-2">
                  <li>Tournament platform instance with partner branding</li>
                  <li>Content production pipeline (shows, shorts, highlights)</li>
                  <li>Multi-platform distribution (12+ channels)</li>
                  <li>Multi-language podcast network</li>
                  <li>Community management and engagement automation</li>
                  <li>Sponsorship inventory management</li>
                  <li>Analytics dashboard and reporting</li>
                  <li>Human-in-the-loop review workflows</li>
                  <li>Partner support and account management</li>
                </ul>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        <motion.div 
          className="mt-12 p-6 bg-white/5 rounded-lg border border-white/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          <h3 className="text-lg font-semibold text-white mb-2">Ready to Discuss Terms?</h3>
          <p className="text-white/60 text-sm mb-4">
            Specific pricing is discussed in partnership conversations. These terms provide the framework for negotiation.
          </p>
          <Link href="/apply">
            <Button className="bg-cyan-500 hover:bg-cyan-400 text-black">
              Start Discussion
            </Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
