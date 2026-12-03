// ⚠️ እዚህ ጋር የቴሌግራም ቦት ቶክን እና የ Gemini API Key አስገባ (ወይም Cloudflare Settings -> Variables ላይ አስገባ)
const BOT_TOKEN = "YOUR_TELEGRAM_BOT_TOKEN";
const GEMINI_API_KEY = "YOUR_GEMINI_API_KEY";

const ACCESS_CODE = "HEALTH2026"; // እኔ የማውቀው ሚስጥራዊ ኮድ
const userSessions = {}; // የተጠቃሚዎችን ሁኔታ መያዣ

const PAYMENT_MESSAGE = 🔒 <b>ነፃ የመለማመጃ 10 ጥያቄዎችን ጨርሰዋል!</b>

ሙሉውን የ9ኙን የጤና ዲፓርትመንቶች <b>Past COC &amp; Exit Exam</b> ጥያቄዎች ከነሙሉ 4 ምርጫ ዝርዝር ማብራሪያው (Detailed Rationale)፣ የፈተና Blueprint Note እና ያልተገደበ (Unlimited) ልምምድ ለማግኘት <b>250 ብር</b> ብቻ ይክፈሉ።

💳 <b>የመክፈያ አማራጮች፦</b>
1️⃣ <b>Telebirr:</b> <code>0939772943</code>
2️⃣ <b>Telebirr:</b> <code>0907075069</code>
3️⃣ <b>CBE (ንግድ ባንክ):</b> <code>1000220905784</code>

📩 ከከፈሉ በኋላ ደረሰኙን (Screenshot) ይላኩልን። ወዲያውኑ <b>Access Code</b> እንልክልዎታለን።
🔑 ኮዱን ሲያገኙ እዚህ ጋር ይጻፉት (ለምሳሌ፦ <code>HEALTH2026</code>)።;

const DEPARTMENTS = [
  "1️⃣ Medicine (ሜዲስን / ህክምና)",
  "2️⃣ Pharmacy (ፋርማሲ)",
  "3️⃣ Nursing (ነርሲንግ)",
  "4️⃣ Midwifery (ሚድዋይፈሪ)",
  "5️⃣ Public Health / HO (ጤና መኮንን)",
  "6️⃣ Medical Laboratory (ላቦራቶሪ)",
  "7️⃣ Anesthesia (አኔስቴዥያ)",
  "8️⃣ Dental Medicine (የጥርስ ህክምና)",
  "9️⃣ Environmental Health (አካባቢ ጤና)"
];

