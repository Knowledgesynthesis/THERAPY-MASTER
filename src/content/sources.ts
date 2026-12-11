import type { Source } from './types';

// Primary sources. Labels = current FDA labels on DailyMed (checked Dec 2026).
export const SOURCES: Source[] = [
  // Diabetes
  { id: 'ada26', label: 'ADA Standards of Care in Diabetes—2026 (Sec. 6, 9, 10, 11, 12)', year: 2026, url: 'https://doi.org/10.2337/dc26-S009' },
  { id: 'lbl-metformin', label: 'Metformin FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0ff1ba75-3c86-4baf-a6b1-1bb883839866' },
  { id: 'lbl-ozempic', label: 'Semaglutide (Ozempic) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=adec4fd2-6858-4c99-91d4-531f5f2a2d79' },
  { id: 'lbl-mounjaro', label: 'Tirzepatide (Mounjaro) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d2d7da5d-ad07-4228-955f-cf7e355c8cc0' },
  { id: 'lbl-empa', label: 'Empagliflozin (Jardiance) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=faf3dd6a-9cd0-39c2-0d2e-232cb3f67565' },
  { id: 'lbl-dapa', label: 'Dapagliflozin (Farxiga) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=72ad22ae-efe6-4cd6-a302-98aaee423d69' },
  { id: 'lbl-glargine', label: 'Insulin glargine FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d5e07a0c-7e14-4756-9152-9fea485d654a' },
  { id: 'lbl-sitagliptin', label: 'Sitagliptin (Januvia) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=f85a48d0-0407-4c50-b0fa-7673a160bf01' },
  // Hypertension
  { id: 'htn25', label: '2025 AHA/ACC High Blood Pressure Guideline', year: 2025, url: 'https://professional.heart.org/en/science-news/2025-high-blood-pressure-guideline', note: 'Read via AHA Top Things to Know and AHA/ACC summaries; full text not reachable.' },
  { id: 'targetbp', label: 'AHA/AMA Target:BP — Act Rapidly (follow-up intervals)', year: 2026, url: 'https://targetbp.org/Blood-Pressure-Improvement-Program/Control-BP/Act-Rapidly' },
  { id: 'lbl-chlorthalidone', label: 'Chlorthalidone FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=7d8e26e6-7314-4799-b137-934926d343b0' },
  { id: 'lbl-hctz', label: 'Hydrochlorothiazide FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8c868894-667e-4a51-906a-838d63e420ba' },
  { id: 'lbl-amlodipine', label: 'Amlodipine (Norvasc) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=abd6a2ca-40c2-485c-bc53-db1c652505ed' },
  { id: 'lbl-lisinopril', label: 'Lisinopril FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=838c2d78-d2d8-4981-9ec9-e50ef9e1a5d8' },
  { id: 'lbl-losartan', label: 'Losartan (Cozaar) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=9949448f-c3b9-44ee-94ed-c1aca8c90f39' },
  { id: 'lbl-spironolactone', label: 'Spironolactone (Aldactone) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0fed2822-3a03-4b64-9857-c682fcd462bc' },
  { id: 'pathway2', label: 'PATHWAY-2 (Lancet 2015): spironolactone in resistant hypertension', year: 2015, url: 'https://doi.org/10.1016/S0140-6736(15)00257-3' },
  // Lipids
  { id: 'lip26', label: '2026 ACC/AHA Guideline on the Management of Dyslipidemia', year: 2026, url: 'https://doi.org/10.1161/CIR.0000000000001423', note: 'Full text not reachable; LDL goals checked against the guideline Table 3 as reproduced by the UIC Drug Information Group.' },
  { id: 'lip18tbl', label: '2018 AHA/ACC Cholesterol Guideline, statin intensity table', year: 2018, url: 'https://acc.org/-/media/Non-Clinical/Files-PDFs-Excel-MS-Word-etc/Guidelines/2018/Guidelines-Made-Simple-Tool-2018-Cholesterol.pdf' },
  { id: 'lbl-ezetimibe', label: 'Ezetimibe (Zetia) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=174e45e0-45bb-48b7-9e60-8f6cfc1d22bb' },
  { id: 'lbl-bempedoic', label: 'Bempedoic acid (Nexletol) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=88d06d89-a3da-40b4-b273-8f4f7d56c4c9' },
  { id: 'lbl-evolocumab', label: 'Evolocumab (Repatha) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cd61e902-166d-4aa6-9f3c-a18c1008d07e' },
  { id: 'lbl-inclisiran', label: 'Inclisiran (Leqvio) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6fc0afca-4513-4c35-b594-6544aee29a44' },
  { id: 'lbl-icosapent', label: 'Icosapent ethyl (Vascepa) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=9c1a2828-1583-4414-ab22-a60480e8e508' },
  { id: 'improveit', label: 'IMPROVE-IT (NEJM 2015): ezetimibe added to simvastatin', year: 2015, url: 'https://doi.org/10.1056/NEJMoa1410489' },
  { id: 'fourier', label: 'FOURIER (NEJM 2017): evolocumab', year: 2017, url: 'https://doi.org/10.1056/NEJMoa1615664' },
  { id: 'clear', label: 'CLEAR Outcomes (NEJM 2023): bempedoic acid', year: 2023, url: 'https://doi.org/10.1056/NEJMoa2215024' },
  { id: 'orion', label: 'ORION-10/11 (NEJM 2020): inclisiran', year: 2020, url: 'https://doi.org/10.1056/NEJMoa1912387' },
  // Heart failure / CKM
  { id: 'hf22', label: '2022 AHA/ACC/HFSA Heart Failure Guideline', year: 2022, url: 'https://doi.org/10.1161/CIR.0000000000001063', note: 'Read via ACC Key Points; full text not reachable. Doses checked against FDA labels; CRT checked against the 2023 HRS pacing guideline.' },
  { id: 'hrs23', label: '2023 HRS/APHRS/LAHRS Guideline on Cardiac Physiologic Pacing (CRT)', year: 2023, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11062890' },
  { id: 'ckm26', label: '2026 AHA/ACC/ADA/ASN Cardiovascular-Kidney-Metabolic Syndrome Guideline', year: 2026, url: 'https://doi.org/10.1161/CIR.0000000000001453' },
  { id: 'hfpef26', label: 'Kittleson et al. 2026 ACC Expert Consensus Decision Pathway: HFpEF (JACC 2026;88:1817-46)', year: 2026, url: 'https://pubmed.ncbi.nlm.nih.gov/42494134/', note: 'DOI 10.1016/j.jacc.2026.06.018. Read via ACC key takeaways.' },
  { id: 'strong', label: 'STRONG-HF (Lancet 2022): rapid GDMT up-titration', year: 2022, url: 'https://doi.org/10.1016/S0140-6736(22)02076-1' },
  { id: 'lbl-entresto', label: 'Sacubitril/valsartan (Entresto) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=000dc81d-ab91-450c-8eae-8eb74e72296f' },
  { id: 'lbl-carvedilol', label: 'Carvedilol FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=07c619c6-4a0c-445e-94fa-664a54f68a39' },
  { id: 'lbl-bidil', label: 'Isosorbide dinitrate/hydralazine (BiDil) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e1e63cd5-d1e4-4af5-bad5-1ad41ea46b00' },
  { id: 'lbl-finerenone', label: 'Finerenone (Kerendia) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fc726765-5d5a-4d6e-b037-b847bda9fb7c' },
  { id: 'hfdose24', label: 'Newman et al. GDMT dosing review (Curr Cardiol Rep 2024)', year: 2024, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11379751' },
  // CKD
  { id: 'kdigo24', label: 'KDIGO 2024 CKD Guideline', year: 2024, url: 'https://kdigo.org/wp-content/uploads/2026/05/KDIGO-2024-CKD-Guideline-Summary-Recommendations-and-Practice-Points.pdf', note: 'Read via the KDIGO summary of recommendations.' },
  // Lungs
  { id: 'gold27', label: 'GOLD 2027 Report (COPD)', year: 2027, url: 'https://goldcopd.org/wp-content/uploads/2026/11/KEY-CHANGES-GOLD-2027-13Nov2026.pdf', note: 'Groups, initial treatment and eosinophil cut-offs checked against the GOLD 2027 Pocket Guide figures 2.14, 3.8–3.10.' },
  { id: 'gina26', label: 'GINA 2026 Summary Guide (asthma)', year: 2026, url: 'https://ginasthma.org/wp-content/uploads/2026/07/GINA-Summary-Guide-2026-WEB-WMS.pdf', note: 'Control questions, initial-step criteria, ICS dose table (Table 6) and attack care checked in full.' },
  { id: 'gina25tbl', label: 'GINA 2025 Summary Guide, ICS-formoterol dosing table', year: 2025, url: 'https://ginasthma.org/wp-content/uploads/2025/11/GINA-Summary-Guide-2025-WEB_FINAL-WMS.pdf' },
  { id: 'lbl-roflumilast', label: 'Roflumilast FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c9a1d0a8-581f-4f91-a2b8-f419192d0ebf' },
  { id: 'lbl-dupilumab', label: 'Dupilumab (Dupixent) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=595f437d-2729-40bb-9c62-c8ece1f82780' },
  { id: 'lbl-mepolizumab', label: 'Mepolizumab (Nucala) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fefb887c-e4ac-431e-8893-e9d1a5a63fea' },
  { id: 'lbl-ensifentrine', label: 'Ensifentrine (Ohtuvayre) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=e6433c98-41a0-4f99-8f7f-d0e9db6e3f40' },
  { id: 'albert', label: 'Albert et al. (NEJM 2011): daily azithromycin in COPD', year: 2011, url: 'https://doi.org/10.1056/NEJMoa1104623' },
  { id: 'reduce', label: 'REDUCE (JAMA 2013): 5 vs 14 days prednisone', year: 2013, url: 'https://doi.org/10.1001/jama.2013.5023' },
  // Thyroid
  { id: 'lbl-levothyroxine', label: 'Levothyroxine (Synthroid) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=1e11ad30-1041-4520-10b0-8f9d30d30fcc' },
  { id: 'ata14', label: 'ATA 2014 Guidelines for Treatment of Hypothyroidism', year: 2014, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC4267409', note: 'DOI 10.1089/thy.2014.0028. Read in full.' },
  { id: 'ata16', label: 'ATA 2016 Guidelines for Hyperthyroidism and Other Thyrotoxicosis', year: 2016, url: 'https://doi.org/10.1089/thy.2016.0229' },
  { id: 'ata26preg', label: 'ATA 2026 Guidelines for Thyroid Disease in Pregnancy and Postpartum (Thyroid 2026;36:481-544)', year: 2026, url: 'https://doi.org/10.1177/10507256261445624', note: 'Journal full text was not reachable; read via the ATA announcement and a 2026 peer-reviewed summary (doi.org/10.1016/j.crwh.2026.e00827).' },
  { id: 'lbl-methimazole', label: 'Methimazole FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0c0617f2-cc3f-4fd5-a7cf-564ec1445e46' },
  // Bone
  { id: 'uspstf25', label: 'USPSTF 2025: Osteoporosis screening', year: 2025, url: 'https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/osteoporosis-screening' },
  { id: 'aace20', label: 'AACE/ACE 2020 Postmenopausal Osteoporosis Guideline', year: 2020, url: 'https://doi.org/10.4158/GL-2020-0524SUPPL', note: 'Very-high-risk criteria (R23), initial agents (R25) and drug holidays (R36–R40) read in full.' },
  { id: 'bhof22', label: 'BHOF 2022 Clinician’s Guide to Osteoporosis', year: 2022, url: 'https://pmc.ncbi.nlm.nih.gov/articles/PMC9546973', note: 'Treatment thresholds and holidays read in full.' },
  { id: 'endo20', label: 'Endocrine Society 2019/2020: Pharmacologic management of postmenopausal osteoporosis', year: 2020, url: 'https://doi.org/10.1210/clinem/dgaa048' },
  { id: 'lbl-alendronate', label: 'Alendronate (Fosamax) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=14e931fd-2c5f-4d90-b7db-5980706f4a56' },
  { id: 'lbl-zoledronic', label: 'Zoledronic acid (Reclast) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=3c79ff9c-a6f4-405d-b19c-7e473a61dedc' },
  { id: 'lbl-denosumab', label: 'Denosumab (Prolia) FDA label', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=49e5afe9-a0c7-40c4-af9f-f287a80c5c88' },
  { id: 'lbl-anabolic', label: 'Teriparatide, abaloparatide and romosozumab FDA labels', year: 2026, url: 'https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=aae667c5-381f-4f92-93df-2ed6158d07b0' },
];

export const SRC: Record<string, Source> = Object.fromEntries(SOURCES.map((s) => [s.id, s]));
