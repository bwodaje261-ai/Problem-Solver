
// ==========================================
// 1. መሰረታዊ መረጃዎች (Cloudflare Workers + AI COC Quiz)
// ==========================================
const BOT_TOKEN = '9293021465:AAG7_79XLq-Y9dvLfTOh_mQu_6FI1jszhvU;
const GEMINI_API_KEY = 'YOUR_GEMINI_API_KEY'; // ከ https://google.com በነፃ የሚገኝ
const ADMIN_ID = 7508290815;
const OCR_API_KEY = 'helloworld';

const PAYMENT_INFO = 💳 **የክፍያ አማራጮች (ለተማሪዎች - በወር 250 ብር)**

በወር **250 ብር** ብቻ በመክፈል የመረጡትን ዲፓርትመንት ሙሉ COC Blueprint እና Short Notes ማግኘት ይችላሉ።

1️⃣ **ቴሌብር (Telebirr):** \0939772943\ / \0907075069\
2️⃣ **ንግድ ባንክ (CBE):** \1000220905784\
3️⃣ **አቢሲኒያ ባንክ (BOA):** \150033519\

📌 **ማሳሰቢያ፡** ክፍያውን (250 ብር) ከፈጸሙ በኋላ የከፈሉበትን **ትክክለኛ ደረሰኝ (Screenshot)** ብቻ ይላኩ። ሲስተሙ የደረሰኙን ቁጥር አረጋግጦ ሙሉ ፋይሉን ወዲያውኑ ይልክልዎታል።;

// ==========================================
// 2. የዲፓርትመንቶች እና የቴሌግራም File ID ዝርዝር
// ==========================================
const DEPARTMENTS = {
  medicine: { name: '🩺 Medicine', topic: 'Clinical Medicine and Surgery', file_id: 'BQACAgQAAxkBAAIB...' },
  pharmacy: { name: '💊 Pharmacy', topic: 'Pharmacology, Pharmacotherapy, and Pharmaceutical Care', file_id: 'BQACAgQAAxkBAAIB...' },
  nursing: { name: '💉 Nursing', topic: 'Medical-Surgical, Pediatric, and Comprehensive Nursing', file_id: 'BQACAgQAAxkBAAIB...' },
  med_lab: { name: '🔬 Medical Laboratory', topic: 'Clinical Chemistry, Hematology, Microbiology, and Parasitology', file_id: 'BQACAgQAAxkBAAIB...' },
  public_health: { name: '🏥 Public Health', topic: 'Epidemiology, Biostatistics, and Public Health Officer practice', file_id: 'BQACAgQAAxkBAAIB...' },
  midwifery: { name: '👶 Midwifery', topic: 'Obstetrics, Gynecology, Antenatal, and Neonatal Care', file_id: 'BQACAgQAAxkBAAIB...' },
  env_health: { name: '🌿 Environmental Health', topic: 'Water Sanitation, Hygiene, Occupational Health, and Food Safety', file_id: 'BQACAgQAAxkBAAIB...' },
  anesthesia: { name: '😷 Anesthesia', topic: 'Clinical Anesthesia, Perioperative Care, Airway Management, and Pain Control', file_id: 'BQACAgQAAxkBAAIB...' }
};