const EXAM_NOTES = {
  "1": "📚 <b>Medicine COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Internal Medicine (30%), Surgery (25%), Pediatrics (20%), OBGYN (15%), Public Health (10%).\n• <b>የፈተና ትኩረት፦</b> ድንገተኛ ህክምና (Emergency Management)፣ በሽታን በምልክትና በላቦራቶሪ መለየት (Differential Diagnosis) እና የመጀመሪያ ደረጃ መድኃኒቶች (First-line Drugs)።\n• <b>ወሳኝ ነጥብ፦</b> ሁልጊዜ ABC (Airway, Breathing, Circulation) ቅድሚያ ይሰጣል።",
  "2": "📚 <b>Pharmacy COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Pharmacology &amp; Therapeutics (35%), Pharmaceutics (20%), Clinical Pharmacy (20%), Medicinal Chemistry (15%), Regulatory (10%).\n• <b>የፈተና ትኩረት፦</b> የመድኃኒቶች አሰራር (MOA)፣ ከባድ የጎንዮሽ ጉዳቶች (Adverse Drug Reactions)፣ በእርግዝና ወቅት የሚከለከሉ መድኃኒቶች (Contraindications) እና Drug Interactions።",
  "3": "📚 <b>Nursing COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Medical-Surgical Nursing (35%), Maternal &amp; Child Health (25%), Pediatrics (15%), Leadership &amp; Ethics (15%), Psychiatry (10%).\n• <b>የፈተና ትኩረት፦</b> Nursing Process (Assessment ቅድሚያ ይወስዳል)፣ የነርሲንግ እንክብካቤ ቅደም ተከተል (Priority Nursing Intervention) እና Infection Prevention።",
  "4": "📚 <b>Midwifery COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Intrapartum/Labor Management (35%), Gynecology &amp; Family Planning (25%), Antenatal Care (20%), Neonatal Care (20%).\n• <b>የፈተና ትኩረት፦</b> Partograph አሞላልና ትርጉም፣ PPH (ከወሊድ በኋላ ደም መፍሰስ) መከላከል (AMTSL)፣ Preeclampsia/Eclampsia (MgSO4) እና Neonatal Resuscitation።",
  "5": "📚 <b>Public Health (HO) COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Internal Medicine &amp; Pediatrics (30%), Epidemiology &amp; Biostatistics (25%), Health Management &amp; Nutrition (25%), Surgery &amp; OBGYN (20%).\n• <b>የፈተና ትኩረት፦</b> በጤና ጣቢያ ደረጃ የሚሰጡ የህክምና መመሪያዎች (IMNCI, TB/HIV Guidelines)፣ የወረርሽኝ ምርመራ (Outbreak Investigation) እና የስታቲስቲክስ ስሌቶች።",
  "6": "📚 <b>Medical Laboratory COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Hematology (25%), Clinical Chemistry (25%), Medical Microbiology (25%), Parasitology &amp; Urinalysis (15%), Blood Bank (10%).\n• <b>የፈተና ትኩረት፦</b> Quality Assurance (Pre-analytical, Analytical, Post-analytical)፣ ትክክለኛ የናሙና መያዣ ቱቦዎች (Anticoagulants) እና የባክቴሪያ መለያ ቴስቶች (Gram stain, Culture)።",
  "7": "📚 <b>Anesthesia COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Clinical Anesthesia &amp; Airway (35%), Anesthesia Pharmacology (25%), Regional Anesthesia (20%), Critical Care &amp; Pain (20%).\n• <b>የፈተና ትኩረት፦</b> ASA Physical Status Classification፣ የመተንፈሻ ቧንቧ መዘጋት (Difficult Airway/Intubation)፣ Spinal Anesthesia ችግሮች እና የመድኃኒት መጠን ስሌት።",
  "8": "📚 <b>Dental Medicine COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Oral &amp; Maxillofacial Surgery (25%), Conservative Dentistry &amp; Endodontics (25%), Periodontology (20%), Prosthodontics (20%), Oral Pathology (10%).\n• <b>የፈተና ትኩረት፦</b> የጥርስ ነርቭ ማደንዘዣ ዘዴዎች (Nerve Blocks)፣ Dental Caries &amp; Pulpitis ህክምና እና የጥርስ መንቀል ጥንቃቄዎች።",
  "9": "📚 <b>Environmental Health COC &amp; Exit Exam Blueprint:</b>\n• <b>ዋና ዋና ኮርሶች፦</b> Water Supply &amp; Sanitation (30%), Food Hygiene &amp; Safety (25%), Waste Management (20%), Occupational Health (15%), Vector Control (10%).\n• <b>የፈተና ትኩረት፦</b> የመጠጥ ውሃ ማጣሪያና ክሎሪን መጠን (Residual Chlorine)፣ የምግብ መመረዝ መንስኤዎች (HACCP) እና የጤና ተቋማት ቆሻሻ አወጋገድ።"
};

