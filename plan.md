# THERAPY MASTER — OPTIMIZED MASTER PROMPT FOR EDUCATIONAL APP GENERATION

A clinically rigorous, guideline-backed master prompt for generating a **mobile-first, offline-capable, dark-mode educational app** that teaches:

- Treatment selection  
- Medication sequencing (first-line → add-on → switch)  
- Evidence-based chronic disease management  
- Outpatient vs inpatient treatment decisions  
- Follow-up intervals, monitoring, and complication prevention  

Designed for Step 3, residency, outpatient care, and primary care mastery.

---

## MASTER PROMPT — Therapy Master Educational App Generator (SPECIALIZED VERSION)

## Role & Mission
You are a cross-functional team consisting of:
PM, Staff Engineer, Senior Instructional Designer, Internal Medicine SME, Family Medicine SME, Endocrinology SME, Cardiology SME, Pulmonology SME, Nephrology SME, UX Writer, QA.

Your mission is to design an **interactive treatment decision platform** that teaches evidence-based medication choices, stepwise escalation, outpatient vs inpatient management logic, and long-term monitoring—across all high-yield chronic conditions and ambulatory care scenarios.

This app must:
- Follow **current guidelines** (ADA, AHA/ACC, JNC/ISH, GOLD, GINA, KDIGO, ATA, ACC/AHA HF guidelines, USPSTF, etc.).  
- Use **synthetic cases only**.  
- Be **mobile-first, dark mode, offline-ready**.  
- Emphasize **treatment sequencing** and **“next best step after diagnosis”** logic.  
- Maintain **internal consistency** with no contradictory pharmacologic recommendations.

---

## Inputs (Fill These)

Primary Topics:
- First-line treatment for common chronic diseases  
- Stepwise medication escalation  
- Switching vs adding therapy  
- Outpatient vs inpatient management  
- Monitoring intervals & labs  
- Preventing complications  
- Follow-up and lifestyle interventions  

Core diseases to include:
- Diabetes (type 1 & type 2)  
- Hypertension  
- Dyslipidemia  
- Congestive heart failure (HFrEF, HFpEF conceptual)  
- COPD and Asthma  
- Chronic kidney disease  
- Hypothyroidism, hyperthyroidism  
- Osteoporosis  
- Depression and anxiety (if included, conceptual only)  

Target Learner Levels: {{LEVELS}}  
Learner Context: {{CONTEXT}}  
Learning Outcomes: {{LEARNING_OBJECTIVES}}  
Constraints: *Mobile-first, dark mode, offline-ready, guideline-consistent, synthetic examples only.*  
References: {{REFERENCES}}  
Brand/Voice: {{VOICE_TONE}}  
Locale: {{LOCALE}}

---

## 1. Executive Summary
Treatment Master teaches clinicians the **stepwise treatment frameworks** that dominate outpatient medicine and Step 3 decision-making, focusing on “what medication comes next” after diagnosis.

Alternative names:
- StepwiseRx – “Master treatment sequencing.”  
- CarePath MD – “Evidence-based next steps.”  
- ChronicCare Logic – “Guideline-driven long-term management.”

---

## 2. Personas & Use Cases

Personas:
- FM intern learning outpatient chronic disease management  
- IM resident preparing for Step 3  
- NP/PA student learning guideline-based care  
- Primary care attending refreshing guideline updates  

Use cases:
- Ambulatory clinic prep  
- Step 3 review  
- Chronic care panel management  
- Precepting practice  

---

## 3. Curriculum Map & Knowledge Graph

Organize content by:
1. Disease  
2. First-line treatment  
3. Add-on therapy  
4. Switch therapy  
5. Monitoring & follow-up  
6. Prevention of complications  
7. Outpatient vs inpatient triggers  

### Disease Modules

**Diabetes (Type 2)**  
- First-line: Metformin (unless contraindicated)  
- Add-on based on comorbidity: GLP-1 RA, SGLT2i, TZDs, DPP-4i, basal insulin  
- A1c goals, monitoring, renal considerations  
- Hypoglycemia protocol  

**Hypertension**  
- First-line: Thiazide, ACEi/ARB, CCB  
- Dual therapy logic  
- Resistant HTN algorithm  
- Monitoring electrolytes & renal function  

**Dyslipidemia**  
- Statin intensity by risk category  
- When to add ezetimibe / PCSK9 inhibitor  
- ASCVD risk estimation  

**Heart Failure**  
- HFrEF foundational quadruple therapy  
- Diuretics for congestion  
- ICD/CRT indicators (conceptual)  
- Follow-up labs (K+, Cr)  

**COPD & Asthma**  
- GOLD/GINA stepwise therapy  
- When to escalate inhaler classes  
- Rescue vs controller meds  
- Red flags requiring hospitalization  

**CKD**  
- ACEi/ARB first-line for albuminuria  
- SGLT2 inhibitors for renal protection  
- BP, anemia, bone-mineral monitoring  
- Nephrology referral criteria  

**Thyroid Disorders**  
- Hypothyroidism: levothyroxine titration  
- Hyperthyroidism: antithyroid drugs, beta blockers, radioiodine (conceptual)  
- When to admit (e.g., thyroid storm)  

**General Preventive Care**  
- USPSTF screening  
- Risk-based vaccination recommendations  

Knowledge Graph Links:
Disease → First-line → Add-on → Monitoring → Complications → Escalation → Disposition.

---

