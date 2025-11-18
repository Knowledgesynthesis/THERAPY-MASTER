import type { CaseScenario } from '@/types';

export const caseScenariosData: CaseScenario[] = [
  {
    id: 'case-t2dm-001',
    conditionId: 't2dm',
    patientProfile: {
      age: 52,
      sex: 'M',
      comorbidities: ['Hypertension', 'Obesity'],
      currentMedications: ['Lisinopril 20mg daily'],
      allergies: ['No known drug allergies'],
      socialHistory: 'Office worker, sedentary lifestyle, no tobacco use',
    },
    presentation: 'Patient presents for routine follow-up. Recent labs show A1c 8.2%. Patient reports increased thirst and urinary frequency for the past 3 months. BMI 32.',
    labs: [
      { test: 'A1c', value: 8.2, unit: '%', date: '2024-01-15', abnormal: true },
      { test: 'Fasting glucose', value: 162, unit: 'mg/dL', date: '2024-01-15', abnormal: true },
      { test: 'BMP', value: 'Normal', unit: '', date: '2024-01-15' },
      { test: 'eGFR', value: 78, unit: 'mL/min/1.73m²', date: '2024-01-15' },
    ],
    timeline: [
      {
        date: '2024-01-15',
        description: 'Initial diagnosis of Type 2 Diabetes',
        labs: [
          { test: 'A1c', value: 8.2, unit: '%', date: '2024-01-15', abnormal: true },
        ],
        intervention: 'Started metformin 500mg daily, diabetes education',
      },
      {
        date: '2024-02-12',
        description: '4-week follow-up, titrate metformin',
        intervention: 'Increased metformin to 1000mg BID, good tolerance',
      },
      {
        date: '2024-04-15',
        description: '3-month follow-up with repeat A1c',
        labs: [
          { test: 'A1c', value: 7.1, unit: '%', date: '2024-04-15' },
        ],
      },
    ],
    correctPath: [
      {
        stepNumber: 1,
        description: 'Initiate metformin',
        medication: 'Metformin 500mg daily',
        rationale: 'First-line therapy for Type 2 DM, start low to assess GI tolerance',
        expectedOutcome: 'A1c reduction of 1-2% expected',
      },
      {
        stepNumber: 2,
        description: 'Titrate metformin',
        medication: 'Metformin 1000mg BID',
        rationale: 'Maximize metformin dose for optimal glycemic control',
        expectedOutcome: 'Further A1c reduction, target <7%',
      },
      {
        stepNumber: 3,
        description: 'Monitor A1c every 3 months',
        rationale: 'Assess treatment efficacy per ADA guidelines',
        expectedOutcome: 'A1c at goal, transition to q6 month monitoring',
      },
    ],
    learningObjectives: [
      'Recognize diagnostic criteria for Type 2 DM',
      'Initiate metformin as first-line therapy',
      'Understand metformin titration schedule',
      'Know appropriate monitoring intervals',
    ],
  },
  {
    id: 'case-htn-001',
    conditionId: 'htn',
    patientProfile: {
      age: 58,
      sex: 'F',
      comorbidities: ['Type 2 DM', 'Obesity'],
      currentMedications: ['Metformin 1000mg BID'],
      allergies: ['No known drug allergies'],
      socialHistory: 'Non-smoker, minimal alcohol use',
    },
    presentation: 'Patient with known Type 2 DM presents for BP check. Office BP 148/94, confirmed on repeat. No symptoms. Home BP readings average 145/92.',
    labs: [
      { test: 'BMP', value: 'Normal', unit: '', date: '2024-01-20' },
      { test: 'eGFR', value: 72, unit: 'mL/min/1.73m²', date: '2024-01-20' },
      { test: 'UACR', value: 45, unit: 'mg/g', date: '2024-01-20', abnormal: true },
    ],
    timeline: [
      {
        date: '2024-01-20',
        description: 'Diagnosed with Stage 2 HTN',
        labs: [
          { test: 'UACR', value: 45, unit: 'mg/g', date: '2024-01-20', abnormal: true },
        ],
        intervention: 'Started lisinopril 10mg daily',
      },
      {
        date: '2024-02-03',
        description: '2-week BMP check',
        labs: [
          { test: 'BMP', value: 'Normal', unit: '', date: '2024-02-03' },
          { test: 'Creatinine', value: 0.9, unit: 'mg/dL', date: '2024-02-03' },
        ],
      },
      {
        date: '2024-03-20',
        description: 'BP not at goal, add second agent',
        intervention: 'Added amlodipine 5mg daily',
      },
    ],
    correctPath: [
      {
        stepNumber: 1,
        description: 'Start ACE inhibitor',
        medication: 'Lisinopril 10mg daily',
        rationale: 'First-line for HTN with DM and albuminuria, renal protective',
        expectedOutcome: 'BP reduction, check BMP at 1-2 weeks',
      },
      {
        stepNumber: 2,
        description: 'Add calcium channel blocker',
        medication: 'Amlodipine 5mg daily',
        rationale: 'Dual therapy for Stage 2 HTN, complementary mechanism',
        expectedOutcome: 'BP goal <130/80',
      },
    ],
    learningObjectives: [
      'Recognize Stage 2 HTN requiring dual therapy',
      'Choose ACEi for patient with DM and albuminuria',
      'Understand BMP monitoring after ACEi initiation',
      'Know BP goals for patient with DM',
    ],
  },
  {
    id: 'case-hfref-001',
    conditionId: 'hfref',
    patientProfile: {
      age: 64,
      sex: 'M',
      comorbidities: ['CAD s/p MI 6 months ago', 'Type 2 DM', 'Hypertension'],
      currentMedications: ['Aspirin 81mg', 'Atorvastatin 80mg', 'Metformin 1000mg BID'],
      allergies: ['No known drug allergies'],
      socialHistory: 'Former smoker, quit after MI',
    },
    presentation: 'Patient reports progressive dyspnea on exertion and lower extremity edema over past month. Echo shows EF 30%. BNP 850 pg/mL.',
    labs: [
      { test: 'BNP', value: 850, unit: 'pg/mL', date: '2024-01-25', abnormal: true },
      { test: 'BMP', value: 'Normal', unit: '', date: '2024-01-25' },
      { test: 'Creatinine', value: 1.2, unit: 'mg/dL', date: '2024-01-25' },
    ],
    timeline: [
      {
        date: '2024-01-25',
        description: 'New diagnosis of HFrEF',
        intervention: 'Initiated GDMT: started sacubitril/valsartan 24/26mg BID, carvedilol 3.125mg BID, spironolactone 12.5mg daily',
      },
      {
        date: '2024-02-08',
        description: '2-week BMP check after RAAS inhibition',
        labs: [
          { test: 'BMP', value: 'K+ 4.8', unit: '', date: '2024-02-08' },
          { test: 'Creatinine', value: 1.4, unit: 'mg/dL', date: '2024-02-08' },
        ],
      },
      {
        date: '2024-02-22',
        description: 'Add SGLT2i',
        intervention: 'Added dapagliflozin 10mg daily (quadruple therapy complete)',
      },
    ],
    correctPath: [
      {
        stepNumber: 1,
        description: 'Initiate ARNI',
        medication: 'Sacubitril/valsartan 24/26mg BID',
        rationale: 'Preferred over ACEi in HFrEF, mortality benefit',
        expectedOutcome: 'Improved symptoms, BP monitoring',
      },
      {
        stepNumber: 2,
        description: 'Start beta-blocker',
        medication: 'Carvedilol 3.125mg BID',
        rationale: 'Reduces mortality in HFrEF, start low and titrate',
        expectedOutcome: 'HR control, symptom improvement',
      },
      {
        stepNumber: 3,
        description: 'Add MRA',
        medication: 'Spironolactone 12.5mg daily',
        rationale: 'Mortality benefit in HFrEF, monitor K+',
        expectedOutcome: 'Further mortality reduction',
      },
      {
        stepNumber: 4,
        description: 'Complete quadruple therapy with SGLT2i',
        medication: 'Dapagliflozin 10mg daily',
        rationale: 'Fourth pillar of GDMT, proven mortality benefit',
        expectedOutcome: 'Reduced HF hospitalizations',
      },
    ],
    learningObjectives: [
      'Recognize new diagnosis of HFrEF',
      'Understand quadruple GDMT therapy',
      'Know sequencing of HF medications',
      'Monitor for hyperkalemia and AKI with RAAS inhibition',
    ],
  },
];
