import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calculator, DollarSign, Users, TrendingUp, Megaphone, Trophy } from 'lucide-react';

interface ROIInputs {
  currentCAC: number;
  monthlyLeadVolume: number;
  contentTeamSize: number;
  avgSalary: number;
  influencerSpend: number;
  sponsorshipCPM: number;
}

interface ROIOutputs {
  sponsorship: { low: number; high: number };
  employeeOffset: { low: number; high: number };
  customerAcquisition: { low: number; high: number };
  brandAmplification: { low: number; high: number };
  categoryOwnership: { low: number; high: number };
  totalAnnual: { low: number; high: number };
}

function calculateROI(inputs: ROIInputs): ROIOutputs {
  const sponsorship = {
    low: inputs.sponsorshipCPM * 1000 * 12 * 0.5,
    high: inputs.sponsorshipCPM * 1000 * 12 * 2
  };

  const employeeOffset = {
    low: inputs.contentTeamSize * inputs.avgSalary * 0.4,
    high: inputs.contentTeamSize * inputs.avgSalary * 0.8
  };

  const customerAcquisition = {
    low: inputs.monthlyLeadVolume * inputs.currentCAC * 0.3 * 12,
    high: inputs.monthlyLeadVolume * inputs.currentCAC * 0.6 * 12
  };

  const brandAmplification = {
    low: inputs.influencerSpend * 0.5 * 12,
    high: inputs.influencerSpend * 1.2 * 12
  };

  const categoryOwnership = {
    low: 50000,
    high: 500000
  };

  return {
    sponsorship,
    employeeOffset,
    customerAcquisition,
    brandAmplification,
    categoryOwnership,
    totalAnnual: {
      low: sponsorship.low + employeeOffset.low + customerAcquisition.low + brandAmplification.low + categoryOwnership.low,
      high: sponsorship.high + employeeOffset.high + customerAcquisition.high + brandAmplification.high + categoryOwnership.high
    }
  };
}

function formatCurrency(value: number): string {
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}M`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}K`;
  }
  return `$${value.toFixed(0)}`;
}

const PILLAR_CONFIG = [
  { key: 'sponsorship' as const, label: 'Sponsorship Revenue', icon: DollarSign, color: 'text-green-400' },
  { key: 'employeeOffset' as const, label: 'Employee Offset', icon: Users, color: 'text-blue-400' },
  { key: 'customerAcquisition' as const, label: 'Customer Acquisition Savings', icon: TrendingUp, color: 'text-cyan-400' },
  { key: 'brandAmplification' as const, label: 'Brand Amplification Value', icon: Megaphone, color: 'text-purple-400' },
  { key: 'categoryOwnership' as const, label: 'Category Ownership Upside', icon: Trophy, color: 'text-yellow-400' }
];

