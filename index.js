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


// ==========================================
// PART 4: FREE QUESTIONS & SHORT NOTES (GROUP B: 4 DEPTS)
// ==========================================

const QUESTIONS_GROUP_B = {
  public_health: [
    {
      q: "1. Which epidemiological measure quantifies the risk of developing a disease over a specified period of time?",
      options: ["A. Point prevalence", "B. Cumulative incidence", "C. Odds ratio", "D. Case fatality rate"],
      answer: "B",
      note: "📝 *Short Note:* Cumulative incidence measures the proportion of a disease-free population that develops the condition over a defined period."
    },
    {
      q: "2. What is the first-line treatment for severe acute malnutrition (SAM) without medical complications in children over 6 months?",
      options: ["A. F-75 therapeutic milk", "B. Ready-to-Use Therapeutic Food (RUTF)", "C. IV Dextrose 10%", "D. Oral Rehydration Salts (ORS)"],
      answer: "B",
      note: "📝 *Short Note:* Uncomplicated SAM is managed at the outpatient therapeutic program (OTP) using RUTF (like Plumpy'Nut) and routine antibiotics."
    },
    {
      q: "3. Which study design is best suited for investigating rare diseases?",
      options: ["A. Cohort study", "B. Case-control study", "C. Cross-sectional study", "D. Randomized controlled trial"],
      answer: "B",
      note: "📝 *Short Note:* Case-control studies start by identifying individuals with the disease (cases) and comparing their past exposures to controls."
    },
    {
      q: "4. What is the primary vector for transmitting Yellow Fever and Dengue viruses?",
      options: ["A. Anopheles mosquito", "B. Culex mosquito", "C. Aedes aegypti mosquito", "D. Sandfly"],
      answer: "C",
      note: "📝 *Short Note:* Aedes aegypti is a daytime-biting mosquito responsible for transmitting arboviruses including Yellow Fever, Dengue, and Zika."
    },
    {
      q: "5. Which waterborne disease is classically characterized by painless, profuse 'rice-water' stools?",
      options: ["A. Shigellosis", "B. Cholera", "C. Typhoid fever", "D. Giardiasis"],
      answer: "B",
      note: "📝 *Short Note:* Vibrio cholerae produces cholera toxin, causing massive isotonic fluid loss leading to severe dehydration and rice-water stools."
    }
  ],
  medicine: [
    {
      q: "1. Which ECG finding is the hallmark of an acute ST-elevation myocardial infarction (STEMI)?",
      options: ["A. Prolonged PR interval", "B. Convex ST-segment elevation", "C. Diffuse U waves", "D. Delta waves"],
      answer: "B",
      note: "📝 *Short Note:* Convex (tombstone) ST-segment elevation in two or more contiguous leads indicates acute transmural myocardial injury."
    },
    {
      q: "2. What is the first-line treatment for an acute exacerbation of bronchial asthma?",
      options: ["A. Oral Prednisolone", "B. Inhaled Salbutamol (SABA)", "C. Montelukast", "D. Inhaled Salmeterol"],
      answer: "B",
      note: "📝 *Short Note:* Short-acting beta-2 agonists (SABA) like Salbutamol provide rapid bronchodilation within minutes during acute asthma attacks."
    },
    {
      q: "3. Which clinical triad is characteristic of Diabetic Ketoacidosis (DKA)?",
      options: ["A. Hyperglycemia, ketonemia, metabolic acidosis", "B. Hypoglycemia, alkalosis, hyponatremia", "C. Hyperglycemia, hyperosmolarity, no ketosis", "D. Hypertension, bradycardia, bradypnea"],
      answer: "A",
      note: "📝 *Short Note:* DKA is defined by blood glucose >250 mg/dL, elevated blood/urine ketones, and high anion gap metabolic acidosis (pH <7.3)."
    },
    {
      q: "4. Which murmur is best heard at the cardiac apex with the patient in the left lateral decubitus position?",
      options: ["A. Aortic stenosis", "B. Mitral stenosis", "C. Pulmonary regurgitation", "D. Tricuspid stenosis"],
      answer: "B",
      note: "📝 *Short Note:* Mitral stenosis produces a low-pitched mid-diastolic rumbling murmur best heard with the bell of the stethoscope at the apex."
    },
    {
      q: "5. What is the initial diagnostic imaging of choice in a patient presenting with suspected acute stroke?",
      options: ["A. Brain MRI with contrast", "B. Non-contrast CT scan of the head", "C. Cerebral angiography", "D. Carotid Doppler ultrasound"],
      answer: "B",
      note: "📝 *Short Note:* Non-contrast head CT is fast and immediately rules out intracranial hemorrhage before considering thrombolytic therapy (tPA)."
    }
  ],
  anesthesia: [
    {
      q: "1. Which intravenous anesthetic agent is most likely to cause adrenal suppression even after a single induction dose?",
      options: ["A. Propofol", "B. Ketamine", "C. Etomidate", "D. Thiopental"],
      answer: "C",
      note: "📝 *Short Note:* Etomidate inhibits 11-beta-hydroxylase, temporarily suppressing cortisol synthesis, though it preserves hemodynamic stability."
    },
    {
      q: "2. What is the primary mechanism of action of local anesthetics like Lidocaine?",
      options: ["A. Blockade of voltage-gated potassium channels", "B. Blockade of voltage-gated sodium channels", "C. Activation of GABA-A receptors", "D. Inhibition of NMDA receptors"],
      answer: "B",
      note: "📝 *Short Note:* Local anesthetics bind to intracellular voltage-gated Na+ channels, preventing depolarization and nerve impulse conduction."
    },
    {
      q: "3. Which neuromuscular blocking agent is depolarizing and can trigger Malignant Hyperthermia?",
      options: ["A. Rocuronium", "B. Vecuronium", "C. Succinylcholine", "D. Atracurium"],
      answer: "C",
      note: "📝 *Short Note:* Succinylcholine depolarizes the motor end-plate and can cause hyperkalemia and malignant hyperthermia in susceptible patients."
    },
    {
      q: "4. What is the specific drug used to treat Malignant Hyperthermia?",
      options: ["A. Dantrolene", "B. Sugammadex", "C. Neostigmine", "D. Atropine"],
      answer: "A",
      note: "📝 *Short Note:* Dantrolene binds to ryanodine receptors (RYR1) in skeletal muscle, inhibiting calcium release from the sarcoplasmic reticulum."
    },
    {
      q: "5. Which Mallampati class indicates that only the hard palate is visible during airway assessment?",
      options: ["A. Class I", "B. Class II", "C. Class III", "D. Class IV"],
      answer: "D",
      note: "📝 *Short Note:* Mallampati Class IV means the soft palate is not visible at all, predicting a potentially difficult endotracheal intubation."
    }
  ],
  optometry: [
    {
      q: "1. Which refractive error occurs when parallel light rays focus in front of the retina?",
      options: ["A. Hyperopia", "B. Myopia", "C. Presbyopia", "D. Aphakia"],
      answer: "B",
      note: "📝 *Short Note:* In Myopia (nearsightedness), the eyeball is too long or cornea too steep, focusing distant light in front of the retina."
    },
    {
      q: "2. Which type of lens is used to correct simple Myopia?",
      options: ["A. Convex (plus) lens", "B. Concave (minus) lens", "C. Cylindrical lens", "D. Prism lens"],
      answer: "B",
      note: "📝 *Short Note:* Concave (diverging/minus) lenses diverge incoming light rays so they focus cleanly back onto the retina."
    },
    {
      q: "3. What is the normal intraocular pressure (IOP) range in adults?",
      options: ["A. 5–9 mmHg", "B. 10–21 mmHg", "C. 22–30 mmHg", "D. 31–40 mmHg"],
      answer: "B",
      note: "📝 *Short Note:* Normal IOP is 10–21 mmHg; sustained elevation above 21 mmHg is a major risk factor for glaucomatous optic neuropathy."
    },
    {
      q: "4. Which cranial nerve innervates the Lateral Rectus muscle of the eye?",
      options: ["A. Oculomotor (CN III)", "B. Trochlear (CN IV)", "C. Abducens (CN VI)", "D. Optic (CN II)"],
      answer: "C",
      note: "📝 *Short Note:* Remember the formula LR6 SO4: Lateral Rectus is innervated by CN VI (Abducens), Superior Oblique by CN IV."
    },
    {
      q: "5. What is the leading cause of preventable infectious blindness worldwide?",
      options: ["A. Cataract", "B. Trachoma", "C. Glaucoma", "D. Diabetic retinopathy"],
      answer: "B",
      note: "📝 *Short Note:* Trachoma, caused by Chlamydia trachomatis, leads to conjunctival scarring and trichiasis, managed via the SAFE strategy."
    }
  ]
};

