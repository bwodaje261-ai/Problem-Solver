// ==========================================
// 1. መሰረታዊ መረጃዎች (Cloudflare Workers + Free Quiz)
// ==========================================
const BOT_TOKEN = '9293021465:AAG7_79XLq-Y9dvLfTOh_mQu_6FI1jszhvU';
const ADMIN_ID = 7508290815;
const OCR_API_KEY = 'helloworld';

const PAYMENT_INFO = 
💳 **የክፍያ አማራጮች (Unlimited Access)**

1️⃣ **ቴሌብር (Telebirr):** \0939772943\ / \0907075069\
2️⃣ **ንግድ ባንክ (CBE):** \1000220905784\
3️⃣ **አቢሲኒያ ባንክ (BOA):** \150033519\

📌 **ማሳሰቢያ፡** ክፍያውን ከፈጸሙ በኋላ የከፈሉበትን **ትክክለኛ ደረሰኝ (Screenshot)** ብቻ ይላኩ። ሲስተሙ የደረሰኙን ቁጥር አረጋግጦ ሙሉ ፋይሉን ወዲያውኑ ይልክልዎታል።
;
// ==========================================
// 2. የዲፓርትመንቶች እና የቴሌግራም File ID ዝርዝር
// ==========================================
const DEPARTMENTS = {
  medicine: { name: '🩺 Medicine', file_id: 'BQACAgQAAxkBAAIB...' },
  pharmacy: { name: '💊 Pharmacy', file_id: 'BQACAgQAAxkBAAIB...' },
  nursing: { name: '💉 Nursing', file_id: 'BQACAgQAAxkBAAIB...' },
  med_lab: { name: '🔬 Medical Laboratory', file_id: 'BQACAgQAAxkBAAIB...' },
  public_health: { name: '🏥 Public Health', file_id: 'BQACAgQAAxkBAAIB...' },
  midwifery: { name: '👶 Midwifery', file_id: 'BQACAgQAAxkBAAIB...' },
  env_health: { name: '🌿 Environmental Health', file_id: 'BQACAgQAAxkBAAIB...' }
};
// ==========================================
// 3. 5 ነፃ የመለማመጃ ጥያቄዎች (ከነሙሉ የስህተት ማብራሪያ)
// ==========================================
const FREE_QUESTIONS = [
  {
    q: '1️⃣ Which anti-tuberculosis drug is primarily associated with red-orange discoloration of urine and tears?',
    options: ['A. Isoniazid', 'B. Rifampicin', 'C. Ethambutol', 'D. Pyrazinamide'],
    correct: 1,
    explanation: ✅ **ትክክለኛው መልስ: B. Rifampicin**
Rifampicin የሰውነት ፈሳሾችን (ሽንት፣ እንባ፣ ላብ) ወደ ቀይ-ብርቱካናማ ቀለም ይቀይራል (ይህ ጉዳት የሌለው የመድኃኒቱ ባህሪ ነው)።

❌ **ሌሎቹ ለምን ስህተት ሆኑ?**
• **A. Isoniazid:** በዋናነት Peripheral neuropathy (የነርቭ መደንዘዝ) እና የጉበት መጎዳት ያስከትላል እንጂ የሽንት ቀለም አይቀይርም።
• **C. Ethambutol:** የአይን እይታ መቀነስ እና ቀለም መለየት አለመቻል (Optic neuritis) ያስከትላል።
• **D. Pyrazinamide:** በደም ውስጥ የ Uric acid መጠን በመጨመር የመገጣጠሚያ ህመም (Gout) እና የጉበት ችግር ያመጣል።
  },
  {
    q: '2️⃣ What is the first-line emergency drug of choice for anaphylactic shock?',
    options: ['A. Hydrocortisone', 'B. Diphenhydramine', 'C. Epinephrine (Adrenaline)', 'D. Salbutamol'],
    correct: 2,
    explanation: ✅ **ትክክለኛው መልስ: C. Epinephrine (Adrenaline)**
Epinephrine በፍጥነት የደም ቧንቧዎችን በማጥበብ የደም ግፊትን ያስተካክላል እንዲሁም የተዘጋ የአየር ቧንቧን ይከፍታል።

❌ **ሌሎቹ ለምን ስህተት ሆኑ?**
• **A. Hydrocortisone:** ስራውን ለመጀመር ሰዓታት ስለሚወስድበት ለድንገተኛ ህይወት አድን (First-line) አይሆንም (ረዳት ብቻ ነው)።
• **B. Diphenhydramine:** ቆዳ ላይ የሚወጣውን ማሳከክ (Urticaria) ብቻ ይቀንሳል እንጂ የወረደ የደም ግፊትን አያነሳም።
• **D. Salbutamol:** የአየር ቧንቧን ብቻ ያሰፋል እንጂ የልብ ምትን እና የደም ግፊትን አያስተካክልም።
  },