export default function ROI() {
  const [inputs, setInputs] = useState<ROIInputs>({
    currentCAC: 150,
    monthlyLeadVolume: 500,
    contentTeamSize: 5,
    avgSalary: 75000,
    influencerSpend: 10000,
    sponsorshipCPM: 25
  });

  const [showResults, setShowResults] = useState(false);
  const outputs = calculateROI(inputs);

  const handleInputChange = (key: keyof ROIInputs, value: string) => {
    const numValue = parseFloat(value) || 0;
    setInputs(prev => ({ ...prev, [key]: numValue }));
  };

  return (
    <div className="min-h-screen bg-black pt-24 pb-16 font-body">
      <div className="fixed inset-0 pointer-events-none z-0">
        <div
          className="w-full h-full opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '48px 48px',
            maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 tracking-tight">
            ROI CALCULATOR
            <span className="block text-xl md:text-2xl font-mono font-normal text-cyan-400 mt-4 tracking-widest uppercase">
              Five Pillars of Value
            </span>
          </h1>
          <p className="text-white/40 max-w-lg mx-auto">
            Estimate your potential return across sponsorship, employee offset, customer acquisition, brand amplification, and category ownership.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <Card className="bg-white/5 border-white/10 p-6">
            <h2 className="text-xl font-display font-bold text-white mb-6 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-cyan-400" />
              Your Current Metrics
            </h2>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="currentCAC" className="text-white/60 text-sm">Current Customer Acquisition Cost ($)</Label>
                <Input
                  id="currentCAC"
                  type="number"
                  value={inputs.currentCAC}
                  onChange={(e) => handleInputChange('currentCAC', e.target.value)}
                  className="bg-white/5 border-white/10 text-white mt-1"
                  data-testid="input-cac"
                />
              </div>
              
              <div>
                <Label htmlFor="monthlyLeadVolume" className="text-white/60 text-sm">Monthly Lead Volume</Label>
                <Input
                  id="monthlyLeadVolume"
                  type="number"
                  value={inputs.monthlyLeadVolume}
                  onChange={(e) => handleInputChange('monthlyLeadVolume', e.target.value)}
                  className="bg-white/5 border-white/10 text-white mt-1"
                  data-testid="input-leads"
                />
              </div>
              
              <div>
                <Label htmlFor="contentTeamSize" className="text-white/60 text-sm">Content Team Size (FTEs)</Label>
                <Input
                  id="contentTeamSize"
                  type="number"
                  value={inputs.contentTeamSize}
                  onChange={(e) => handleInputChange('contentTeamSize', e.target.value)}
                  className="bg-white/5 border-white/10 text-white mt-1"
                  data-testid="input-team"
                />
              </div>
              
              <div>
                <Label htmlFor="avgSalary" className="text-white/60 text-sm">Average Salary ($)</Label>
                <Input
                  id="avgSalary"
                  type="number"
                  value={inputs.avgSalary}
                  onChange={(e) => handleInputChange('avgSalary', e.target.value)}
                  className="bg-white/5 border-white/10 text-white mt-1"
                  data-testid="input-salary"
                />
              </div>
              
              <div>
                <Label htmlFor="influencerSpend" className="text-white/60 text-sm">Monthly Influencer/Content Spend ($)</Label>
                <Input
                  id="influencerSpend"
                  type="number"
                  value={inputs.influencerSpend}
                  onChange={(e) => handleInputChange('influencerSpend', e.target.value)}
                  className="bg-white/5 border-white/10 text-white mt-1"
                  data-testid="input-influencer"
                />
              </div>
              
              <div>
                <Label htmlFor="sponsorshipCPM" className="text-white/60 text-sm">Expected Sponsorship CPM ($)</Label>
                <Input
                  id="sponsorshipCPM"
                  type="number"
                  value={inputs.sponsorshipCPM}
                  onChange={(e) => handleInputChange('sponsorshipCPM', e.target.value)}
                  className="bg-white/5 border-white/10 text-white mt-1"
                  data-testid="input-cpm"
                />
              </div>

              <Button 
                onClick={() => setShowResults(true)}
                className="w-full bg-cyan-500 hover:bg-cyan-400 text-black font-semibold mt-4"
                data-testid="button-calculate"
              >
                Calculate ROI
              </Button>
            </div>
          </Card>

          <div className="space-y-4">
            {showResults ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
              >
                {PILLAR_CONFIG.map((pillar) => {
                  const values = outputs[pillar.key];
                  const Icon = pillar.icon;
                  return (
                    <Card key={pillar.key} className="bg-white/5 border-white/10 p-4">
                      <div className="flex items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <Icon className={`w-5 h-5 ${pillar.color}`} />
                          <span className="text-white/80 text-sm">{pillar.label}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-white font-mono text-lg">
                            {formatCurrency(values.low)} - {formatCurrency(values.high)}
                          </span>
                          <span className="text-white/40 text-xs block">per year</span>
                        </div>
                      </div>
                    </Card>
                  );
                })}

                <Card className="bg-cyan-500/10 border-cyan-500/30 p-6 mt-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-cyan-400 font-display font-bold text-lg">Total Annual Value</span>
                    <div className="text-right">
                      <span className="text-white font-mono text-2xl font-bold">
                        {formatCurrency(outputs.totalAnnual.low)} - {formatCurrency(outputs.totalAnnual.high)}
                      </span>
                    </div>
                  </div>
                </Card>

                <p className="text-white/30 text-xs text-center mt-4">
                  Estimates are illustrative. Actual results depend on implementation, market conditions, and partnership terms.
                </p>
              </motion.div>
            ) : (
              <Card className="bg-white/5 border-white/10 p-8 flex items-center justify-center min-h-[400px]">
                <div className="text-center text-white/40">
                  <Calculator className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>Enter your metrics and click Calculate to see estimated ROI across all five pillars.</p>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