// ሁሉንም ጥያቄዎች በአንድ ላይ ማዋሃድ
const ALL_QUESTIONS = { ...QUESTIONS_GROUP_A, ...QUESTIONS_GROUP_B };

console.log('✅ Part 4 Loaded: All 8 Departments Questions & Short Notes Merged.');

// ==========================================
// PART 5: USER STATE & LIMIT TRACKER
// ==========================================

// የተጠቃሚዎችን መረጃ በጊዜያዊነት የሚያስቀምጥ (In-Memory Storage)
// (ለወደፊት MongoDB ወይም JSON File መቀየር ይቻላል)
const usersDB = new Map();

// አዲስ ተጠቃሚ ሲገባ ወይም መረጃውን ለማግኘት የሚያገለግል ፋንክሽን
function getUser(userId) {
  if (!usersDB.has(userId)) {
    usersDB.set(userId, {
      id: userId,
      department: null,       // የመረጠው ዲፓርትመንት
      currentQIndex: 0,       // አሁን ያለበት የጥያቄ ተራ ቁጥር (0 - 4)
      freeAnsweredCount: 0,   // በነፃ የሰራቸው ጥያቄዎች ብዛት (ገደቡ 5 ነው)
      score: 0,               // ያገኘው ትክክለኛ መልስ ብዛት
      isPaid: false,          // 250 ብር ከፍሎ VIP መሆኑን የሚያሳይ
      awaitingReceipt: false  // የክፍያ ደረሰኝ/Screenshot እየላከ መሆኑን የሚያሳይ
    });
  }
  return usersDB.get(userId);
}

