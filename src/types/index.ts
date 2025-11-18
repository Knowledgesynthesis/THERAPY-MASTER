// Core data models for Therapy Master

export interface Condition {
  id: string;
  name: string;
  category: string;
  description: string;
  firstLine: Treatment[];
  addOn: Treatment[];
  switchOptions: Treatment[];
  monitoring: MonitoringItem[];
  complicationsPrevention: string[];
  outpatientVsInpatient: DispositionCriteria;
  pitfalls: string[];
  guidelines: string[];
}

export interface Treatment {
  id: string;
  name: string;
  description: string;
  indications: string[];
  contraindications: string[];
  sideEffects: string[];
  monitoring: string[];
  dosing?: string;
  evidence: string;
}

export interface MonitoringItem {
  test: string;
  frequency: string;
  rationale: string;
  normalRange?: string;
}

export interface DispositionCriteria {
  outpatient: string[];
  inpatient: string[];
  redFlags: string[];
}

export interface CaseScenario {
  id: string;
  conditionId: string;
  patientProfile: PatientProfile;
  presentation: string;
  labs: LabResult[];
  timeline: TimelineEvent[];
  correctPath: TreatmentStep[];
  learningObjectives: string[];
}

export interface PatientProfile {
  age: number;
  sex: 'M' | 'F';
  comorbidities: string[];
  currentMedications: string[];
  allergies: string[];
  socialHistory: string;
}

export interface LabResult {
  test: string;
  value: string | number;
  unit: string;
  date: string;
  abnormal?: boolean;
}

export interface TimelineEvent {
  date: string;
  description: string;
  labs?: LabResult[];
  intervention?: string;
}

export interface TreatmentStep {
  stepNumber: number;
  description: string;
  medication?: string;
  rationale: string;
  expectedOutcome: string;
}

export interface Assessment {
  id: string;
  conditionId: string;
  type: 'mcq' | 'sequencing' | 'case-vignette' | 'monitoring-interval';
  difficulty: 'easy' | 'medium' | 'hard';
  question: string;
  options?: AssessmentOption[];
  correctAnswer: string | string[];
  explanation: string;
  references: string[];
}

export interface AssessmentOption {
  id: string;
  text: string;
  isCorrect?: boolean;
}

export interface UserProgress {
  assessmentScores: Record<string, number>;
  completedCases: string[];
  conditionsStudied: string[];
  lastAccessed: string;
  masteryLevels: Record<string, number>;
}

export interface AlgorithmNode {
  id: string;
  type: 'decision' | 'action' | 'outcome';
  label: string;
  description: string;
  connections: string[];
  position?: { x: number; y: number };
}

export interface TreatmentAlgorithm {
  id: string;
  conditionId: string;
  title: string;
  description: string;
  nodes: AlgorithmNode[];
}
