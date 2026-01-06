import { useScrollytelling } from '@/context/ScrollytellingContext';
import { IndustryType } from '@/content/journeys/dayradePitch';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';

const industries: { value: IndustryType; label: string }[] = [
  { value: 'propFirm', label: 'Prop Firm' },
  { value: 'brokerExchange', label: 'Broker/Exchange' },
  { value: 'cryptoCasino', label: 'Crypto Casino' }
];

export function IndustrySelector() {
  const { industry, setIndustry } = useScrollytelling();

  return (
    <Tabs value={industry} onValueChange={(v) => setIndustry(v as IndustryType)}>
      <TabsList className="bg-white/5 border border-white/10">
        {industries.map((ind) => (
          <TabsTrigger
            key={ind.value}
            value={ind.value}
            className="text-xs data-[state=active]:bg-cyan-500/20 data-[state=active]:text-cyan-400"
            data-testid={`tab-industry-${ind.value}`}
          >
            {ind.label}
          </TabsTrigger>
        ))}
      </TabsList>
    </Tabs>
  );
}
