export type IndustryType = 'propFirm' | 'brokerExchange' | 'cryptoCasino';

export interface IndustryCopy {
  headline?: string;
  body?: string;
}

export interface JourneyStep {
  headline: string;
  body: string;
  optionalPopupId?: 'sponsorship' | 'employeeOffset' | 'conversionJourney' | 'funnelMechanics' | 'leagueStructure' | 'rewardsSystem';
  industryCopy?: Partial<Record<IndustryType, IndustryCopy>>;
  narrationAudioSrc?: string;
}

export interface ROICallout {
  pillar: 'Sponsorship' | 'Employee Offset' | 'Customer Acquisition' | 'Brand Amplification' | 'Category Ownership Upside';
  text: string;
}

export interface JourneySection {
  id: string;
  title: string;
  shortSubtitle: string;
  narrationScript?: string;
  narrationAudioSrc?: string;
  componentId: string;
  steps: JourneyStep[];
  roiCallouts: ROICallout[];
  complianceNote?: string;
}

export interface JourneyData {
  id: string;
  name: string;
  title?: string;
  subtitle?: string;
  sections: JourneySection[];
  industryOverrides?: Partial<Record<IndustryType, any>>;
}