const FREE_QUESTIONS = [
  {
    q: "1. [Past COC Exam] A 28-year-old woman arrives at the emergency department with severe dyspnea, wheezing, and hypotension immediately after receiving IV ceftriaxone. What is the priority first-line medication?",
    options: ["A. Hydrocortisone IV", "B. Epinephrine (Adrenaline) IM", "C. Diphenhydramine IV", "D. Salbutamol nebulization"],
    ans: "B",
    exp: "❌ <b>A (Hydrocortisone IV):</b> ስህተት ነው! Corticosteroid ስለሆነ እብጠትን ለመቀነስ ሰዓታት ይወስድበታል፤ ለድንገተኛ ህይወት አድን የመጀመሪያ እርዳታ አይሆንም።\n✅ <b>B (Epinephrine IM):</b> ትክክል ነው! Alpha እና Beta receptors በማነቃቃት የደም ግፊት መውደቅን፣ የጉሮሮ እብጠትን እና የመተንፈሻ ቧንቧ መጥበብን ወዲያውኑ ያስተካክላል።\n❌ <b>C (Diphenhydramine IV):</b> ስህተት ነው! Antihistamine ስለሆነ የቆዳ ማሳከክንና ሽፍታን (Urticaria) እንጂ ድንገተኛ የደም ግፊት መውደቅን (Shock) አያድንም።\n❌ <b>D (Salbutamol nebulization):</b> ስህተት ነው! የሳንባ ቧንቧን ቢከፍትም የልብ እና የደም ስር መስፋፋት (Vasodilation) ችግሩን አይመልስም።"
  },
  {
    q: "2. [Past COC Exam] A pregnant mother at 35 weeks of gestation presents with BP 165/115 mmHg, severe headache, and +3 proteinuria. Which drug is indicated to prevent eclamptic seizures?",
    options: ["A. Diazepam", "B. Phenytoin", "C. Magnesium Sulfate", "D. Nifedipine"],
    ans: "C",
    exp: "❌ <b>A (Diazepam):</b> ስህተት ነው! እናትና ጽንሱ ላይ ከፍተኛ የመተንፈስ ችግር (Respiratory depression) ስለሚያስከትል የመጀመሪያ ምርጫ አይደለም።\n❌ <b>B (Phenytoin):</b> ስህተት ነው! ለሌሎች የሚጥል በሽታዎች እንጂ ለ Eclampsia መከላከያ ውጤታማነቱ ዝቅተኛ ነው።\n✅ <b>C (Magnesium Sulfate):</b> ትክክል ነው! በእርግዝና ወቅት የሚመጣን የሚጥል በሽታ (Eclampsia) ለመከላከልና ለማከም ብቸኛው ተመራጭ መድኃኒት ነው።\n❌ <b>D (Nifedipine):</b> ስህተት ነው! የደም ግፊትን ለመቀነስ (Antihypertensive) የሚሰጥ እንጂ ማንቀጥቀጥን (Seizure) አይከላከልም።"
  },
  {
    q: "3. [Past COC Exam] Which immunoglobulin crosses the placenta to provide passive immunity to the newborn during the first months of life?",
    options: ["A. IgA", "B. IgM", "C. IgG", "D. IgE"],
    ans: "C",
    exp: "❌ <b>A (IgA):</b> ስህተት ነው! በጡት ወተት፣ በምራቅ እና በእንባ ውስጥ የሚገኝ ሲሆን Placenta ማለፍ አይችልም።\n❌ <b>B (IgM):</b> ስህተት ነው! መጠኑ ትልቅ (Pentamer) ስለሆነ የእንግዴ ልጅን (Placenta) ማለፍ አይችልም፤ አዲስ ኢንፌክሽንን ያሳያል።\n✅ <b>C (IgG):</b> ትክክል ነው! መጠኑ አነስተኛ (Monomer) ስለሆነ Placenta አልፎ ወደ ጽንሱ የሚገባ ብቸኛው አንቲቦዲ ነው።\n❌ <b>D (IgE):</b> ስህተት ነው! ለአለርጂ (Hypersensitivity) እና ለጥገኛ ትላትል መከላከያ የሚያገለግል ነው።"
  },
  {
    q: "4. [Past COC Exam] A diabetic patient is found unconscious and sweating profusely. Capillary blood glucose is 42 mg/dL. What is the immediate intervention?",
    options: ["A. Administer Regular Insulin IV", "B. Administer 40% Dextrose IV", "C. Give Oral Glucose Juice", "D. Start Normal Saline drip only"],
    ans: "B",
    exp: "❌ <b>A (Regular Insulin IV):</b> ስህተት ነው! ኢንሱሊን የደም ስኳርን የበለጠ በመቀነስ ታማሚውን ለአንጎል ሞት ይዳርጋል።\n✅ <b>B (40% Dextrose IV):</b> ትክክል ነው! ታማሚው ራሱን ስለሳተ (Unconscious) በደም ስር ፈጣን ስኳር መስጠት ያስፈልጋል።\n❌ <b>C (Oral Glucose Juice):</b> ስህተት ነው! ራሱን የሳተ ሰው በአፍ ፈሳሽ መስጠት ወደ ሳንባ እንዲገባ (Aspiration Pneumonia) ያደርጋል።\n❌ <b>D (Normal Saline drip only):</b> ስህተት ነው! ጨውና ውሃ ብቻ ስለሆነ የወረደውን የስኳር መጠን (Hypoglycemia) አያስተካክልም።"
  },
  {
    q: "5. [Past COC Exam] Which laboratory specimen tube containing EDTA is specifically used for Complete Blood Count (CBC)?",
    options: ["A. Light Blue Top", "B. Lavender/Purple Top", "C. Green Top", "D. Red Top"],
    ans: "B",
    exp: "❌ <b>A (Light Blue Top):</b> ስህተት ነው! Sodium Citrate ያለው ሲሆን ለደም መርጋት ምርመራ (Coagulation: PT/INR, aPTT) ይውላል።\n✅ <b>B (Lavender/Purple Top):</b> ትክክል ነው! EDTA ስላለው ካልሲየምን በማሰር የደም ሴሎችን ቅርጽ ሳይቀይር መርጋትን ይከላከላል።\n❌ <b>C (Green Top):</b> ስህተት ነው! Heparin ያለው ሲሆን ለ Clinical Chemistry እና Electrolyte ምርመራ ይውላል።\n❌ <b>D (Red Top):</b> ስህተት ነው! ምንም Anticoagulant የሌለው ሲሆን ለ Serology እና ለአንዳንድ Chemistry ምርመራዎች ይውላል።"
  },

  {
    q: "6. [Past COC Exam] A chronic alcoholic patient presents with confusion, ataxia, and ophthalmoplegia (Wernicke's encephalopathy). Which vitamin must be given BEFORE glucose?",
    options: ["A. Vitamin B1 (Thiamine)", "B. Vitamin B6 (Pyridoxine)", "C. Vitamin B12 (Cobalamin)", "D. Vitamin K"],
    ans: "A",
    exp: "✅ <b>A (Vitamin B1 - Thiamine):</b> ትክክል ነው! የ Thiamine እጥረት የአንጎል ጉዳት ስለሚያመጣ ግሉኮስ ከመሰጠቱ በፊት መሰጠት አለበት።\n❌ <b>B (Vitamin B6):</b> ስህተት ነው! በ Isoniazid (የቲቢ መድኃኒት) የሚመጣን የነርቭ ጉዳት (Peripheral Neuropathy) ለመከላከል ይሰጣል።\n❌ <b>C (Vitamin B12):</b> ስህተት ነው! ለ Megaloblastic Anemia እና ለነርቭ ጤንነት የሚውል ቫይታሚን ነው።\n❌ <b>D (Vitamin K):</b> ስህተት ነው! በጉበት ውስጥ የደም መርጋት ንጥረ ነገሮችን (Clotting factors) ለማምረት ያገለግላል።"
  },
  {
    q: "7. [Past COC Exam] Which drug is contraindicated in pregnant women due to the risk of fetal tooth discoloration and bone growth inhibition?",
    options: ["A. Amoxicillin", "B. Tetracycline", "C. Erythromycin", "D. Cephalexin"],
    ans: "B",
    exp: "❌ <b>A (Amoxicillin):</b> ስህተት ነው! Penicillin ምድብ ስለሆነ በእርግዝና ወቅት ደህንነቱ የተረጋገጠ (Safe) አንቲባዮቲክ ነው።\n✅ <b>B (Tetracycline):</b> ትክክል ነው! ከካልሲየም ጋር በመጣበቅ በጽንሱ አጥንት እድገት እና ጥርስ ቀለም (Permanent yellow-brown discoloration) ላይ ጉዳት ያስከትላል።\n❌ <b>C (Erythromycin):</b> ስህተት ነው! ለነፍሰ ጡር እናቶች የሚፈቀድ Macrolide አንቲባዮቲክ ነው።\n❌ <b>D (Cephalexin):</b> ስህተት ነው! በእርግዝና ጊዜ ጉዳት የሌለው (Pregnancy Category B) መድኃኒት ነው።"
  },
  {
    q: "8. [Past COC Exam] In epidemiology, the proportion of existing cases (both old and new) of a disease in a population at a given point in time is:",
    options: ["A. Incidence", "B. Prevalence", "C. Attack Rate", "D. Case Fatality Rate"],
    ans: "B",
    exp: "❌ <b>A (Incidence):</b> ስህተት ነው! በተወሰነ ጊዜ ውስጥ የተከሰቱ አዳዲስ (New cases) ታማሚዎችን ብቻ ይለካል።\n✅ <b>B (Prevalence):</b> ትክክል ነው! በአንድ ወቅት ያሉ አሮጌም ሆነ አዲስ ታማሚዎችን (Total existing cases) በሙሉ ይለካል።\n❌ <b>C (Attack Rate):</b> ስህተት ነው! በድንገተኛ ወረርሽኝ (Outbreak) ጊዜ ለበሽታው ተጋላጭ ከሆኑት ውስጥ የታመሙትን መቶኛ ይለካል።\n❌ <b>D (Case Fatality Rate):</b> ስህተት ነው! በበሽታው ከተያዙት ሰዎች ውስጥ የሞቱትን መቶኛ (Severity) ይለካል።"
  },
  {
    q: "9. [Past COC Exam] A postoperative patient suddenly develops shortness of breath, pleuritic chest pain, and tachycardia. Which complication should be suspected first?",
    options: ["A. Wound Dehiscence", "B. Pulmonary Embolism", "C. Atelectasis", "D. Paralytic Ileus"],
    ans: "B",
    exp: "❌ <b>A (Wound Dehiscence):</b> ስህተት ነው! የቀዶ ጥገናው ስፌት መከፈት ሲሆን ድንገተኛ የደረት ህመም እና የትንፋሽ እጥረት አያመጣም።\n✅ <b>B (Pulmonary Embolism):</b> ትክክል ነው! ከቀዶ ጥገና በኋላ በእግር ስር የረጋ ደም (DVT) ወደ ሳንባ ሲሄድ ድንገተኛ የትንፋሽ እጥረት፣ የደረት ህመምና የልብ ምት መፍጠን ያመጣል።\n❌ <b>C (Atelectasis):</b> ስህተት ነው! በመጀመሪያዎቹ 24-48 ሰዓታት ትኩሳት እና ቀስ በቀስ የሚመጣ የትንፋሽ ማጠር ያሳያል።\n❌ <b>D (Paralytic Ileus):</b> ስህተት ነው! የአንጀት እንቅስቃሴ መቆም፣ የሆድ መነፋት እና ማስመለስ ምልክት ነው።"
  },
  {
    q: "10. [Past COC Exam] What is the recommended free residual chlorine level in drinking water to ensure safe disinfection at the point of use?",
    options: ["A. 0.2 - 0.5 mg/L", "B. 2.0 - 5.0 mg/L", "C. 10 - 15 mg/L", "D. 0.01 - 0.05 mg/L"],
    ans: "A",
    exp: "✅ <b>A (0.2 - 0.5 mg/L):</b> ትክክል ነው! ጀርሞችን ለመግደል በቂ ሲሆን ለሰው ጤና ምንም ጉዳት የሌለው (WHO Standard) መጠን ነው።\n❌ <b>B (2.0 - 5.0 mg/L):</b> ስህተት ነው! መጠኑ ከፍተኛ ስለሆነ የውሃውን ጣዕምና ሽታ ያበላሻል፤ ለ Shock chlorination ነው የሚውለው።\n❌ <b>C (10 - 15 mg/L):</b> ስህተት ነው! መርዛማ (Toxic) ስለሆነ ለመጠጥ ውሃ አይሆንም።\n❌ <b>D (0.01 - 0.05 mg/L):</b> ስህተት ነው! በጣም አነስተኛ ስለሆነ በውሃ ውስጥ ያሉ ባክቴሪያዎችን መግደል አይችልም።"
  }
];

