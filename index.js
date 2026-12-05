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
