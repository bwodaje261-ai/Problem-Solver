// ==========================================
// PROJECT-9: HEALTH EXIT EXAM & AI BOT
// PART 1: SETUP, IMPORTS & INITIALIZATION
// ==========================================

require('dotenv').config();
const express = require('express');
const { Telegraf, Markup } = require('telegraf');
const { GoogleGenerativeAI } = require('@google/generative-ai');

// 1. Initialize Express Server (ለ Hosting እንዲመች)
const app = express();
app.use(express.json());
const PORT = process.env.PORT || 3000;

// 2. Initialize Telegram Bot & Gemini AI
const BOT_TOKEN = process.env.BOT_TOKEN || 'YOUR_TELEGRAM_BOT_TOKEN';
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || 'YOUR_GEMINI_API_KEY';

const bot = new Telegraf(BOT_TOKEN);
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const aiModel = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// 3. Payment & Admin Configuration
const ADMIN_ID = process.env.ADMIN_ID || '123456789'; // የእርስዎ Telegram User ID
const PAYMENT_INFO = {
  telebirr: '0939772943 / 0907075069',
  cbe: '1000220905784',
  price: '250 ETB'
};

console.log('✅ Part 1 Loaded: Bot, AI & Payment Info Initialized.');

// ==========================================
// PART 2: 8 HEALTH DEPARTMENTS BLUEPRINT
// ==========================================

const DEPARTMENTS_BLUEPRINT = {
  med_lab: {
    name: '🔬 Medical Laboratory Science',
    blueprint: `📋 *Medical Laboratory Exit Exam Blueprint:*
• Clinical Chemistry (20%)
• Hematology & Immunohematology (20%)
• Medical Microbiology (Bacteriology, Virology, Mycology) (25%)
• Medical Parasitology & Vector Biology (15%)
• Immunology & Serology (10%)
• Urinalysis, Body Fluids & Lab Management (10%)`
  },
  nursing: {
    name: '🩺 Comprehensive Nursing',
    blueprint: `📋 *Nursing Exit Exam Blueprint:*
• Medical-Surgical Nursing (30%)
• Pediatrics & Child Health Nursing (18%)
• Obstetrics & Gynecology Nursing (18%)
• Psychiatric & Mental Health Nursing (10%)
• Community Health Nursing (12%)
• Fundamentals, Leadership & Ethics (12%)`
  },
  pharmacy: {
    name: '💊 Pharmacy',
    blueprint: `📋 *Pharmacy Exit Exam Blueprint:*
• Pharmacology & Therapeutics (30%)
• Pharmaceutics & Dispensing (20%)
• Pharmaceutical Chemistry & Analysis (18%)
• Pharmacognosy & Alternative Medicine (10%)
• Clinical Pharmacy & Hospital Practice (12%)
• Pharmacy Law, Ethics & Supply Management (10%)`
  },
  midwifery: {
    name: '🤰 Midwifery',
    blueprint: `📋 *Midwifery Exit Exam Blueprint:*
• Antenatal, Intrapartum & Postpartum Care (35%)
• Obstetric & Gynecologic Emergencies (25%)
• Neonatal & Child Health Care (15%)
• Reproductive Health & Family Planning (15%)
• Research, Leadership & Ethics (10%)`
  },
  public_health: {
    name: '🏥 Public Health (HO)',
    blueprint: `📋 *Public Health (Health Officer) Blueprint:*
• Internal Medicine & Pediatrics (25%)
• Surgery & Obstetrics/Gynecology (20%)
• Epidemiology & Biostatistics (20%)
• Environmental & Occupational Health (15%)
• Health Service Management & Nutrition (20%)`
  },
  medicine: {
    name: '⚕️ Medicine (MD)',
    blueprint: `📋 *Medicine (MD) Exit Exam Blueprint:*
• Internal Medicine (28%)
• Surgery & Orthopedics (24%)
• Obstetrics & Gynecology (20%)
• Pediatrics & Child Health (20%)
• Psychiatry, Dermatology & Public Health (8%)`
  },
  anesthesia: {
    name: '💉 Anesthesia',
    blueprint: `📋 *Anesthesia Exit Exam Blueprint:*
• General & Regional Anesthesia Principles (30%)
• Perioperative Patient Assessment & Monitoring (25%)
• Critical Care & Emergency Resuscitation (20%)
• Pharmacology of Anesthetic Drugs (15%)
• Pain Management & Medical Ethics (10%)`
  },
  optometry: {
    name: '👁️ Optometry',
    blueprint: `📋 *Optometry Exit Exam Blueprint:*
• Ocular Anatomy, Physiology & Pathology (25%)
• Clinical Refraction & Binocular Vision (25%)
• Contact Lenses & Low Vision Aids (20%)
• Pediatric Optometry & Geriatrics (15%)
• Ocular Pharmacology & Public Health Eye Care (15%)`
  }
};