// የተጠቃሚውን የፈተና ሂደት እንደገና ለማስጀመር (Reset)
function resetUserQuiz(userId, deptKey) {
  const user = getUser(userId);
  user.department = deptKey;
  user.currentQIndex = 0;
  user.score = 0;
  return user;
}

console.log('✅ Part 5 Loaded: User State & Limit Tracker Ready.');

// ==========================================
// PART 6: START COMMAND & DEPARTMENT MENU
// ==========================================

// የ8ቱ ዲፓርትመንቶች በተኖች (Inline Keyboard)
function getDepartmentsKeyboard() {
  return Markup.inlineKeyboard([
    [
      Markup.button.callback('🔬 Medical Laboratory', 'DEPT_med_lab'),
      Markup.button.callback('🩺 Nursing', 'DEPT_nursing')
    ],
    [
      Markup.button.callback('💊 Pharmacy', 'DEPT_pharmacy'),
      Markup.button.callback('🤰 Midwifery', 'DEPT_midwifery')
    ],
    [
      Markup.button.callback('🏥 Public Health (HO)', 'DEPT_public_health'),
      Markup.button.callback('⚕️ Medicine (MD)', 'DEPT_medicine')
    ],
    [
      Markup.button.callback('💉 Anesthesia', 'DEPT_anesthesia'),
      Markup.button.callback('👁️ Optometry', 'DEPT_optometry')
    ],
    [
      Markup.button.callback('💳 VIP ክፍያ (250 ETB)', 'SHOW_PAYMENT')
    ]
  ]);
}

