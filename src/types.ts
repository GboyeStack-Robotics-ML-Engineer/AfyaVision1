export type HealthStatus = 'RED' | 'YELLOW' | 'GREEN';
export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
export type RiskLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface SymptomResult {
  diagnosis: string;
  action: string;
  outbreakAlert: boolean;
  probability: string;
  severity: Severity;
}

export interface MalnutritionResult {
  status: HealthStatus;
  confidence: number;
  advice: string;
}

export interface ScamResult {
  isScam: boolean;
  riskLevel: RiskLevel;
  reasoning: string;
  advice: string;
}

export interface HealthCase {
  id: string;
  timestamp: number;
  location: {
    lat: number;
    lng: number;
    village: string;
  };
  symptoms: string;
  diagnosis: string;
  severity: Severity;
  outbreakAlert: boolean;
}