console.log('✅ Part 2 Loaded: 8 Departments Blueprint Ready.');

// ==========================================
// PART 3: FREE QUESTIONS & SHORT NOTES (GROUP A: 4 DEPTS)
// ==========================================

const QUESTIONS_GROUP_A = {
  med_lab: [
    {
      q: "1. Which anticoagulant is the gold standard for routine Complete Blood Count (CBC) testing?",
      options: ["A. Sodium Citrate", "B. Heparin", "C. EDTA", "D. Potassium Oxalate"],
      answer: "C",
      note: "📝 *Short Note:* EDTA (Ethylenediaminetetraacetic acid) preserves cellular morphology best and prevents platelet clumping by chelating calcium."
    },
    {
      q: "2. What is the infective stage of Entamoeba histolytica to humans?",
      options: ["A. Trophozoite", "B. Quadrinucleate cyst", "C. Uninucleate cyst", "D. Precyst"],
      answer: "B",
      note: "📝 *Short Note:* Mature quadrinucleate (4-nuclei) cysts survive gastric acidity and are transmitted via the fecal-oral route."
    },
    {
      q: "3. Which enzyme is most specific for diagnosing acute myocardial infarction (AMI)?",
      options: ["A. AST", "B. LDH", "C. CK-MB", "D. Alkaline Phosphatase"],
      answer: "C",
      note: "📝 *Short Note:* CK-MB (Creatine Kinase-MB) is predominantly found in cardiac muscle and rises within 4-6 hours of myocardial injury."
    },
    {
      q: "4. On MacConkey agar, lactose-fermenting bacteria such as E. coli produce what color colonies?",
      options: ["A. Colorless", "B. Pink to Red", "C. Black", "D. Green metallic sheen"],
      answer: "B",
      note: "📝 *Short Note:* Lactose fermentation produces acid, lowering the pH and turning the neutral red indicator pink/red."
    },
    {
      q: "5. Which immunoglobulin can cross the human placenta to provide passive immunity to the fetus?",
      options: ["A. IgA", "B. IgM", "C. IgG", "D. IgE"],
      answer: "C",
      note: "📝 *Short Note:* IgG is the only antibody class small enough (monomer) with Fc receptors that allow transport across the placenta."
    }
  ],
  nursing: [
    {
      q: "1. A patient with acute pulmonary edema is brought to the ER. Which position should the nurse place the patient in immediately?",
      options: ["A. Supine", "B. Trendelenburg", "C. High Fowler's", "D. Left lateral"],
      answer: "C",
      note: "📝 *Short Note:* High Fowler's position decreases venous return to the heart (preload) and maximizes lung expansion."
    },
    {
      q: "2. Which electrolyte imbalance is most commonly associated with loop diuretics like Furosemide?",
      options: ["A. Hyperkalemia", "B. Hypokalemia", "C. Hypercalcemia", "D. Hypernatremia"],
      answer: "B",
      note: "📝 *Short Note:* Loop diuretics block sodium and potassium reabsorption in the Loop of Henle, leading to potassium wasting (Hypokalemia)."
    },
    {
      q: "3. What is the antidote for Heparin overdose?",
      options: ["A. Vitamin K", "B. Protamine Sulfate", "C. Naloxone", "D. Atropine"],
      answer: "B",
      note: "📝 *Short Note:* Protamine sulfate binds to heparin to form a stable, inactive salt, rapidly reversing anticoagulation."
    },
    {
      q: "4. Which cranial nerve is assessed when checking the pupillary light reflex?",
      options: ["A. CN II and III", "B. CN IV and VI", "C. CN V and VII", "D. CN IX and X"],
      answer: "A",
      note: "📝 *Short Note:* CN II (Optic) senses the light (afferent), and CN III (Oculomotor) constricts the pupil (efferent)."
    },
    {
      q: "5. In a patient with increased intracranial pressure (ICP), which finding is part of Cushing's triad?",
      options: ["A. Hypotension", "B. Tachycardia", "C. Widening pulse pressure", "D. Tachypnea"],
      answer: "C",
      note: "📝 *Short Note:* Cushing's triad consists of hypertension (widening pulse pressure), bradycardia, and irregular respirations."
    }
  ],
  pharmacy: [
    {
      q: "1. Which antihypertensive drug is contraindicated in pregnancy due to fetal renal toxicity?",
      options: ["A. Methyldopa", "B. Labetalol", "C. Enalapril", "D. Nifedipine"],
      answer: "C",
      note: "📝 *Short Note:* ACE inhibitors (like Enalapril) cause fetal renal dysplasia and oligohydramnios; Methyldopa and Labetalol are safe."
    },
    {
      q: "2. Which antituberculosis drug causes red-orange discoloration of urine and tears?",
      options: ["A. Isoniazid", "B. Rifampicin", "C. Ethambutol", "D. Pyrazinamide"],
      answer: "B",
      note: "📝 *Short Note:* Rifampicin is harmlessly excreted in body fluids, turning urine, sweat, and tears red-orange."
    },
    {
      q: "3. What is the mechanism of action of Omeprazole?",
      options: ["A. H2 receptor antagonist", "B. Proton pump inhibitor", "C. Antacid", "D. Mucosal protectant"],
      answer: "B",
      note: "📝 *Short Note:* Omeprazole irreversibly inhibits the H+/K+ ATPase enzyme system (proton pump) in gastric parietal cells."
    },
    {
      q: "4. Which antibiotic is associated with 'Gray Baby Syndrome' in neonates?",
      options: ["A. Gentamicin", "B. Chloramphenicol", "C. Amoxicillin", "D. Ceftriaxone"],
      answer: "B",
      note: "📝 *Short Note:* Neonates lack mature UDP-glucuronyl transferase enzyme needed to metabolize Chloramphenicol, causing toxic accumulation."
    },
    {
      q: "5. What is the specific antidote for Acetaminophen (Paracetamol) toxicity?",
      options: ["A. N-acetylcysteine", "B. Flumazenil", "C. Deferoxamine", "D. Physostigmine"],
      answer: "A",
      note: "📝 *Short Note:* N-acetylcysteine (NAC) replenishes hepatic glutathione stores to detoxify NAPQI, the toxic metabolite of paracetamol."
    }
  ],
  midwifery: [
    {
      q: "1. What is the drug of choice for preventing and treating eclamptic seizures in severe preeclampsia?",
      options: ["A. Diazepam", "B. Magnesium Sulfate", "C. Phenytoin", "D. Hydralazine"],
      answer: "B",
      note: "📝 *Short Note:* Magnesium sulfate is the gold standard anticonvulsant in eclampsia; monitor patellar reflex and respiratory rate for toxicity."
    },
    {
      q: "2. What is the most common cause of immediate Postpartum Hemorrhage (PPH)?",
      options: ["A. Retained placenta", "B. Uterine atony", "C. Genital tract trauma", "D. Coagulopathy"],
      answer: "B",
      note: "📝 *Short Note:* Uterine atony (failure of the uterus to contract after delivery) accounts for about 70-80% of PPH cases."
    },
    {
      q: "3. At what gestational age is the fundal height typically palpated at the level of the umbilicus?",
      options: ["A. 12 weeks", "B. 16 weeks", "C. 20 weeks", "D. 28 weeks"],
      answer: "C",
      note: "📝 *Short Note:* At 20 weeks of gestation, the uterine fundus reaches the umbilicus (roughly 20 cm from symphysis pubis)."
    },
    {
      q: "4. Which hormone is primarily responsible for milk ejection (let-down reflex) during breastfeeding?",
      options: ["A. Prolactin", "B. Oxytocin", "C. Estrogen", "D. Progesterone"],
      answer: "B",
      note: "📝 *Short Note:* Prolactin stimulates milk production, while Oxytocin causes contraction of myoepithelial cells for milk ejection."
    },
    {
      q: "5. What is the normal baseline Fetal Heart Rate (FHR) range?",
      options: ["A. 90–130 bpm", "B. 110–160 bpm", "C. 140–180 bpm", "D. 100–140 bpm"],
      answer: "B",
      note: "📝 *Short Note:* Normal baseline FHR is 110–160 beats per minute; below 110 is bradycardia and above 160 is tachycardia."
    }
  ]
};

console.log('✅ Part 3 Loaded: Questions Group A Ready.');