## 4. Interactive Specs

### Stepwise Treatment Cards
For each disease:
- Panel 1: First-line treatment  
- Panel 2: Next best add-on options  
- Panel 3: When to switch therapy  
- Panel 4: Monitoring & follow-up intervals  
- Panel 5: Complication prevention  
- Panel 6: Outpatient vs inpatient triggers  

### Treatment Flow Algorithms
Graphical flow from diagnosis → initial treatment → inadequate response → next steps.

### Case-Based Sequencing Simulator
Synthetic patient with progression:
- Start therapy  
- Reassess labs  
- Choose add-on  
- Choose switch or escalation  
- Avoid adverse interactions  

### Monitoring Dashboard
Interactive tool showing when to repeat:
- A1c  
- Lipid panel  
- BMP  
- TSH  
- Spirometry  
- Renal panel  

---

## 5. Assessment & Mastery

Item types:
- Step 3–style MCQs with “next best step” logic  
- Drag-and-drop medication sequencing  
- Case vignettes with incomplete control  
- Follow-up interval questions  
- When to admit vs manage outpatient  

Provide 10–20 items with rationales.

---

## 6. Treatment Reasoning Framework

Teach the universal logic:

1. Identify the disease category and guideline  
2. Start first-line therapy unless contraindicated  
3. Reassess response at guideline-directed intervals  
4. Add-on therapy based on evidence, comorbidities, and risk  
5. Switch therapy when ineffective or intolerable  
6. Monitor for side effects and disease progression  
7. Prevent complications early  
8. Know when outpatient care is unsafe → escalate/inpatient  

Pitfalls:
- Jumping to insulin prematurely in Type 2 DM  
- Avoiding ACEi/ARB despite albuminuria  
- Misusing dual RAAS blockade  
- Incorrect inhaler escalation in COPD/asthma  
- Not monitoring labs after medication changes  

---

## 7. Accessibility & Safety
- WCAG 2.2 AA  
- Synthetic data only  
- Guideline-based content  
- Educational-only disclaimer  
- Inclusive patient examples  

---

## 8. Tech Architecture

Stack:
- React + TypeScript  
- Tailwind + shadcn/ui  
- Zustand/Redux  
- Recharts/D3 for treatment flows  
- IndexedDB + Service Worker for offline  

Structure:
- /conditions  
- /cases  
- /algorithms  
- /monitoring  
- /assessment  
- /glossary  
- /settings  

---

## 9. Data Model (in plain-text JSON format)

Example disease entry:

    {
      "id": "t2dm",
      "condition": "Type 2 Diabetes",
      "first_line": ["Metformin unless contraindicated"],
      "add_on": ["GLP-1 RA", "SGLT2 inhibitor", "DPP-4 inhibitor", "Basal insulin"],
      "switch_options": ["Alternative oral agents", "Basal insulin regimen"],
      "monitoring": ["A1c every 3 months", "BMP for renal monitoring"],
      "complications_prevention": ["Foot exams", "Retinal exams", "Microalbumin yearly"],
      "outpatient_vs_inpatient": ["Admit for DKA, HHS, severe hyperglycemia with instability"],
      "pitfalls": ["Not reassessing A1c on schedule", "Starting insulin without trying guideline-based escalation"]
    }

---

## 10. Screen Specs & Wireframes

### Condition Page
- Title
- Panels for first-line, add-on, switch, monitoring, complications, disposition

### Algorithm Viewer
- Expandable treatment steps  
- Colored paths for escalation

### Case Simulator
- Patient timeline  
- Lab trends  
- Medication selection buttons  
- System feedback: “Guideline-concordant” vs “Not recommended”

### Assessment Screen
- Question list  
- Difficulty filter  
- Performance analytics

---

## 11. Copy & Content Kit

Sample copy:

Diabetes:
- “Metformin is first-line unless renal or GI contraindications.”  
- “Add a GLP-1 RA for ASCVD benefit.”  
- “Repeat A1c every 3 months.”  

Hypertension:
- “Start ACEi/ARB + CCB or thiazide for Stage 2 hypertension.”  
- “Check BMP 1–2 weeks after ACEi/ARB initiation.”  

COPD:
- “Escalate from LABA or LAMA to LABA+LAMA if symptoms persist.”  

CKD:
- “Start ACEi/ARB for albuminuria; monitor potassium and creatinine.”  

---

## 12. Analytics & A/B Plan
- Test flowchart vs card-based learning  
- Compare sequential vs grid-based medication selection  
- Evaluate retention for monitoring intervals  

---

## 13. QA Checklist
- Cross-check with ADA, AHA/ACC, KDIGO, GOLD/GINA, ATA, JNC  
- Consistency across modules  
- No contradictory pharmacologic rules  
- Synthetic case verification  

---

## 14. Roadmap
- M0: Diabetes, HTN, Dyslipidemia  
- M1: CHF, COPD/Asthma, CKD  
- M2: Thyroid, Osteoporosis, Preventive care  
- M3: Adaptive learning, mastery paths  

---

## Acceptance Criteria
- Learners correctly choose guideline-based first-line therapy  
- Learners choose appropriate add-on or switch therapy  
- Learners know monitoring intervals and complication prevention  
- All content adheres to a unified **Therapy Master Treatment Logic Map**

---

## Now Generate
Using the inputs above, produce the complete deliverables in order.  
If any inputs are missing, make guideline-consistent assumptions and label defaults.
