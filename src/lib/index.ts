export const ROUTE_PATHS = {
  CALCULADORAS: '/calculadoras',
  ESCALAS: '/escalas',
  VIA_AEREA: '/via-aerea',
  ANESTESIA: '/anestesia',
} as const;

export type Sex = 'M' | 'F';

export type RiskLevel = 'low' | 'medium' | 'high';

export interface PatientData {
  sex: Sex;
  weight: number;
  height: number;
  age?: number;
  creatinine?: number;
  hctInitial?: number;
  hctMinimum?: number;
}

export interface IBWResult {
  ibw: number;
  abw?: number;
  formula: string;
  vtRange: {
    min: number;
    max: number;
  };
}

export interface VTResult {
  vtMin: number;
  vtMax: number;
  peepRecommendation: string;
  protectiveVentilation: boolean;
}

export interface ABLResult {
  ebv: number;
  abl: number;
  transfusionTrigger: string;
  riskLevel: RiskLevel;
}

export interface GFRResult {
  gfr: number;
  ckdStage: number;
  stageDescription: string;
  riskLevel: RiskLevel;
  clinicalInterpretation: string;
}

export interface IMCResult {
  imc: number;
  category: string;
  obesityClass?: string;
  riskLevel: RiskLevel;
  clinicalInterpretation: string;
}

export interface InductionDrug {
  id: string;
  name: string;
  doseRange: {
    min: number;
    max: number;
    unit: string;
  };
  routes: Array<'IV' | 'IM'>;
  concentration?: string;
  mechanism: string;
  onset: string;
  duration: string;
  indications: string[];
  contraindications: string[];
  specialNotes: string[];
}

export interface NeuroaxialDrug {
  id: string;
  name: string;
  concentration: string;
  doseRange: {
    cesarean?: string;
    lowerAbdomen?: string;
    lowerLimbs?: string;
    general?: string;
  };
  volume?: string;
  infusionRate?: string;
  onset: string;
  duration: string;
  notes: string[];
}

export interface AirwayScale {
  id: string;
  name: string;
  grades: Array<{
    grade: number | string;
    description: string;
    visible?: string;
    difficulty: RiskLevel;
  }>;
}
