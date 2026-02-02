import { API_BASE_URL } from '@/config/api';

export interface Test {
  _id: string;
  id: string;
  code: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  fasting: boolean;
  reportTime: string;
  description: string;
  fullDescription?: string;
  preparation?: string[];
  reportDetails?: string;
  parameters?: string[];
  includes?: string[];
  relatedTests?: { id: string; name: string; price: number }[];
}

export interface TestsResponse {
  success: boolean;
  count: number;
  data: Test[];
}

export interface TestResponse {
  success: boolean;
  data: Test;
}

// Helper function to generate test ID from name
const generateId = (name: string): string => {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
};

// Helper function to generate test code
let codeCounter = 1;
const generateCode = (category: string): string => {
  const prefixes: Record<string, string> = {
    hormones: 'HOR',
    hematology: 'HEM',
    biochemistry: 'BIO',
    cytology: 'CYT',
    molecular: 'MOL',
    culture: 'CUL',
    packages: 'PKG',
    other: 'OTH',
  };
  const prefix = prefixes[category] || 'TST';
  return `${prefix}${String(codeCounter++).padStart(3, '0')}`;
};

// AI-categorized test data from the complete price list
const fallbackTests: Test[] = [
  // ===================== HORMONES =====================
  { _id: "1", id: "anti-tpo-ab", code: "HOR001", name: "Anti-TPO Ab (Antithyroid Peroxidase Antibodies)", category: "hormones", price: 700, originalPrice: 1200, fasting: false, reportTime: "24-hours", description: "Detects antibodies against thyroid peroxidase for autoimmune thyroid disorders." },
  { _id: "2", id: "psa", code: "HOR002", name: "PSA (Prostate Specific Antigen) - Serum", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Prostate cancer screening marker." },
  { _id: "3", id: "amh", code: "HOR003", name: "AMH (Anti Mullerian Hormone)", category: "hormones", price: 1200, originalPrice: 2400, fasting: false, reportTime: "24-hours", description: "Measures ovarian reserve for fertility assessment." },
  { _id: "4", id: "cortisol-8am", code: "HOR004", name: "Cortisol 8 AM", category: "hormones", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Measures morning cortisol levels for adrenal function." },
  { _id: "5", id: "cortisol-4pm", code: "HOR005", name: "Cortisol 4 PM", category: "hormones", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Measures afternoon cortisol levels for adrenal function." },
  { _id: "6", id: "dheas", code: "HOR006", name: "DHEAS (Dehydroepiandrosterone Sulphate)", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Measures adrenal androgen hormone." },
  { _id: "7", id: "dihydrotestosterone", code: "HOR007", name: "Dihydrotestosterone", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Measures DHT levels related to hair loss and prostate health." },
  { _id: "8", id: "estradiol", code: "HOR008", name: "Estradiol", category: "hormones", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Primary female hormone for reproductive health assessment." },
  { _id: "9", id: "estradiol-e2", code: "HOR009", name: "Estradiol (E2) Serum", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Measures estradiol levels in serum." },
  { _id: "10", id: "fsh", code: "HOR010", name: "FSH (Follicle Stimulating Hormone) - Serum", category: "hormones", price: 250, originalPrice: 500, fasting: false, reportTime: "24-hours", description: "Measures fertility and reproductive health." },
  { _id: "11", id: "free-t3", code: "HOR011", name: "Free T3 (Triiodothyronine) - Serum", category: "hormones", price: 200, originalPrice: 400, fasting: false, reportTime: "24-hours", description: "Measures active thyroid hormone." },
  { _id: "12", id: "free-t4", code: "HOR012", name: "Free T4 (Thyroxine) - Serum", category: "hormones", price: 200, originalPrice: 400, fasting: false, reportTime: "24-hours", description: "Measures thyroxine hormone levels." },
  { _id: "13", id: "free-t3-t4-tsh", code: "HOR013", name: "Free T3 T4 TSH (FTFT)", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Complete free thyroid hormone panel." },
  { _id: "14", id: "free-testosterone", code: "HOR014", name: "Free Testosterone", category: "hormones", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "Measures bioavailable testosterone." },
  { _id: "15", id: "growth-hormone", code: "HOR015", name: "Growth Hormone", category: "hormones", price: 800, originalPrice: 1600, fasting: true, reportTime: "24-hours", description: "Measures growth hormone levels." },
  { _id: "16", id: "insulin-fasting", code: "HOR016", name: "Insulin (Fasting) - Serum", category: "hormones", price: 400, originalPrice: 800, fasting: true, reportTime: "24-hours", description: "Measures fasting insulin for insulin resistance assessment." },
  { _id: "17", id: "insulin-pp", code: "HOR017", name: "Insulin (Post Meal/Glucose)", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Measures insulin after glucose load." },
  { _id: "18", id: "lh", code: "HOR018", name: "LH (Luteinizing Hormone) - Serum", category: "hormones", price: 250, originalPrice: 500, fasting: false, reportTime: "24-hours", description: "Evaluates reproductive hormone levels." },
  { _id: "19", id: "progesterone", code: "HOR019", name: "Progesterone", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Female hormone for pregnancy and menstrual cycle assessment." },
  { _id: "20", id: "prolactin", code: "HOR020", name: "Prolactin - Serum", category: "hormones", price: 250, originalPrice: 500, fasting: false, reportTime: "24-hours", description: "Checks prolactin hormone levels." },
  { _id: "21", id: "pth", code: "HOR021", name: "Parathyroid Hormone (PTH)", category: "hormones", price: 800, originalPrice: 1600, fasting: false, reportTime: "24-hours", description: "Measures parathyroid function for calcium metabolism." },
  { _id: "22", id: "psa-free", code: "HOR022", name: "PSA - Free", category: "hormones", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "Free PSA for prostate cancer risk assessment." },
  { _id: "23", id: "serum-insulin", code: "HOR023", name: "Serum Insulin", category: "hormones", price: 400, originalPrice: 800, fasting: true, reportTime: "24-hours", description: "Measures insulin levels in blood." },
  { _id: "24", id: "serum-testosterone", code: "HOR024", name: "Serum Testosterone", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Measures testosterone levels in blood." },
  { _id: "25", id: "t3", code: "HOR025", name: "T3", category: "hormones", price: 150, originalPrice: 300, fasting: false, reportTime: "24-hours", description: "Measures total T3 thyroid hormone." },
  { _id: "26", id: "t4", code: "HOR026", name: "T4", category: "hormones", price: 150, originalPrice: 300, fasting: false, reportTime: "24-hours", description: "Measures total T4 thyroid hormone." },
  { _id: "27", id: "tft", code: "HOR027", name: "Thyroid Function Test (TFT)", category: "hormones", price: 300, originalPrice: 600, fasting: false, reportTime: "24-hours", description: "Complete thyroid function assessment." },
  { _id: "28", id: "tsh", code: "HOR028", name: "TSH (Thyroid Stimulating Hormone) - Serum", category: "hormones", price: 150, originalPrice: 300, fasting: false, reportTime: "same-day", description: "Primary screening test for thyroid disorders." },
  { _id: "29", id: "beta-hcg", code: "HOR029", name: "Beta HCG - Serum", category: "hormones", price: 400, originalPrice: 800, fasting: false, reportTime: "same-day", description: "Pregnancy confirmation and monitoring test." },
  { _id: "30", id: "c-peptide", code: "HOR030", name: "C-Peptide (Serum)", category: "hormones", price: 500, originalPrice: 1000, fasting: true, reportTime: "24-hours", description: "Measures insulin production by pancreas." },

  // ===================== HEMATOLOGY =====================
  { _id: "31", id: "absolute-eosinophil-count", code: "HEM001", name: "Absolute Eosinophil Count", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures eosinophil cells for allergy and parasitic infections." },
  { _id: "32", id: "cbc", code: "HEM002", name: "Complete Blood Count (CBC)", category: "hematology", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Measures red blood cells, white blood cells, hemoglobin, and platelets." },
  { _id: "33", id: "bleeding-clotting-time", code: "HEM003", name: "Bleeding Time & Clotting Time", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Assesses blood clotting ability." },
  { _id: "34", id: "blood-group-rh", code: "HEM004", name: "Blood Group and Rh Factor", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Determines your blood type and Rh factor." },
  { _id: "35", id: "d-dimer", code: "HEM005", name: "D Dimer", category: "hematology", price: 1000, originalPrice: 2000, fasting: false, reportTime: "same-day", description: "Detects blood clots and DVT risk." },
  { _id: "36", id: "direct-coombs", code: "HEM006", name: "Direct Coombs Test", category: "hematology", price: 350, originalPrice: 700, fasting: false, reportTime: "24-hours", description: "Detects antibodies attached to red blood cells." },
  { _id: "37", id: "eosinophil-count", code: "HEM007", name: "Eosinophil Count", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Counts eosinophil white blood cells." },
  { _id: "38", id: "esr", code: "HEM008", name: "ESR - Erythrocyte Sedimentation Rate", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures inflammation in the body." },
  { _id: "39", id: "ferritin", code: "HEM009", name: "Ferritin", category: "hematology", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Measures iron stores in the body." },
  { _id: "40", id: "fibrinogen", code: "HEM010", name: "Fibrinogen - Plasma", category: "hematology", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Measures clotting protein levels." },
  { _id: "41", id: "g6pd", code: "HEM011", name: "G6PD - Glucose 6 Phosphate Dehydrogenase", category: "hematology", price: 600, originalPrice: 1200, fasting: false, reportTime: "24-hours", description: "Screens for G6PD deficiency." },
  { _id: "42", id: "haemoglobin", code: "HEM012", name: "Haemoglobin", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures hemoglobin levels in blood." },
  { _id: "43", id: "hb-electrophoresis", code: "HEM013", name: "Haemoglobin Electrophoresis (HPLC)", category: "hematology", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "Identifies hemoglobin variants and thalassemia." },
  { _id: "44", id: "haemogram", code: "HEM014", name: "Haemogram", category: "hematology", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Complete blood count with detailed analysis." },
  { _id: "45", id: "ict", code: "HEM015", name: "ICT - Indirect Coombs Test", category: "hematology", price: 350, originalPrice: 700, fasting: false, reportTime: "24-hours", description: "Detects antibodies in blood plasma." },
  { _id: "46", id: "iron", code: "HEM016", name: "Iron", category: "hematology", price: 300, originalPrice: 600, fasting: true, reportTime: "24-hours", description: "Measures iron levels in blood." },
  { _id: "47", id: "iron-studies", code: "HEM017", name: "Iron Studies", category: "hematology", price: 550, originalPrice: 1100, fasting: true, reportTime: "24-hours", description: "Complete iron panel including TIBC and ferritin." },
  { _id: "48", id: "peripheral-smear", code: "HEM018", name: "Peripheral Blood Smear", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "24-hours", description: "Microscopic examination of blood cells." },
  { _id: "49", id: "platelets-count", code: "HEM019", name: "Platelets Count", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures platelet count for clotting assessment." },
  { _id: "50", id: "pt-inr", code: "HEM020", name: "Prothrombin Time (PT/INR)", category: "hematology", price: 250, originalPrice: 500, fasting: false, reportTime: "same-day", description: "Measures blood clotting time." },
  { _id: "51", id: "pttk-aptt", code: "HEM021", name: "PTTK/APTT/PTT", category: "hematology", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Activated partial thromboplastin time test." },
  { _id: "52", id: "ps-malarial", code: "HEM022", name: "PS for Malarial Parasites", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Blood smear examination for malaria detection." },
  { _id: "53", id: "rbc-count", code: "HEM023", name: "RBC Count", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Counts red blood cells." },
  { _id: "54", id: "reticulocyte-count", code: "HEM024", name: "Reticulocyte Count", category: "hematology", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Measures immature red blood cells." },
  { _id: "55", id: "tibc", code: "HEM025", name: "TIBC", category: "hematology", price: 250, originalPrice: 500, fasting: true, reportTime: "24-hours", description: "Total Iron Binding Capacity for iron deficiency." },
  { _id: "56", id: "tlc", code: "HEM026", name: "TLC - Total Leucocyte Count", category: "hematology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Counts total white blood cells." },
  { _id: "57", id: "malarial-antigen", code: "HEM027", name: "Malarial Antigen (P.Vivax & P.Falciparum) Detection", category: "hematology", price: 400, originalPrice: 800, fasting: false, reportTime: "same-day", description: "Rapid malaria antigen detection test." },

  // ===================== BIOCHEMISTRY =====================
  { _id: "58", id: "afp", code: "BIO001", name: "AFP (Alpha Fetoprotein) - Serum", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "24-hours", description: "Tumor marker for liver cancer screening." },
  { _id: "59", id: "albumin", code: "BIO002", name: "Albumin - Serum", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures protein levels for liver and kidney function." },
  { _id: "60", id: "alkaline-phosphatase", code: "BIO003", name: "Alkaline Phosphatase - Serum", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Liver and bone enzyme marker." },
  { _id: "61", id: "amylase", code: "BIO004", name: "Amylase - Serum", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Pancreatic enzyme for pancreatitis diagnosis." },
  { _id: "62", id: "bilirubin", code: "BIO005", name: "Bilirubin - Serum", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures bilirubin levels for liver function." },
  { _id: "63", id: "blood-sugar-pp", code: "BIO006", name: "Blood Sugar (PP)", category: "biochemistry", price: 30, originalPrice: 60, fasting: false, reportTime: "same-day", description: "Post-meal blood sugar measurement." },
  { _id: "64", id: "blood-sugar-fasting", code: "BIO007", name: "Blood Sugar (Fasting)", category: "biochemistry", price: 30, originalPrice: 60, fasting: true, reportTime: "same-day", description: "Fasting blood glucose levels." },
  { _id: "65", id: "bsf-pp", code: "BIO008", name: "Blood Sugar Fasting & PP (BSF & PP)", category: "biochemistry", price: 60, originalPrice: 120, fasting: true, reportTime: "same-day", description: "Fasting and post-meal blood sugar." },
  { _id: "66", id: "blood-sugar-random", code: "BIO009", name: "Blood Sugar Random", category: "biochemistry", price: 30, originalPrice: 60, fasting: false, reportTime: "same-day", description: "Random blood sugar measurement." },
  { _id: "67", id: "bun", code: "BIO010", name: "Blood Urea Nitrogen (BUN) - Serum", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Kidney function marker." },
  { _id: "68", id: "calcium-total", code: "BIO011", name: "Total Calcium", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures calcium levels for bone health." },
  { _id: "69", id: "calcium-ionic", code: "BIO012", name: "Ionic Calcium", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Measures ionized calcium in blood." },
  { _id: "70", id: "cholesterol-total", code: "BIO013", name: "Total Cholesterol - Serum", category: "biochemistry", price: 100, originalPrice: 200, fasting: true, reportTime: "same-day", description: "Measures total cholesterol levels." },
  { _id: "71", id: "hdl", code: "BIO014", name: "HDL Cholesterol", category: "biochemistry", price: 300, originalPrice: 600, fasting: true, reportTime: "same-day", description: "Good cholesterol measurement." },
  { _id: "72", id: "ldl", code: "BIO015", name: "LDL Cholesterol", category: "biochemistry", price: 300, originalPrice: 600, fasting: true, reportTime: "same-day", description: "Bad cholesterol measurement." },
  { _id: "73", id: "triglyceride", code: "BIO016", name: "Triglyceride", category: "biochemistry", price: 100, originalPrice: 200, fasting: true, reportTime: "same-day", description: "Measures triglyceride fat levels." },
  { _id: "74", id: "lipid-profile", code: "BIO017", name: "Lipid Profile", category: "biochemistry", price: 300, originalPrice: 600, fasting: true, reportTime: "24-hours", description: "Complete cholesterol panel including LDL, HDL, and triglycerides." },
  { _id: "75", id: "copper", code: "BIO018", name: "Copper - Serum", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "24-hours", description: "Measures copper levels in blood." },
  { _id: "76", id: "cpk-mb", code: "BIO019", name: "CPK-MB", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Heart muscle enzyme for heart attack diagnosis." },
  { _id: "77", id: "cpk-total", code: "BIO020", name: "CPK - Total - Serum", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Total creatine phosphokinase enzyme." },
  { _id: "78", id: "crp-qualitative", code: "BIO021", name: "CRP (C-Reactive Protein) - Qualitative", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Qualitative inflammation marker." },
  { _id: "79", id: "crp-quantitative", code: "BIO022", name: "CRP (C-Reactive Protein) - Quantitative", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Quantitative inflammation measurement." },
  { _id: "80", id: "hs-crp", code: "BIO023", name: "HS-CRP - Serum", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "High-sensitivity CRP for cardiac risk." },
  { _id: "81", id: "egfr", code: "BIO024", name: "eGFR", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Estimated glomerular filtration rate for kidney function." },
  { _id: "82", id: "electrolytes", code: "BIO025", name: "Electrolytes - Serum", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Sodium, potassium, and chloride levels." },
  { _id: "83", id: "ggt", code: "BIO026", name: "Gamma Glutamyl Transferase - Serum", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Liver enzyme for liver disease detection." },
  { _id: "84", id: "hba1c", code: "BIO027", name: "HbA1c (Glycosylated Hemoglobin)", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "3-month average blood sugar for diabetes monitoring." },
  { _id: "85", id: "kft", code: "BIO028", name: "Kidney Function Test (KFT)", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "24-hours", description: "Complete kidney function assessment." },
  { _id: "86", id: "rft-lft", code: "BIO029", name: "Renal Function Test (RFT)/LFT", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "24-hours", description: "Combined kidney and liver function test." },
  { _id: "87", id: "ldh", code: "BIO030", name: "LDH (Lactate Dehydrogenase) - Serum", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Tissue damage marker." },
  { _id: "88", id: "lipase", code: "BIO031", name: "Lipase", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "same-day", description: "Pancreatic enzyme for pancreatitis." },
  { _id: "89", id: "magnesium", code: "BIO032", name: "Magnesium Serum", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Measures magnesium levels." },
  { _id: "90", id: "phosphorus", code: "BIO033", name: "Phosphorus", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures phosphorus for bone health." },
  { _id: "91", id: "potassium", code: "BIO034", name: "Potassium", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures potassium electrolyte levels." },
  { _id: "92", id: "sodium", code: "BIO035", name: "Sodium", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures sodium electrolyte levels." },
  { _id: "93", id: "sodium-potassium", code: "BIO036", name: "Sodium & Potassium", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Combined sodium and potassium measurement." },
  { _id: "94", id: "sgot", code: "BIO037", name: "SGOT (AST) - Serum", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Liver enzyme marker." },
  { _id: "95", id: "sgpt", code: "BIO038", name: "SGPT (ALT) - Serum", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Liver enzyme marker." },
  { _id: "96", id: "total-protein", code: "BIO039", name: "Total Protein (TP)", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures total protein in blood." },
  { _id: "97", id: "total-protein-alb-glb", code: "BIO040", name: "Total Protein (TP, ALB, GLB)", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Protein panel with albumin and globulin." },
  { _id: "98", id: "troponin-i", code: "BIO041", name: "Troponin - I (HS)", category: "biochemistry", price: 1000, originalPrice: 2000, fasting: false, reportTime: "same-day", description: "High-sensitivity cardiac marker for heart attack." },
  { _id: "99", id: "troponin-t", code: "BIO042", name: "Troponin - T", category: "biochemistry", price: 1000, originalPrice: 2000, fasting: false, reportTime: "same-day", description: "Cardiac marker for heart muscle damage." },
  { _id: "100", id: "urea", code: "BIO043", name: "Urea", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Kidney function marker." },
  { _id: "101", id: "uric-acid", code: "BIO044", name: "Uric Acid", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures uric acid for gout detection." },
  { _id: "102", id: "ceruloplasmin", code: "BIO045", name: "Ceruloplasmin - Serum", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Copper-carrying protein for Wilson's disease." },
  { _id: "103", id: "folic-acid", code: "BIO046", name: "Folic Acid - Serum", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Measures folate levels for anemia screening." },
  { _id: "104", id: "vitamin-b12", code: "BIO047", name: "Vitamin B12 - Serum", category: "biochemistry", price: 600, originalPrice: 1200, fasting: false, reportTime: "24-hours", description: "Measures B12 levels for nerve function and energy." },
  { _id: "105", id: "vitamin-d", code: "BIO048", name: "Vitamin D - Total (25-OH-Vit D) - Serum", category: "biochemistry", price: 800, originalPrice: 1600, fasting: false, reportTime: "24-hours", description: "Measures vitamin D for bone health." },
  { _id: "106", id: "nt-probnp", code: "BIO049", name: "NT-ProBNP - Serum", category: "biochemistry", price: 1000, originalPrice: 2000, fasting: false, reportTime: "24-hours", description: "Heart failure biomarker." },
  { _id: "107", id: "procalcitonin", code: "BIO050", name: "Procalcitonin", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "same-day", description: "Bacterial infection marker." },
  { _id: "108", id: "serum-lithium", code: "BIO051", name: "Serum Lithium", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Monitors lithium therapy levels." },
  { _id: "109", id: "bile-acids", code: "BIO052", name: "Bile Acids - Total", category: "biochemistry", price: 1200, originalPrice: 2400, fasting: true, reportTime: "24-hours", description: "Liver function and cholestasis marker." },
  { _id: "110", id: "bile-salts-pigments", code: "BIO053", name: "Bile Salts & Bile Pigments", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Urine test for liver function." },
  { _id: "111", id: "s-acetone-ketone", code: "BIO054", name: "S. Acetone/Ketone", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Detects ketones in blood." },
  { _id: "112", id: "s-chloride", code: "BIO055", name: "S. Chloride", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Measures chloride electrolyte levels." },
  { _id: "113", id: "gtt", code: "BIO056", name: "Oral Glucose Tolerance Test (GTT)", category: "biochemistry", price: 200, originalPrice: 400, fasting: true, reportTime: "same-day", description: "Diabetes screening with glucose load." },
  { _id: "114", id: "post-glucose-2hr", code: "BIO057", name: "Post Glucose Blood Sugar (2 Hrs)", category: "biochemistry", price: 30, originalPrice: 60, fasting: false, reportTime: "same-day", description: "2-hour post glucose blood sugar." },

  // ===================== MOLECULAR TESTING =====================
  { _id: "115", id: "24hr-urine-protein", code: "MOL001", name: "24 Hrs Urine Proteins", category: "molecular", price: 400, originalPrice: 800, fasting: false, reportTime: "48-hours", description: "Measures protein in 24-hour urine collection." },
  { _id: "116", id: "ace", code: "MOL002", name: "ACE (Angiotensin Converting Enzyme) - Serum", category: "molecular", price: 500, originalPrice: 900, fasting: false, reportTime: "24-hours", description: "Measures ACE for sarcoidosis diagnosis." },
  { _id: "117", id: "afb", code: "MOL003", name: "Acid Fast Bacilli (AFB)", category: "molecular", price: 200, originalPrice: 300, fasting: false, reportTime: "24-hours", description: "Microscopy for tuberculosis detection." },
  { _id: "118", id: "allergy-profile", code: "MOL004", name: "Allergy Profile", category: "molecular", price: 4000, originalPrice: 8000, fasting: false, reportTime: "48-hours", description: "Comprehensive allergy panel testing." },
  { _id: "119", id: "hbv-dna-pcr", code: "MOL005", name: "HBV DNA PCR", category: "molecular", price: 3500, originalPrice: 7000, fasting: false, reportTime: "48-hours", description: "Hepatitis B viral load quantification." },
  { _id: "120", id: "hla-b27", code: "MOL006", name: "HLA B27", category: "molecular", price: 2000, originalPrice: 4000, fasting: false, reportTime: "48-hours", description: "Genetic marker for ankylosing spondylitis." },
  { _id: "121", id: "igra", code: "MOL007", name: "Interferon Gamma Release Assay (QuantiFERON Gold)", category: "molecular", price: 1800, originalPrice: 3600, fasting: false, reportTime: "48-hours", description: "TB infection detection blood test." },
  { _id: "122", id: "karyotyping", code: "MOL008", name: "Karyotyping", category: "molecular", price: 4000, originalPrice: 8000, fasting: false, reportTime: "48-hours", description: "Chromosome analysis for genetic disorders." },
  { _id: "123", id: "protein-electrophoresis", code: "MOL009", name: "Protein Electrophoresis (M Band)", category: "molecular", price: 700, originalPrice: 1400, fasting: false, reportTime: "48-hours", description: "Detects abnormal proteins in blood." },
  { _id: "124", id: "sputum-afb", code: "MOL010", name: "Sputum for AFB", category: "molecular", price: 200, originalPrice: 400, fasting: false, reportTime: "24-hours", description: "Sputum examination for tuberculosis." },
  { _id: "125", id: "urine-afb", code: "MOL011", name: "Urine for AFB", category: "molecular", price: 200, originalPrice: 400, fasting: false, reportTime: "24-hours", description: "Urine examination for tuberculosis." },
  { _id: "126", id: "zn-staining", code: "MOL012", name: "ZN Staining", category: "molecular", price: 200, originalPrice: 400, fasting: false, reportTime: "24-hours", description: "Ziehl-Neelsen staining for acid-fast bacilli." },

  // ===================== CYTOLOGY =====================
  { _id: "127", id: "ada-fluid", code: "CYT001", name: "ADA (Adenosine Deaminase) - Body Fluid", category: "cytology", price: 400, originalPrice: 900, fasting: false, reportTime: "24-hours", description: "Tuberculosis marker in body fluids." },
  { _id: "128", id: "ascitic-fluid-routine", code: "CYT002", name: "Ascitic Fluid Routine", category: "cytology", price: 1500, originalPrice: 3000, fasting: false, reportTime: "24-hours", description: "Analysis of abdominal fluid." },
  { _id: "129", id: "peritoneal-fluid", code: "CYT003", name: "Ascitic/Peritoneal Fluid Analysis", category: "cytology", price: 1500, originalPrice: 3000, fasting: false, reportTime: "24-hours", description: "Complete peritoneal fluid examination." },
  { _id: "130", id: "fnac", code: "CYT004", name: "Fine Needle Aspiration Cytology (FNAC)", category: "cytology", price: 1000, originalPrice: 2000, fasting: false, reportTime: "48-hours", description: "Tissue sample examination for lumps and nodules." },
  { _id: "131", id: "fluid-albumin", code: "CYT005", name: "Fluid Albumin", category: "cytology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Albumin levels in body fluid." },
  { _id: "132", id: "fluid-amylase", code: "CYT006", name: "Fluid Amylase", category: "cytology", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "Amylase levels in body fluid." },
  { _id: "133", id: "fluid-analysis", code: "CYT007", name: "Fluid Analysis", category: "cytology", price: 1500, originalPrice: 3000, fasting: false, reportTime: "24-hours", description: "Complete body fluid analysis." },
  { _id: "134", id: "fluid-cholesterol", code: "CYT008", name: "Fluid Cholesterol", category: "cytology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Cholesterol in body fluid." },
  { _id: "135", id: "fluid-creatinine", code: "CYT009", name: "Fluid Creatinine", category: "cytology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Creatinine in body fluid." },
  { _id: "136", id: "fluid-ldh", code: "CYT010", name: "Fluid LDH", category: "cytology", price: 300, originalPrice: 600, fasting: false, reportTime: "same-day", description: "LDH in body fluid." },
  { _id: "137", id: "fluid-lipase", code: "CYT011", name: "Fluid Lipase", category: "cytology", price: 500, originalPrice: 1000, fasting: false, reportTime: "same-day", description: "Lipase in body fluid." },
  { _id: "138", id: "fluid-protein", code: "CYT012", name: "Fluid Protein", category: "cytology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Protein in body fluid." },
  { _id: "139", id: "fluid-routine", code: "CYT013", name: "Fluid Routine", category: "cytology", price: 1500, originalPrice: 3000, fasting: false, reportTime: "24-hours", description: "Routine fluid examination." },
  { _id: "140", id: "fluid-triglyceride", code: "CYT014", name: "Fluid Triglyceride", category: "cytology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Triglyceride in body fluid." },
  { _id: "141", id: "fluid-urea", code: "CYT015", name: "Fluid Urea", category: "cytology", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Urea in body fluid." },
  { _id: "142", id: "histopathology-large", code: "CYT016", name: "Histopathology (Large)", category: "cytology", price: 1000, originalPrice: 2000, fasting: false, reportTime: "48-hours", description: "Large tissue biopsy examination." },
  { _id: "143", id: "histopathology-medium", code: "CYT017", name: "Histopathology (Medium)", category: "cytology", price: 1000, originalPrice: 2000, fasting: false, reportTime: "48-hours", description: "Medium tissue biopsy examination." },
  { _id: "144", id: "histopathology-small", code: "CYT018", name: "Histopathology (Small) (1-2 Block/Slide)", category: "cytology", price: 1000, originalPrice: 2000, fasting: false, reportTime: "48-hours", description: "Small tissue biopsy examination." },
  { _id: "145", id: "pap-smear", code: "CYT019", name: "Pap Smear (Gynec Cytology)", category: "cytology", price: 500, originalPrice: 1000, fasting: false, reportTime: "48-hours", description: "Cervical cancer screening test." },
  { _id: "146", id: "pleural-fluid", code: "CYT020", name: "Pleural Fluid Culture", category: "cytology", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture of lung fluid." },
  { _id: "147", id: "synovial-fluid", code: "CYT021", name: "Synovial Fluid Routine", category: "cytology", price: 1500, originalPrice: 3000, fasting: false, reportTime: "24-hours", description: "Joint fluid analysis." },

  // ===================== CULTURE & SENSITIVITY =====================
  { _id: "148", id: "afb-culture", code: "CUL001", name: "AFB Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture for tuberculosis bacteria." },
  { _id: "149", id: "blood-culture", code: "CUL002", name: "Blood Culture", category: "culture", price: 500, originalPrice: 1000, fasting: false, reportTime: "48-hours", description: "Detects bacteria or fungi in bloodstream." },
  { _id: "150", id: "culture-sensitivity", code: "CUL003", name: "Culture and Sensitivity", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "General culture with antibiotic sensitivity." },
  { _id: "151", id: "drain-culture", code: "CUL004", name: "Drain Culture Sensitivity", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture from surgical drains." },
  { _id: "152", id: "menstruation-culture", code: "CUL005", name: "Menstruation Blood Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture from menstrual blood." },
  { _id: "153", id: "pus-culture", code: "CUL006", name: "Pus Culture and Sensitivity", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture from pus/wound discharge." },
  { _id: "154", id: "semen-culture", code: "CUL007", name: "Semen Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture from semen sample." },
  { _id: "155", id: "sputum-culture", code: "CUL008", name: "Sputum Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture from respiratory secretions." },
  { _id: "156", id: "stool-culture", code: "CUL009", name: "Stool Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Identifies gastrointestinal infection pathogens." },
  { _id: "157", id: "throat-swab-culture", code: "CUL010", name: "Throat Swab Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture for throat infections." },
  { _id: "158", id: "urine-culture", code: "CUL011", name: "Urine Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Identifies urinary tract infection bacteria." },
  { _id: "159", id: "vaginal-swab-culture", code: "CUL012", name: "Vaginal Swab Culture", category: "culture", price: 250, originalPrice: 500, fasting: false, reportTime: "48-hours", description: "Culture for vaginal infections." },
  { _id: "160", id: "gram-stain", code: "CUL013", name: "Gram Stain", category: "culture", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Bacterial staining for identification." },
  { _id: "161", id: "ot-air-sampling", code: "CUL014", name: "OT Air Sampling", category: "culture", price: 500, originalPrice: 1000, fasting: false, reportTime: "48-hours", description: "Operation theater air quality testing." },

  // ===================== SEROLOGY & INFECTIOUS DISEASE =====================
  { _id: "162", id: "ana-if", code: "SER001", name: "ANA by IF (Immunofluorescence)", category: "biochemistry", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "Autoimmune screening test." },
  { _id: "163", id: "anti-ccp", code: "SER002", name: "Anti CCP Antibody", category: "biochemistry", price: 1200, originalPrice: 2400, fasting: false, reportTime: "24-hours", description: "Rheumatoid arthritis marker." },
  { _id: "164", id: "anti-hcv", code: "SER003", name: "Anti HCV Antibody", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Hepatitis C antibody test." },
  { _id: "165", id: "anti-hbs", code: "SER004", name: "Anti Hepatitis B Surface Antigen ELISA", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Hepatitis B immunity test." },
  { _id: "166", id: "anticardiolipin-igg", code: "SER005", name: "Anticardiolipin Antibody IgG", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Antiphospholipid syndrome marker." },
  { _id: "167", id: "anticardiolipin-igm", code: "SER006", name: "Anticardiolipin Antibody IgM", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Antiphospholipid syndrome marker." },
  { _id: "168", id: "antimicrosomal", code: "SER007", name: "Antimicrosomal Antibodies (Anti-TPO Ab)", category: "biochemistry", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "Thyroid autoimmune marker." },
  { _id: "169", id: "antiphospholipid-igg", code: "SER008", name: "Antiphospholipid Antibody IgG", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Clotting disorder marker." },
  { _id: "170", id: "antiphospholipid-igm", code: "SER009", name: "Antiphospholipid Antibody IgM", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Clotting disorder marker." },
  { _id: "171", id: "aso-titre", code: "SER010", name: "ASO Titre", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "24-hours", description: "Streptococcal infection marker." },
  { _id: "172", id: "b2-microglobulin", code: "SER011", name: "B2 Microglobulin", category: "biochemistry", price: 1000, originalPrice: 2000, fasting: false, reportTime: "24-hours", description: "Cancer and kidney disease marker." },
  { _id: "173", id: "bence-jones", code: "SER012", name: "Bence Jones Protein - Urine", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "24-hours", description: "Multiple myeloma screening." },
  { _id: "174", id: "c3-complement", code: "SER013", name: "C3 Complement", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Immune system function marker." },
  { _id: "175", id: "ca-125", code: "SER014", name: "CA 125 - Serum", category: "biochemistry", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "Ovarian cancer tumor marker." },
  { _id: "176", id: "ca-15-3", code: "SER015", name: "CA-15.3 - Serum", category: "biochemistry", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "Breast cancer tumor marker." },
  { _id: "177", id: "ca-19-9", code: "SER016", name: "CA-19.9 - Serum", category: "biochemistry", price: 900, originalPrice: 1800, fasting: false, reportTime: "24-hours", description: "Pancreatic cancer tumor marker." },
  { _id: "178", id: "cea", code: "SER017", name: "Carcinoembryonic Antigen (CEA) - Serum", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Colorectal cancer tumor marker." },
  { _id: "179", id: "chikungunya", code: "SER018", name: "Chikungunya Antibodies Test", category: "biochemistry", price: 600, originalPrice: 1200, fasting: false, reportTime: "24-hours", description: "Chikungunya virus detection." },
  { _id: "180", id: "dengue-profile", code: "SER019", name: "Dengue Profile", category: "biochemistry", price: 600, originalPrice: 1200, fasting: false, reportTime: "same-day", description: "Complete dengue virus detection panel." },
  { _id: "181", id: "hav-igm", code: "SER020", name: "HAV IgM", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Hepatitis A acute infection test." },
  { _id: "182", id: "hbsag", code: "SER021", name: "HBsAg - Hepatitis B Surface Antigen", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Hepatitis B screening test." },
  { _id: "183", id: "hcv", code: "SER022", name: "HCV - Hepatitis C Virus Antibodies", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Hepatitis C antibody detection." },
  { _id: "184", id: "hev-igm", code: "SER023", name: "HEV IgM", category: "biochemistry", price: 500, originalPrice: 1000, fasting: false, reportTime: "24-hours", description: "Hepatitis E acute infection test." },
  { _id: "185", id: "hiv", code: "SER024", name: "HIV I & II", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "HIV antibody screening test." },
  { _id: "186", id: "hsv-igg", code: "SER025", name: "HSV I & II IgG", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Herpes simplex virus IgG antibody." },
  { _id: "187", id: "hsv-igm", code: "SER026", name: "HSV I & II IgM", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Herpes simplex virus IgM antibody." },
  { _id: "188", id: "igg", code: "SER027", name: "IgG", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Immunoglobulin G levels." },
  { _id: "189", id: "total-ige", code: "SER028", name: "Total IgE", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Allergy and immune response marker." },
  { _id: "190", id: "lupus-anticoagulant", code: "SER029", name: "Lupus Anticoagulant", category: "biochemistry", price: 1000, originalPrice: 2000, fasting: false, reportTime: "24-hours", description: "Antiphospholipid syndrome marker." },
  { _id: "191", id: "ra-factor-qual", code: "SER030", name: "RA Factor (Qualitative)", category: "biochemistry", price: 300, originalPrice: 600, fasting: false, reportTime: "24-hours", description: "Rheumatoid arthritis qualitative test." },
  { _id: "192", id: "ra-factor-quant", code: "SER031", name: "RA Factor (Quantitative)", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "24-hours", description: "Rheumatoid arthritis quantitative test." },
  { _id: "193", id: "rpr", code: "SER032", name: "RPR", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Syphilis screening test." },
  { _id: "194", id: "rubella-igg", code: "SER033", name: "Rubella IgG", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Rubella immunity test." },
  { _id: "195", id: "rubella-igm", code: "SER034", name: "Rubella IgM", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Rubella acute infection test." },
  { _id: "196", id: "syphilis-rapid", code: "SER035", name: "Rapid Test for Syphilis", category: "biochemistry", price: 150, originalPrice: 300, fasting: false, reportTime: "same-day", description: "Quick syphilis screening." },
  { _id: "197", id: "tissue-transglutaminase", code: "SER036", name: "Tissue Transglutaminase IgA", category: "biochemistry", price: 1200, originalPrice: 2400, fasting: false, reportTime: "24-hours", description: "Celiac disease marker." },
  { _id: "198", id: "torch-8", code: "SER037", name: "TORCH 8", category: "biochemistry", price: 1400, originalPrice: 2800, fasting: false, reportTime: "24-hours", description: "Complete TORCH panel for pregnancy." },
  { _id: "199", id: "torch-igm", code: "SER038", name: "TORCH IgM", category: "biochemistry", price: 700, originalPrice: 1400, fasting: false, reportTime: "24-hours", description: "TORCH IgM panel for acute infections." },
  { _id: "200", id: "toxoplasma-igg", code: "SER039", name: "Toxoplasma IgG", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Toxoplasmosis immunity test." },
  { _id: "201", id: "toxoplasma-igm", code: "SER040", name: "Toxoplasma IgM", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Toxoplasmosis acute infection test." },
  { _id: "202", id: "tpha", code: "SER041", name: "TPHA", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Confirmatory syphilis test." },
  { _id: "203", id: "typhi-dot", code: "SER042", name: "Typhi Dot IgG & IgM", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "same-day", description: "Typhoid fever detection." },
  { _id: "204", id: "typhi-dot-igg", code: "SER043", name: "Typhi Dot IgG: Salmonella Typhi", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Typhoid IgG antibody test." },
  { _id: "205", id: "typhi-dot-igm", code: "SER044", name: "Typhi Dot IgM: Salmonella Typhi", category: "biochemistry", price: 200, originalPrice: 400, fasting: false, reportTime: "same-day", description: "Typhoid IgM antibody test." },
  { _id: "206", id: "vdrl", code: "SER045", name: "VDRL", category: "biochemistry", price: 150, originalPrice: 300, fasting: false, reportTime: "same-day", description: "Syphilis screening test." },
  { _id: "207", id: "widal-tube", code: "SER046", name: "Widal by Tube Agglutination", category: "biochemistry", price: 150, originalPrice: 300, fasting: false, reportTime: "same-day", description: "Typhoid fever tube test." },
  { _id: "208", id: "widal-test", code: "SER047", name: "Widal Test", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Typhoid fever slide test." },

  // ===================== URINE TESTS =====================
  { _id: "209", id: "urine-routine", code: "URI001", name: "Urine Routine R/M", category: "biochemistry", price: 50, originalPrice: 100, fasting: false, reportTime: "same-day", description: "Complete urine analysis." },
  { _id: "210", id: "urine-albumin", code: "URI002", name: "Urine Albumin", category: "biochemistry", price: 50, originalPrice: 100, fasting: false, reportTime: "same-day", description: "Urine protein detection." },
  { _id: "211", id: "urine-acr", code: "URI003", name: "Urine Albumin/Creatinine Ratio", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Kidney disease early detection." },
  { _id: "212", id: "urine-bs-bp", code: "URI004", name: "Urine BS & BP", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Urine sugar and protein test." },
  { _id: "213", id: "urine-calcium", code: "URI005", name: "Urine Calcium", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Calcium in urine." },
  { _id: "214", id: "urine-creatinine", code: "URI006", name: "Urinary Creatinine Level", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Creatinine in urine." },
  { _id: "215", id: "urine-ketone", code: "URI007", name: "Urine Ketone", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Ketones in urine for diabetes monitoring." },
  { _id: "216", id: "urine-microprotein-ratio", code: "URI008", name: "Urine Micro Protein/Creatinine Ratio", category: "biochemistry", price: 400, originalPrice: 800, fasting: false, reportTime: "24-hours", description: "Kidney function marker." },
  { _id: "217", id: "upt", code: "URI009", name: "UPT (Pregnancy Test)", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Urine pregnancy test." },

  // ===================== STOOL TESTS =====================
  { _id: "218", id: "stool-routine", code: "STL001", name: "Stool Routine", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Complete stool examination." },
  { _id: "219", id: "stool-occult", code: "STL002", name: "Stool Occult Blood", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Hidden blood in stool detection." },
  { _id: "220", id: "stool-hanging-drop", code: "STL003", name: "Stool - Hanging Drop Preparation", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Motility test for parasites." },

  // ===================== SPECIAL TESTS =====================
  { _id: "221", id: "semen-analysis", code: "SPL001", name: "Semen Analysis", category: "biochemistry", price: 150, originalPrice: 300, fasting: false, reportTime: "same-day", description: "Complete semen examination for fertility." },
  { _id: "222", id: "drain-fluid-bs-bp", code: "SPL002", name: "Drain Fluid for BS & BP", category: "biochemistry", price: 100, originalPrice: 200, fasting: false, reportTime: "same-day", description: "Sugar and protein in drain fluid." },
  { _id: "223", id: "mt-mantoux", code: "SPL003", name: "MT Mantoux", category: "molecular", price: 100, originalPrice: 200, fasting: false, reportTime: "48-hours", description: "Tuberculosis skin test." },
  { _id: "224", id: "double-marker", code: "SPL004", name: "Double/Dual Marker", category: "biochemistry", price: 1500, originalPrice: 3000, fasting: false, reportTime: "48-hours", description: "First trimester prenatal screening." },
  { _id: "225", id: "triple-marker", code: "SPL005", name: "Triple Marker", category: "biochemistry", price: 1500, originalPrice: 3000, fasting: false, reportTime: "48-hours", description: "Second trimester prenatal screening." },
  { _id: "226", id: "quadruple-test", code: "SPL006", name: "Quadruple Test", category: "biochemistry", price: 2500, originalPrice: 5000, fasting: false, reportTime: "48-hours", description: "Advanced prenatal screening panel." },

  // ===================== HEALTH PACKAGES =====================
  { _id: "227", id: "anc-profile", code: "PKG001", name: "ANC Profile", category: "packages", price: 1000, originalPrice: 2000, fasting: true, reportTime: "24-hours", description: "Complete antenatal care profile for pregnancy monitoring." },
  { _id: "228", id: "smart-profile", code: "PKG002", name: "Alfa Serum Lab Smart Profile", category: "packages", price: 1499, originalPrice: 3500, fasting: true, reportTime: "24-hours", description: "12 profiles, 103 parameters including CBC, LFT, KFT, Lipid Profile, Thyroid, Vitamins & more." },
  { _id: "229", id: "basic-anc", code: "PKG003", name: "Basic ANC (Antenatal Care) Profile", category: "packages", price: 999, originalPrice: 1800, fasting: true, reportTime: "24-hours", description: "8 profiles, 83 parameters essential for pregnancy monitoring." },
  { _id: "230", id: "essential-package", code: "PKG004", name: "Essential Health Package", category: "packages", price: 999, originalPrice: 1500, fasting: true, reportTime: "24-hours", description: "8 profiles, 40 parameters for basic health screening." },
  { _id: "231", id: "premium-anc", code: "PKG005", name: "Premium ANC (Antenatal Care) Profile", category: "packages", price: 1999, originalPrice: 4500, fasting: true, reportTime: "24-hours", description: "12 profiles, 95 parameters for comprehensive pregnancy care." },
  { _id: "232", id: "premium-health", code: "PKG006", name: "Premium Health Profile", category: "packages", price: 1999, originalPrice: 4500, fasting: true, reportTime: "24-hours", description: "12 profiles, 95 parameters for executive health checkup." },
  { _id: "233", id: "2-panel", code: "PKG007", name: "2 Panel", category: "packages", price: 1500, originalPrice: 3500, fasting: true, reportTime: "24-hours", description: "Essential 2 panel health screening package." },
];

export const getTests = async (): Promise<TestsResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tests`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch tests');
    }

    return data;
  } catch (error) {
    // Return fallback data if API fails
    console.log('Using fallback test data');
    return {
      success: true,
      count: fallbackTests.length,
      data: fallbackTests,
    };
  }
};

export const getTestById = async (id: string): Promise<TestResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tests/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch test');
    }

    return data;
  } catch (error) {
    // Return fallback data if API fails
    const test = fallbackTests.find(t => t.id === id);
    if (test) {
      return { success: true, data: test };
    }
    throw new Error('Test not found');
  }
};

export const getTestsByCategory = async (category: string): Promise<TestsResponse> => {
  try {
    const response = await fetch(`${API_BASE_URL}/api/tests?category=${category}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Failed to fetch tests');
    }

    return data;
  } catch (error) {
    // Return fallback data filtered by category
    const filtered = fallbackTests.filter(t => t.category === category);
    return {
      success: true,
      count: filtered.length,
      data: filtered,
    };
  }
};