// /start ሲነካ የሚመጣ መልዕክት
bot.start((ctx) => {
  const user = getUser(ctx.from.id);
  user.awaitingReceipt = false;

  const welcomeMsg = `👋 *እንኳን ወደ Health Exit Exam & AI Tutor Bot በደህና መጡ!*

📚 *በዚህ ቦት ምን ያገኛሉ?*
1️⃣ የ8ቱን የጤና ዲፓርትመንቶች **Exit Exam Blueprint**
2️⃣ ለእያንዳንዱ ዲፓርትመንት **5 ነፃ ጥያቄዎች ከነ Short Note ማብራሪያቸው**
3️⃣ ማንኛውንም የጤና ጥያቄ ሲጽፉ የሚመልስ **AI Health Tutor**

👇 *ለመጀመር እባክዎ ዲፓርትመንትዎን ይምረጡ ወይም ማንኛውንም የጤና ጥያቄ ይጻፉ፦*`;

  ctx.replyWithMarkdown(welcomeMsg, getDepartmentsKeyboard());
});

// ወደ ዋናው ማውጫ መመለሻ በተን (Back to Menu)
bot.action('MAIN_MENU', (ctx) => {
  ctx.answerCbQuery();
  ctx.editMessageText(
    '👇 *እባክዎ ዲፓርትመንትዎን ይምረጡ ወይም ማንኛውንም የጤና ጥያቄ ይጻፉ፦*',
    { parse_mode: 'Markdown', ...getDepartmentsKeyboard() }
  );
});

console.log('✅ Part 6 Loaded: Start Command & Department Menu Ready.');

// ==========================================
// PART 7: BLUEPRINT VIEWER & QUIZ ENGINE
// ==========================================

// 1. ተጠቃሚው ዲፓርትመንት ሲመርጥ Blueprint እና የመጀመሪያ አማራጮችን ማሳየት
bot.action(/^DEPT_(.+)$/, (ctx) => {
  ctx.answerCbQuery();
  const deptKey = ctx.match[1];
  const deptData = DEPARTMENTS_BLUEPRINT[deptKey];
  if (!deptData) return;

  const user = resetUserQuiz(ctx.from.id, deptKey);

  const message = `${deptData.blueprint}

━━━━━━━━━━━━━━━━━━
🎯 *ዝግጁ ነዎት?*
ከታች ያለውን በተን በመንካት ለ **${deptData.name}** የተዘጋጁ 5 ነፃ የመውጫ ፈተና ጥያቄዎችን ከነ Short Note ማብራሪያቸው ይለማመዱ!`;

  ctx.editMessageText(message, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [Markup.button.callback('📝 5 ነፃ ጥያቄዎችን ጀምር', `START_QUIZ_${deptKey}`)],
      [Markup.button.callback('🔙 ወደ ዋናው ማውጫ', 'MAIN_MENU')]
    ])
  });
});

// 2. ጥያቄዎችን ለተጠቃሚው የሚልክ ረዳት ፋንክሽን (Helper Function)
function sendQuestion(ctx, deptKey, qIndex, isEdit = true) {
  const questions = ALL_QUESTIONS[deptKey];
  const qObj = questions[qIndex];

  const text = `📚 *${DEPARTMENTS_BLUEPRINT[deptKey].name}* (ጥያቄ ${qIndex + 1}/5)

❓ *${qObj.q}*

${qObj.options.join('\n')}`;

  const keyboard = Markup.inlineKeyboard([
    [
      Markup.button.callback('A', `ANS_${deptKey}_${qIndex}_A`),
      Markup.button.callback('B', `ANS_${deptKey}_${qIndex}_B`),
      Markup.button.callback('C', `ANS_${deptKey}_${qIndex}_C`),
      Markup.button.callback('D', `ANS_${deptKey}_${qIndex}_D`)
    ],
    [Markup.button.callback('🔙 ዲፓርትመንት ቀይር', 'MAIN_MENU')]
  ]);

  if (isEdit) {
    ctx.editMessageText(text, { parse_mode: 'Markdown', ...keyboard });
  } else {
    ctx.replyWithMarkdown(text, keyboard);
  }
}

// 3. ፈተናውን መጀመር (Start Quiz Button)
bot.action(/^START_QUIZ_(.+)$/, (ctx) => {
  ctx.answerCbQuery();
  const deptKey = ctx.match[1];
  const user = getUser(ctx.from.id);

  // ተጠቃሚው ቀድሞ 5 ነፃ ጥያቄዎችን ጨርሶ ከሆነ እና ካልከፈለ ክፍያ መጠየቅ
  if (user.freeAnsweredCount >= 5 && !user.isPaid) {
    return showPaywall(ctx);
  }

  resetUserQuiz(ctx.from.id, deptKey);
  sendQuestion(ctx, deptKey, 0, true);
});

