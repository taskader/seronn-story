import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { ArrowLeft, Users, DollarSign, TrendingUp, Megaphone, Crown } from 'lucide-react';

const ROLES = [
  { name: 'Producers & Showrunners', count: 2, avgSalary: 85000 },
  { name: 'Video Editors & Motion Designers', count: 3, avgSalary: 65000 },
  { name: 'Social Media Managers', count: 2, avgSalary: 55000 },
  { name: 'Writers & Researchers', count: 2, avgSalary: 60000 },
  { name: 'Community Managers', count: 2, avgSalary: 50000 },
  { name: 'Customer Support', count: 3, avgSalary: 45000 },
  { name: 'Tournament Ops & Moderation', count: 2, avgSalary: 50000 },
];

export default function InternalROI() {
  const [traditionalTeamSize, setTraditionalTeamSize] = useState(16);
  const [avgSalary, setAvgSalary] = useState(60000);
  const [monthlyAcquisitions, setMonthlyAcquisitions] = useState(500);
  const [cpaValue, setCpaValue] = useState(150);
  const [sponsorshipRevenue, setSponsorshipRevenue] = useState(50000);

  const traditionalCost = traditionalTeamSize * avgSalary;
  const seronTeamSize = Math.ceil(traditionalTeamSize * 0.15);
  const seronCost = seronTeamSize * avgSalary;
  const employeeSavings = traditionalCost - seronCost;

  const annualAcquisitions = monthlyAcquisitions * 12;
  const acquisitionValue = annualAcquisitions * cpaValue;

  const annualSponsorship = sponsorshipRevenue * 12;
  const partnerShare = annualSponsorship * 0.7;

  return (
    <div className="min-h-screen bg-black text-white pt-20">
      <div className="max-w-5xl mx-auto px-4 py-16">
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
          <h1 className="text-4xl font-bold mb-4">ROI Calculators</h1>
          <p className="text-white/60 max-w-2xl">
            Illustrative projections across the five value pillars. Adjust inputs to model scenarios for your business.
          </p>
          <p className="text-white/40 text-sm mt-2">
            Note: These are illustrative estimates. Actual results depend on market conditions, execution, and partnership scope.
          </p>
        </motion.div>

        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-orange-500/10 flex items-center justify-center">
                  <Users className="h-5 w-5 text-orange-400" />
                </div>
                <CardTitle className="text-white">Employee Offset Calculator</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-white/60 text-sm block mb-2">
                        Traditional Team Size: {traditionalTeamSize} roles
                      </label>
                      <Slider
                        value={[traditionalTeamSize]}
                        onValueChange={(v) => setTraditionalTeamSize(v[0])}
                        min={5}
                        max={30}
                        step={1}
                        className="w-full"
                        data-testid="slider-team-size"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm block mb-2">
                        Average Salary: ${avgSalary.toLocaleString()}
                      </label>
                      <Slider
                        value={[avgSalary]}
                        onValueChange={(v) => setAvgSalary(v[0])}
                        min={40000}
                        max={100000}
                        step={5000}
                        className="w-full"
                        data-testid="slider-salary"
                      />
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-white/60 text-sm mb-4">Roles We Can Offset:</div>
                    <ul className="text-white/80 text-sm space-y-1">
                      {ROLES.map(role => (
                        <li key={role.name} className="flex justify-between">
                          <span>{role.name}</span>
                          <span className="text-white/40">{role.count}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="grid md:grid-cols-3 gap-4 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Traditional Cost</div>
                    <div className="text-2xl font-bold text-red-400">${traditionalCost.toLocaleString()}/yr</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/40 text-sm">With Seronn ({seronTeamSize} roles)</div>
                    <div className="text-2xl font-bold text-cyan-400">${seronCost.toLocaleString()}/yr</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Estimated Savings</div>
                    <div className="text-2xl font-bold text-green-400">${employeeSavings.toLocaleString()}/yr</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-cyan-500/10 flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-cyan-400" />
                </div>
                <CardTitle className="text-white">Customer Acquisition Value</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="text-white/60 text-sm block mb-2">
                        Monthly Qualified Acquisitions: {monthlyAcquisitions}
                      </label>
                      <Slider
                        value={[monthlyAcquisitions]}
                        onValueChange={(v) => setMonthlyAcquisitions(v[0])}
                        min={100}
                        max={2000}
                        step={50}
                        className="w-full"
                        data-testid="slider-acquisitions"
                      />
                    </div>
                    <div>
                      <label className="text-white/60 text-sm block mb-2">
                        Value Per Acquisition: ${cpaValue}
                      </label>
                      <Slider
                        value={[cpaValue]}
                        onValueChange={(v) => setCpaValue(v[0])}
                        min={50}
                        max={500}
                        step={25}
                        className="w-full"
                        data-testid="slider-cpa"
                      />
                    </div>
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-white/60 text-sm mb-2">QAE by Vertical:</div>
                    <ul className="text-white/80 text-sm space-y-2">
                      <li><span className="text-cyan-400">Crypto Casino:</span> First deposit + verification</li>
                      <li><span className="text-cyan-400">Prop Firm:</span> Paid challenge purchase</li>
                      <li><span className="text-cyan-400">Broker:</span> Verified account + first trade</li>
                    </ul>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Annual Acquisitions</div>
                    <div className="text-2xl font-bold text-white">{annualAcquisitions.toLocaleString()}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Acquisition Value</div>
                    <div className="text-2xl font-bold text-green-400">${acquisitionValue.toLocaleString()}/yr</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="bg-white/5 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-purple-500/10 flex items-center justify-center">
                  <Megaphone className="h-5 w-5 text-purple-400" />
                </div>
                <CardTitle className="text-white">Sponsorship Revenue Share</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="text-white/60 text-sm block mb-2">
                      Monthly Sponsorship Revenue: ${sponsorshipRevenue.toLocaleString()}
                    </label>
                    <Slider
                      value={[sponsorshipRevenue]}
                      onValueChange={(v) => setSponsorshipRevenue(v[0])}
                      min={10000}
                      max={200000}
                      step={10000}
                      className="w-full"
                      data-testid="slider-sponsorship"
                    />
                  </div>
                  <div className="bg-white/5 rounded-lg p-4">
                    <div className="text-white/60 text-sm mb-2">Revenue Split:</div>
                    <ul className="text-white/80 text-sm space-y-1">
                      <li>Partner share: 70%</li>
                      <li>Seronn share: 30%</li>
                    </ul>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-white/10">
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Annual Sponsorship</div>
                    <div className="text-2xl font-bold text-white">${annualSponsorship.toLocaleString()}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Partner Share</div>
                    <div className="text-2xl font-bold text-green-400">${partnerShare.toLocaleString()}/yr</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border-white/10">
              <CardHeader className="flex flex-row items-center gap-3">
                <div className="w-10 h-10 rounded-md bg-yellow-500/10 flex items-center justify-center">
                  <Crown className="h-5 w-5 text-yellow-400" />
                </div>
                <CardTitle className="text-white">Total Projected Value</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Employee Offset</div>
                    <div className="text-xl font-bold text-green-400">${employeeSavings.toLocaleString()}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Acquisition Value</div>
                    <div className="text-xl font-bold text-green-400">${acquisitionValue.toLocaleString()}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white/40 text-sm">Sponsorship</div>
                    <div className="text-xl font-bold text-green-400">${partnerShare.toLocaleString()}</div>
                  </div>
                  <div className="text-center border-l border-white/10">
                    <div className="text-white/40 text-sm">Total Annual Value</div>
                    <div className="text-2xl font-bold text-cyan-400">
                      ${(employeeSavings + acquisitionValue + partnerShare).toLocaleString()}
                    </div>
                  </div>
                </div>
                <p className="text-white/40 text-xs text-center mt-4">
                  Plus: Brand amplification reach and category ownership upside (difficult to quantify, significant strategic value)
                </p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
