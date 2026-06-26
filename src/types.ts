// Type definitions for Balcão Seguro App
export interface Protocol {
  id: string;
  name: string;
  description: string;
  steps: string[];
}

export interface Medicine {
  id: string;
  name: string;
  dosage: string;
  contraindications: string[];
}

export interface TriageResult {
  riskLevel: 'baixo' | 'médio' | 'alto';
  recommendation: string;
  protocols: Protocol[];
}