// 4. ተጠቃሚው መልስ (A, B, C, D) ሲመርጥ የሚሰራ ሎጂክ
bot.action(/^ANS_([a-z_]+)_(\d+)_([A-D])$/, (ctx) => {
  ctx.answerCbQuery();
  const deptKey = ctx.match[1];
  const qIndex = parseInt(ctx.match[2]);
  const selectedOption = ctx.match[3];

  const user = getUser(ctx.from.id);
  const qObj = ALL_QUESTIONS[deptKey][qIndex];
  const isCorrect = selectedOption === qObj.answer;

  if (isCorrect) user.score += 1;
  user.freeAnsweredCount += 1;

  const feedbackHeader = isCorrect
    ? `✅ *ትክክል ነዎት! (መልሱ: ${qObj.answer})*`
    : `❌ *ስህተት ነው!* የእርስዎ ምርጫ: ${selectedOption} | ትክክለኛው መልስ: *${qObj.answer}*`;

  const responseText = `${feedbackHeader}

${qObj.note}

📊 የአሁኑ ውጤትዎ: *${user.score} / ${qIndex + 1}*`;

  // የሚቀጥለው በተን (ቀጣይ ጥያቄ ወይም ወደ ክፍያ መግቢያ)
  const nextIndex = qIndex + 1;
  let nextButton;

  if (nextIndex < 5) {
    nextButton = [Markup.button.callback('➡️ ቀጣይ ጥያቄ', `NEXT_Q_${deptKey}_${nextIndex}`)];
  } else {
    nextButton = [Markup.button.callback('🔓 ተጨማሪ ጥያቄዎችን እና VIP ክፈት', 'TRIGGER_PAYWALL')];
  }

  ctx.editMessageText(responseText, {
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      nextButton,
      [Markup.button.callback('🔙 ወደ ዋናው ማውጫ', 'MAIN_MENU')]
    ])
  });
});

// 5. ወደ ቀጣዩ ጥያቄ ማለፊያ
bot.action(/^NEXT_Q_([a-z_]+)_(\d+)$/, (ctx) => {
  ctx.answerCbQuery();
  const deptKey = ctx.match[1];
  const nextIndex = parseInt(ctx.match[2]);
  sendQuestion(ctx, deptKey, nextIndex, true);
});

console.log('✅ Part 7 Loaded: Blueprint Viewer & Quiz Engine Ready.');

// ==========================================
// PART 8: PAYWALL & PAYMENT VERIFICATION
// ==========================================

// 1. የክፍያ መጠየቂያ ገጽ (Paywall Screen)
function showPaywall(ctx) {
  const user = getUser(ctx.from.id);

  // ተጠቃሚው ቀድሞ ከፍሎ ከሆነ
  if (user.isPaid) {
    return ctx.replyWithMarkdown(
      '🌟 *እርስዎ ቀድሞ የVIP አባል ነዎት!* ሁሉንም ጥያቄዎች እና AI Health Tutor ያለገደብ መጠቀም ይችላሉ።',
      Markup.inlineKeyboard([[Markup.button.callback('🔙 ወደ ዋናው ማውጫ', 'MAIN_MENU')]])
    );
  }

  const payMsg = `🔒 *የ5 ነፃ ጥያቄዎች ሙከራዎን ጨርሰዋል!*

ሙሉ የExit Exam ጥያቄዎችን (ከነ Short Note ማብራሪያቸው) እና ያልተገደበ **AI Health Tutor** ለማግኘት የVIP አባል ይሁኑ።

💰 *የክፍያ መጠን:* **${PAYMENT_INFO.price}** (ለአንድ ጊዜ ብቻ)

🏦 *የመክፈያ አማራጮች:*
• **Telebirr:** \`${PAYMENT_INFO.telebirr}\`
• **CBE (ንግድ ባንክ):** \`${PAYMENT_INFO.cbe}\`

📌 *ክፍያውን ከፈጸሙ በኋላ ከታች ያለውን "📤 ደረሰኝ ላክ" የሚለውን በተን በመንካት የክፍያውን Screenshot ወይም Transaction ID ይላኩ።*`;

  const buttons = Markup.inlineKeyboard([
    [Markup.button.callback('📤 ደረሰኝ ላክ (Send Receipt)', 'UPLOAD_RECEIPT')],
    [Markup.button.callback('🔙 ወደ ዋናው ማውጫ', 'MAIN_MENU')]
  ]);

  if (ctx.updateType === 'callback_query') {
    return ctx.editMessageText(payMsg, { parse_mode: 'Markdown', ...buttons });
  } else {
    return ctx.replyWithMarkdown(payMsg, buttons);
  }
}