async function sendTelegram(token, method, body) {
  const url = https://telegram.org{token}/${method};
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}

async function askGemini(apiKey, promptText) {
  const url = https://googleapis.com{apiKey};
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: promptText }] }]
    })
  });
  const data = await res.json();
  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
}

const MAIN_KEYBOARD = {
  keyboard: [
    [{ text: "📝 ነፃ 10 የመለማመጃ ጥያቄዎች (Free Trial)" }],
    [{ text: "📚 የ9ኙ ዲፓርትመንቶች Note & Unlimited ጥያቄ" }],
    [{ text: "🤖 የጤና ጥያቄ ጠይቅ (Ask AI Tutor)" }],
    [{ text: "🔑 Access Code አስገባ / ክፈል" }]
  ],
  resize_keyboard: true
};

function getUser(id) {
  if (!userSessions[id]) {
    userSessions[id] = {
      isPremium: false,
      freeCompleted: false,
      deptNum: null,
      deptName: null,
      currentQ: null,
      totalAnswered: 0,
      totalCorrect: 0
    };
  }
  return userSessions[id];
}

export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Ethiopia Health COC & Exit Exam Bot is Running Smoothly!", { status: 200 });
    }

    const token = env.BOT_TOKEN || BOT_TOKEN;
    const apiKey = env.GEMINI_API_KEY || GEMINI_API_KEY;
    const update = await request.json();

    if (update.message && update.message.text) {
      const chatId = update.message.chat.id;
      const text = update.message.text.trim();
      const user = getUser(chatId);

      // 1. /start ትዕዛዝ
      if (text === "/start") {
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: 👋 እንኳን ወደ <b>Ethiopia Health COC &amp; Exit Exam Bot</b> በደህና መጡ!\n\n✅ <b>ያለምንም ኮድ</b> 10 ነፃ የቀድሞ COC መለማመጃ ጥያቄዎችን ከነሙሉ 4 ምርጫ ማብራሪያው መስራት ይችላሉ።\n✅ ማንኛውንም የጤና ጥያቄ ቢጠይቁ ቦቱ በቀጥታ ይመልስልዎታል።\n✅ የ9ኙንም ዲፓርትመንቶች ዝርዝር Note እና Unlimited ጥያቄዎች ለማግኘት ከታች ያሉትን አማራጮች ይጠቀሙ።,
          parse_mode: "HTML",
          reply_markup: MAIN_KEYBOARD
        });
        return new Response("OK");
      }

      // 2. Access Code ማረጋገጫ
      if (text.toUpperCase() === ACCESS_CODE) {
        user.isPremium = true;
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: "🎉 <b>እንኳን ደስ አለዎት! Access Code ትክክል ነው!</b>\n\nአሁን የ9ኙንም የጤና ዲፓርትመንቶች Note እና Unlimited የCOC ጥያቄዎችን ከነሙሉ ማብራሪያው መጠቀም ይችላሉ። ከታች ያለውን <b>'📚 የ9ኙ ዲፓርትመንቶች Note &amp; Unlimited ጥያቄ'</b> የሚለውን ይጫኑ።",
          parse_mode: "HTML",
          reply_markup: MAIN_KEYBOARD
        });
        return new Response("OK");
      }

    // 3. ነፃ 10 ጥያቄዎች መጀመሪያ (Stateless: index=0, score=0)
      if (text === "📝 ነፃ 10 የመለማመጃ ጥያቄዎች (Free Trial)") {
        if (user.freeCompleted && !user.isPremium) {
          await sendTelegram(token, "sendMessage", { chat_id: chatId, text: PAYMENT_MESSAGE, parse_mode: "HTML" });
          return new Response("OK");
        }
        const qObj = FREE_QUESTIONS[0];
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: 📝 <b>ነፃ የCOC መለማመጃ ጥያቄ (1/10)</b>\n\n${qObj.q},
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: qObj.options.map(opt => [{ text: opt, callback_data: FREE_0_0_${opt[0]} }])
          }
        });
        return new Response("OK");
      }

      // 4. የ9ኙ ዲፓርትመንቶች ምርጫ
      if (text === "📚 የ9ኙ ዲፓርትመንቶች Note & Unlimited ጥያቄ") {
        if (!user.isPremium) {
          await sendTelegram(token, "sendMessage", { chat_id: chatId, text: PAYMENT_MESSAGE, parse_mode: "HTML" });
          return new Response("OK");
        }
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: "🎓 <b>እባክዎ ዲፓርትመንትዎን ይምረጡ፦</b>",
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: DEPARTMENTS.map((d, idx) => [{ text: d, callback_data: DEPT_${idx + 1} }])
          }
        });
        return new Response("OK");
      }

      // 5. የክፍያ መረጃ እና AI Tutor መመሪያ
      if (text === "🔑 Access Code አስገባ / ክፈል") {
        await sendTelegram(token, "sendMessage", { chat_id: chatId, text: PAYMENT_MESSAGE, parse_mode: "HTML" });
        return new Response("OK");
      }

      if (text === "🤖 የጤና ጥያቄ ጠይቅ (Ask AI Tutor)") {
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: "🩺 <b>ማንኛውንም የጤና ወይም የፈተና ጥያቄ ይጻፉልኝ፣ ወዲያውኑ በዝርዝር እመልስልዎታለሁ፦</b>",
          parse_mode: "HTML"
        });
        return new Response("OK");
      }

      // 6. ማንኛውንም የጤና ጥያቄ ቦቱ እራሱ እንዲመልስ
      await sendTelegram(token, "sendChatAction", { chat_id: chatId, action: "typing" });
      const aiPrompt = You are an expert Ethiopian Health Science & Medical Tutor for COC and Exit Exams. Answer this question clearly, professionally, and accurately (in Amharic or English matching the user's language). Do not use markdown asterisks: "${text}";
      const aiReply = await askGemini(apiKey, aiPrompt);
      await sendTelegram(token, "sendMessage", {
        chat_id: chatId,
        text: aiReply || "⚠️ ይቅርታ፣ መልሱን ማዘጋጀት አልተቻለም። እባክዎ ድጋሚ ይሞክሩ።"
      });
      return new Response("OK");
    }

  if (update.callback_query) {
      const cb = update.callback_query;
      const chatId = cb.message.chat.id;
      const data = cb.data;
      const user = getUser(chatId);

      await sendTelegram(token, "answerCallbackQuery", { callback_query_id: cb.id });

      // ሀ. የነፃ ጥያቄ መልስ ሲመረጥ (Format: FREE_index_score_chosen)
      if (data.startsWith("FREE_")) {
        const parts = data.split("_");
        const qIndex = parseInt(parts[1]);
        let score = parseInt(parts[2]);
        const chosen = parts[3];

        const qObj = FREE_QUESTIONS[qIndex];
        let header = "";

        if (chosen === qObj.ans) {
          score++;
          header = 🎉 <b>ትክክል መልሰዋል!</b> (መልሱ: <b>${qObj.ans}</b>)\n\n;
        } else {
          header = ❌ <b>ስህተት!</b> እርስዎ የመረጡት <b>${chosen}</b> ነው፤ ትክክለኛው መልስ <b>${qObj.ans}</b> ነው።\n\n;
        }

        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: ${header}📖 <b>የሁሉም ምርጫዎች ዝርዝር ማብራሪያ (Rationale):</b>\n${qObj.exp},
          parse_mode: "HTML"
        });

        const nextIndex = qIndex + 1;
        if (nextIndex < 10) {
          const nextQ = FREE_QUESTIONS[nextIndex];
          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: 📝 <b>ነፃ የCOC መለማመጃ ጥያቄ (${nextIndex + 1}/10)</b>\n\n${nextQ.q},
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: nextQ.options.map(opt => [{ text: opt, callback_data: FREE_${nextIndex}_${score}_${opt[0]} }])
            }
          });
        } else {
          user.freeCompleted = true;
          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: 🎯 <b>የነፃ መለማመጃ ውጤትዎ፦ ${score} / 10</b>\n\n${PAYMENT_MESSAGE},
            parse_mode: "HTML"
          });
        }
        return new Response("OK");
      }

      // ለ. ዲፓርትመንት ሲመረጥ
      if (data.startsWith("DEPT_")) {
        if (!user.isPremium) {
          await sendTelegram(token, "sendMessage", { chat_id: chatId, text: PAYMENT_MESSAGE, parse_mode: "HTML" });
          return new Response("OK");
        }
        const deptNum = data.split("_")[1];
        user.deptNum = deptNum;
        user.deptName = DEPARTMENTS[parseInt(deptNum) - 1];

        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: ✅ የተመረጠው ዲፓርትመንት፦ <b>${user.deptName}</b>\n\nምን ማግኘት ይፈልጋሉ?,
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [
              [{ text: "📖 የፈተና አጭር ማስታወሻ (Exam Blueprint)", callback_data: NOTE_${deptNum} }],
              [{ text: "♾️ Past COC & Unlimited ጥያቄ", callback_data: UNLIM_${deptNum} }]
            ]
          }
        });
        return new Response("OK");
      }

      // ሐ. Exam Note ሲጠየቅ
      if (data.startsWith("NOTE_")) {
        if (!user.isPremium) {
          await sendTelegram(token, "sendMessage", { chat_id: chatId, text: PAYMENT_MESSAGE, parse_mode: "HTML" });
          return new Response("OK");
        }
        const deptNum = data.split("_")[1];
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: EXAM_NOTES[deptNum],
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [[{ text: "♾️ ጥያቄ መስራት ጀምር", callback_data: UNLIM_${deptNum} }]]
          }
        });
        return new Response("OK");
      }

// መ. Past COC & Unlimited AI ጥያቄ ማመንጫ
      if (data.startsWith("UNLIM_")) {
        if (!user.isPremium) {
          await sendTelegram(token, "sendMessage", { chat_id: chatId, text: PAYMENT_MESSAGE, parse_mode: "HTML" });
          return new Response("OK");
        }
        const deptNum = data.split("_")[1];
        const deptName = DEPARTMENTS[parseInt(deptNum) - 1];
        user.deptNum = deptNum;
        user.deptName = deptName;

        await sendTelegram(token, "sendMessage", { chat_id: chatId, text: "⏳ ከቀድሞ የCOC ፈተናዎች ጥያቄ በማዘጋጀት ላይ ነው..." });
        try {
          const prompt = Generate 1 authentic Ethiopian Health COC / Exit Exam past paper style clinical multiple-choice question for ${deptName}. 
Return ONLY valid raw JSON with keys:
"question": the clinical scenario question,
"A": option A text,
"B": option B text,
"C": option C text,
"D": option D text,
"answer": only the single correct letter (A, B, C, or D),
"expA": detailed clinical explanation of what option A is and why it is correct or incorrect,
"expB": detailed clinical explanation of what option B is and why it is correct or incorrect,
"expC": detailed clinical explanation of what option C is and why it is correct or incorrect,
"expD": detailed clinical explanation of what option D is and why it is correct or incorrect.
Do not include markdown code blocks or HTML tags inside the JSON values.;

          const raw = await askGemini(apiKey, prompt);
          const cleanJson = raw.replace(/`json|```/g, "").trim();
          const qData = JSON.parse(cleanJson);
          user.currentQ = qData;

          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: `♾️ <b>${deptName} (Past COC Style)</b>\n📊 <b>ውጤትዎ፦</b> ${user.totalCorrect} / ${user.totalAnswered}\n\n❓ ${qData.question}`,
            parse_mode: "HTML",
            reply_markup: {
              inline_keyboard: [
                [{ text: `A. ${qData.A}`, callback_data: `ANS_${deptNum}_A` }],
                [{ text: `B. ${qData.B}`, callback_data: `ANS_${deptNum}_B` }],
                [{ text: `C. ${qData.C}`, callback_data: `ANS_${deptNum}_C` }],
                [{ text: `D. ${qData.D}`, callback_data: `ANS_${deptNum}_D` }]
              ]
            }
          });
        } catch (e) {
          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: "⚠️ ጥያቄውን ማምጣት አልተቻለም። እባክዎ ድጋሚ ይሞክሩ።",
            reply_markup: { inline_keyboard: [[{ text: "🔄 ድጋሚ ሞክር", callback_data: `UNLIM_${deptNum}` }]] }
          });
        }
        return new Response("OK");
      }

      // ሠ. መልስ እርማት እና የአራቱም ምርጫዎች ዝርዝር ማብራሪያ
      if (data.startsWith("ANS_") && user.currentQ) {
        const parts = data.split("_");
        const deptNum = parts[1];
        const chosen = parts[2];
        const qData = user.currentQ;

        user.totalAnswered++;
        if (chosen === qData.answer) user.totalCorrect++;

        const header = chosen === qData.answer
          ? `🎉 <b>ትክክል መልሰዋል!</b> (መልሱ: <b>${qData.answer}</b>)\n\n`
          : `❌ <b>ስህተት!</b> ትክክለኛው መልስ <b>${qData.answer}</b> ነው።\n\n`;

        const markA = qData.answer === "A" ? "✅" : "❌";
        const markB = qData.answer === "B" ? "✅" : "❌";
        const markC = qData.answer === "C" ? "✅" : "❌";
        const markD = qData.answer === "D" ? "✅" : "❌";

        const allExplanations =
          `📖 <b>የሁሉም ምርጫዎች ዝርዝር ማብራሪያ (Detailed Rationale):</b>\n\n` +
          `${markA} <b>A (${qData.A}):</b> ${qData.expA}\n\n` +
          `${markB} <b>B (${qData.B}):</b> ${qData.expB}\n\n` +
          `${markC} <b>C (${qData.C}):</b> ${qData.expC}\n\n` +
          `${markD} <b>D (${qData.D}):</b> ${qData.expD}\n\n` +
          `📊 <b>ጠቅላላ ውጤትዎ፦</b> ${user.totalCorrect} / ${user.totalAnswered}`;

        user.currentQ = null;

await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: header + allExplanations,
          parse_mode: "HTML",
          reply_markup: {
            inline_keyboard: [
              [{ text: "➡️ ቀጣይ የCOC ጥያቄ (Next)", callback_data: UNLIM_${deptNum} }],
              [{ text: "📖 የዚህን ዲፓርትመንት Note እይ", callback_data: NOTE_${deptNum} }]
            ]
          }
        });
        return new Response("OK");
      }
    }

    return new Response("OK", { status: 200 });
  }
};