// ከ5ኛው ጥያቄ በኋላ ወይም ከዋናው ሜኑ የክፍያ በተን ሲነካ
bot.action(['TRIGGER_PAYWALL', 'SHOW_PAYMENT'], (ctx) => {
  ctx.answerCbQuery();
  showPaywall(ctx);
});

// 2. ተጠቃሚው ደረሰኝ ለመላክ ሲዘጋጅ
bot.action('UPLOAD_RECEIPT', (ctx) => {
  ctx.answerCbQuery();
  const user = getUser(ctx.from.id);
  user.awaitingReceipt = true;

  ctx.replyWithMarkdown(
    '📸 *እባክዎ የክፍያውን Screenshot (ፎቶ) ወይም የTransaction መልዕክት (SMS) አሁን ይላኩ፦*'
  );
});

// 3. ተጠቃሚው ፎቶ (Screenshot) ሲልክ ለAdmin ማስተላለፍ
bot.on('photo', async (ctx) => {
  const user = getUser(ctx.from.id);
  if (!user.awaitingReceipt) return;

  user.awaitingReceipt = false;
  const photoId = ctx.message.photo[ctx.message.photo.length - 1].file_id;
  const userName = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;

  await ctx.reply('✅ *ደረሰኝዎ ለአስተዳዳሪው ተልኳል!* ማረጋገጫ እንደተሰጠ ወዲያውኑ መልዕክት ይደርስዎታል።', {
    parse_mode: 'Markdown'
  });

  // ለእርስዎ (Admin) የማረጋገጫ በተን መላክ
  await bot.telegram.sendPhoto(ADMIN_ID, photoId, {
    caption: `🔔 *አዲስ የክፍያ ጥያቄ (250 ETB)*\n👤 ተጠቃሚ: ${userName}\n🆔 User ID: \`${ctx.from.id}\``,
    parse_mode: 'Markdown',
    ...Markup.inlineKeyboard([
      [
        Markup.button.callback('✅ አጽድቅ (Approve)', `APPROVE_${ctx.from.id}`),
        Markup.button.callback('❌ ውድቅ አድርግ (Reject)', `REJECT_${ctx.from.id}`)
      ]
    ])
  });
});

// 4. Admin ክፍያውን ሲያጸድቅ (Approve) ወይም ውድቅ ሲያደርግ (Reject)
bot.action(/^APPROVE_(\d+)$/, async (ctx) => {
  ctx.answerCbQuery('Approved!');
  const targetUserId = parseInt(ctx.match[1]);
  const targetUser = getUser(targetUserId);
  targetUser.isPaid = true;

  await ctx.editMessageCaption('✅ *ክፍያው ጸድቋል (VIP Activated)!*', { parse_mode: 'Markdown' });
  await bot.telegram.sendMessage(
    targetUserId,
    '🎉 *እንኳን ደስ አለዎት! ክፍያዎ ተረጋግጧል።*\n\nአሁን ሁሉንም ጥያቄዎች እና **AI Health Tutor** ያለገደብ መጠቀም ይችላሉ!',
    { parse_mode: 'Markdown', ...getDepartmentsKeyboard() }
  );
});

bot.action(/^REJECT_(\d+)$/, async (ctx) => {
  ctx.answerCbQuery('Rejected!');
  const targetUserId = parseInt(ctx.match[1]);

  await ctx.editMessageCaption('❌ *ክፍያው ውድቅ ተደርጓል።*', { parse_mode: 'Markdown' });
  await bot.telegram.sendMessage(
    targetUserId,
    '⚠️ *የላኩት የክፍያ ደረሰኝ ትክክል አይደለም ወይም አልተረጋገጠም።* እባክዎ ትክክለኛውን ደረሰኝ እንደገና ይላኩ።',
    { parse_mode: 'Markdown' }
  );
});

console.log('✅ Part 8 Loaded: Paywall & Payment Verification Ready.');

// ==========================================
// PART 9: AI HEALTH TUTOR & BOT LAUNCH
// ==========================================

// ተጠቃሚው ማንኛውንም የጽሑፍ መልዕክት ሲልክ (የክፍያ SMS ወይም የጤና ጥያቄ)
bot.on('text', async (ctx) => {
  const user = getUser(ctx.from.id);
  const text = ctx.message.text.trim();

  // 1. ተጠቃሚው የክፍያ Transaction SMS እየላከ ከሆነ
  if (user.awaitingReceipt) {
    user.awaitingReceipt = false;
    const userName = ctx.from.username ? `@${ctx.from.username}` : ctx.from.first_name;

    await ctx.reply('✅ *የክፍያ መረጃዎ ለአስተዳዳሪው ተልኳል!* ማረጋገጫ እንደተሰጠ ወዲያውኑ መልዕክት ይደርስዎታል።', {
      parse_mode: 'Markdown'
    });

    await bot.telegram.sendMessage(
      ADMIN_ID,
      `🔔 *አዲስ የክፍያ መልዕክት (250 ETB)*\n👤 ተጠቃሚ: ${userName}\n🆔 User ID: \`${ctx.from.id}\`\n\n📄 *መልዕክት:*\n${text}`,
      {
        parse_mode: 'Markdown',
        ...Markup.inlineKeyboard([
          [
            Markup.button.callback('✅ አጽድቅ (Approve)', `APPROVE_${ctx.from.id}`),
            Markup.button.callback('❌ ውድቅ አድርግ (Reject)', `REJECT_${ctx.from.id}`)
          ]
        ])
      }
    );
    return;
  }

  // 2. ማንኛውንም የጤና ጥያቄ በ AI መመለስ (AI Health Tutor)
  await ctx.sendChatAction('typing');

  try {
    const prompt = `You are an expert Ethiopian Health Exit Exam Tutor for Medical Laboratory, Nursing, Pharmacy, Midwifery, Public Health (HO), Medicine, Anesthesia, and Optometry students.
Answer the following health question clearly, accurately, and concisely. If the user writes in Amharic, respond in Amharic (using standard English medical terms where appropriate). If in English, respond in English. Include a brief high-yield "Short Note" at the end for Exit Exam preparation.

Student's Question: ${text}`;

    const result = await aiModel.generateContent(prompt);
    const aiResponse = result.response.text();

    await ctx.reply(aiResponse, {
      ...Markup.inlineKeyboard([[Markup.button.callback('📚 ዋና ማውጫ (Departments)', 'MAIN_MENU')]])
    });
  } catch (error) {
    console.error('AI Error:', error);
    await ctx.reply('⚠️ ይቅርታ፣ ጥያቄውን በማስተናገድ ላይ ጊዜያዊ ችግር አጋጥሟል። እባክዎ ትንሽ ቆይተው እንደገና ይሞክሩ።');
  }
});

// Express Health Check Route (ለ Render / Railway Hosting)
app.get('/', (req, res) => {
  res.send('🚀 Project-9 Health Exit Exam & AI Bot is Running!');
});

// ቦቱን እና ሰርቨሩን ማስነሳት (Start Server & Bot)
app.listen(PORT, () => {
  console.log(`🌐 Server running on port ${PORT}`);
});

bot.launch()
  .then(() => console.log('🎉 Project-9 Health Exit Exam Bot is LIVE!'))
  .catch((err) => console.error('❌ Bot Launch Error:', err));

// Graceful Stop
process.once('SIGINT', () => bot.stop('SIGINT'));
process.once('SIGTERM', () => bot.stop('SIGTERM'));
