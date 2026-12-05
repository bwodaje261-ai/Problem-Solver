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
{
    q: '3️⃣ Which laboratory indicator is most specific for diagnosing acute myocardial infarction (MI)?',
    options: ['A. Amylase', 'B. Cardiac Troponin I', 'C. Alkaline Phosphatase', 'D. Bilirubin'],
    correct: 1,
    explanation: ✅ **ትክክለኛው መልስ: B. Cardiac Troponin I**
Troponin I በልብ ጡንቻዎች ውስጥ ብቻ የሚገኝ ፕሮቲን ሲሆን የልብ ጡንቻ ሲጎዳ በደም ውስጥ በከፍተኛ ሁኔታ ይጨምራል።

❌ **ሌሎቹ ለምን ስህተት ሆኑ?**
• **A. Amylase:** የቆሽት (Pancreas) ህመም (Acute pancreatitis) መለኪያ ነው።
• **C. Alkaline Phosphatase (ALP):** የጉበት፣ የሀሞት ጠጠር ወይም የአጥንት ችግር መለኪያ ነው።
• **D. Bilirubin:** የጉበት ስራ መዳከም ወይም የቀይ የደም ሴሎች መፈራረስ (Hemolysis) መለኪያ ነው።
  },
  {
    q: '4️⃣ Which epidemiological measure represents the number of NEW cases of a disease in a population over a specified period?',
    options: ['A. Prevalence', 'B. Incidence', 'C. Case Fatality Rate', 'D. Mortality Rate'],
    correct: 1,
    explanation: ✅ **ትክክለኛው መልስ: B. Incidence**
Incidence በተወሰነ ጊዜ ውስጥ በአዲስ መልክ በበሽታው የተያዙ ሰዎችን ብቻ ይለካል።

❌ **ሌሎቹ ለምን ስህተት ሆኑ?**
• **A. Prevalence:** አዲስ የታመሙትንም ሆነ ቀድሞ የነበሩ ነባር ታማሚዎችን በአንድ ላይ ይቆጥራል።
• **C. Case Fatality Rate:** በበሽታው ከተያዙ ሰዎች መካከል የሞቱትን መቶኛ ብቻ ይለካል።
• **D. Mortality Rate:** ከጠቅላላው ህዝብ ውስጥ በሞት የተለዩትን መጠን ይለካል እንጂ አዲስ ታማሚዎችን አይለካም።
  },
  {
    q: '5️⃣ According to WHO guidelines, what is the immediate drug of choice for preventing eclamptic seizures in severe preeclampsia?',
    options: ['A. Diazepam', 'B. Phenytoin', 'C. Magnesium Sulfate', 'D. Nifedipine'],
    correct: 2,
    explanation: ✅ **ትክክለኛው መልስ: C. Magnesium Sulfate**
Magnesium Sulfate ለእናቲቱም ሆነ ለጽንሱ ደህንነቱ የተጠበቀ እና የሚጥል መንቀጥቀጥን (Eclampsia) በብቃት የሚከላከል ተመራጭ መድኃኒት ነው።

❌ **ሌሎቹ ለምን ስህተት ሆኑ?**
• **A. Diazepam:** የጽንሱን አተነፋፈስ ሊያዳክም (Neonatal respiratory depression) ስለሚችል አይመከርም።
• **B. Phenytoin:** በእርግዝና ወቅት ለሚከሰት Eclampsia እንደ Magnesium Sulfate ውጤታማ አይደለም።
• **D. Nifedipine:** የደም ግፊትን ለመቀነስ (Antihypertensive) ያገለግላል እንጂ መንቀጥቀጥን (Seizure) አይከላከልም።
  }
];
// የቴሌግራም መልዕክት መላኪያ ረዳት ፈንክሽን
async function tgApi(method, body) {
  const res = await fetch(https://telegram.org{BOT_TOKEN}/${method}, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  return res.json();
}

// ደረሰኙን በ OCR API የመቆጣጠሪያ ፈንክሽን
async function verifyReceipt(fileId) {
  const fileInfo = await tgApi('getFile', { file_id: fileId });
  const fileUrl = https://telegram.org{BOT_TOKEN}/${fileInfo.result.file_path};

  const ocrRes = await fetch(https://ocr.space{OCR_API_KEY}&url=${encodeURIComponent(fileUrl)});
  const ocrData = await ocrRes.json();
  const cleanText = (ocrData?.ParsedResults?.[0]?.ParsedText || '').toUpperCase();

  const validKeywords = ['TELEBIRR', 'CBE', 'COMMERCIAL BANK', 'ABYSSINIA', 'BOA', 'TRANSACTION', 'SUCCESS', 'ETB', 'BIRR'];
  const hasBankKeyword = validKeywords.some(word => cleanText.includes(word));

  const txMatch = cleanText.match(/\b[A-Z0-9]{8,20}\b/g);
  const txId = txMatch ? txMatch.find(id => /\d{4,}/.test(id) && !['0939772943', '0907075069', '1000220905784', '150033519'].includes(id)) : null;

  return { isValid: hasBankKeyword && Boolean(txId), txId };
}
// ጥያቄ መላኪያ ፈንክሽን
async function sendQuizQuestion(chatId, qIndex) {
  if (qIndex >= FREE_QUESTIONS.length) {
    return tgApi('sendMessage', {
      chat_id: chatId,
      text: '🎉 5ቱንም ነፃ የመለማመጃ ጥያቄዎች ጨርሰዋል!\n\nሙሉውን COC Blueprint ከነማብራሪያው እና Short Notes (Unlimited) ለማግኘት /start በመንካት ዲፓርትመንትዎን ይምረጡ።',
      parse_mode: 'Markdown'
    });
  }
  const item = FREE_QUESTIONS[qIndex];
  const buttons = item.options.map((opt, idx) => [{ text: opt, callback_data: ans_${qIndex}_${idx} }]);
  await tgApi('sendMessage', {
    chat_id: chatId,
    text: 📝 **ነፃ የመለማመጃ ጥያቄ (${qIndex + 1}/5)**\n\n${item.q},
    parse_mode: 'Markdown',
    reply_markup: { inline_keyboard: buttons }
  });
}
export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('Pharmaceutical Care Bot is Running!');
    const update = await request.json();

    // 1. አድሚኑ PDF ፋይል ሲልክ File ID እንዲሰጠው
    if (update.message?.document && update.message.from.id === ADMIN_ID) {
      const docId = update.message.document.file_id;
      await tgApi('sendMessage', {
        chat_id: ADMIN_ID,
        text: 📄 **የፋይሉ File ID ይህ ነው:**\n\${docId}\``,
        parse_mode: 'Markdown'
      });
      return new Response('OK');
    }

    // 2. ተማሪው /start ሲነካ
    if (update.message?.text === '/start') {
      const chatId = update.message.chat.id;
      const firstName = update.message.from.first_name || 'ተማሪ';
      await tgApi('sendMessage', {
        chat_id: chatId,
        text: ሰላም **${firstName}**! 👋\n\nእንኳን ወደ የጤና ሳይንስ **COC Blueprint እና Short Note (Unlimited)** መሸጫ ቦት በደህና መጡ።\nከታች ባሉት 5 ነፃ ጥያቄዎች እራስዎን ይፈትሹ ወይም ሙሉ ፋይል ለማግኘት ዲፓርትመንት ይምረጡ፡ 👇,
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [
            [{ text: '🆓 5 ነፃ የመለማመጃ ጥያቄዎች (Free Quiz)', callback_data: 'quiz_0' }],
            [{ text: DEPARTMENTS.medicine.name, callback_data: 'dept_medicine' }, { text: DEPARTMENTS.pharmacy.name, callback_data: 'dept_pharmacy' }],
            [{ text: DEPARTMENTS.nursing.name, callback_data: 'dept_nursing' }, { text: DEPARTMENTS.med_lab.name, callback_data: 'dept_med_lab' }],
            [{ text: DEPARTMENTS.public_health.name, callback_data: 'dept_public_health' }, { text: DEPARTMENTS.midwifery.name, callback_data: 'dept_midwifery' }],
            [{ text: DEPARTMENTS.env_health.name, callback_data: 'dept_env_health' }]
          ]
        }
      });
      return new Response('OK');
    }

// 3. የነፃ ጥያቄዎች መቆጣጠሪያ (ጥያቄ ማምጣት እና መልስ ከነማብራሪያው መስጠት)
    if (update.callback_query?.data?.startsWith('quiz_')) {
      const cb = update.callback_query;
      const qIndex = parseInt(cb.data.replace('quiz_', ''), 10);
      await tgApi('answerCallbackQuery', { callback_query_id: cb.id });
      await sendQuizQuestion(cb.from.id, qIndex);
      return new Response('OK');
    }

    if (update.callback_query?.data?.startsWith('ans_')) {
      const cb = update.callback_query;
      const [, qStr, aStr] = cb.data.split('_');
      const qIndex = parseInt(qStr, 10);
      const ansIndex = parseInt(aStr, 10);
      const item = FREE_QUESTIONS[qIndex];
      const isCorrect = ansIndex === item.correct;
      const header = isCorrect ? '🎉 ትክክል መልሰዋል!' : ❌ **ተሳስተዋል!** (የመረጡት: ${item.options[ansIndex]});

      await tgApi('answerCallbackQuery', { callback_query_id: cb.id });
      await tgApi('sendMessage', {
        chat_id: cb.from.id,
        text: ${header}\n\n${item.explanation},
        parse_mode: 'Markdown',
        reply_markup: {
          inline_keyboard: [[{ text: '➡️ ቀጣይ ጥያቄ (Next Question)', callback_data: quiz_${qIndex + 1} }]]
        }
      });
      return new Response('OK');
    }

    // 4. ተማሪው ዲፓርትመንት ሲመርጥ
    if (update.callback_query?.data?.startsWith('dept_')) {
      const cb = update.callback_query;
      const deptKey = cb.data.replace('dept_', '');
      const dept = DEPARTMENTS[deptKey];
      const userId = cb.from.id;

      if (env.BOT_KV) await env.BOT_KV.put(user_${userId}, deptKey);

      await tgApi('answerCallbackQuery', { callback_query_id: cb.id });
      await tgApi('sendMessage', {
        chat_id: userId,
        text: የመረጡት ዲፓርትመንት: **${dept.name}**\nጥቅል: **Unlimited (ሙሉ COC Blueprint እና Short Notes - PDF)**\n${PAYMENT_INFO},
        parse_mode: 'Markdown'
      });
      return new Response('OK');
    }
// 5. ተማሪው ደረሰኝ ሲልክ ሲስተሙ አረጋግጦ እንዲልክ
    if (update.message?.photo) {
      const userId = update.message.from.id;
      const photoId = update.message.photo[update.message.photo.length - 1].file_id;
      const deptKey = env.BOT_KV ? await env.BOT_KV.get(user_${userId}) : null;

      if (!deptKey) {
        await tgApi('sendMessage', { chat_id: userId, text: '⚠️ እባክዎ መጀመሪያ /start በመንካት የሚፈልጉትን ዲፓርትመንት ይምረጡ።' });
        return new Response('OK');
      }

      await tgApi('sendMessage', { chat_id: userId, text: '🔍 ሲስተሙ የላኩትን ደረሰኝ እያረጋገጠ ነው...' });
      const check = await verifyReceipt(photoId);

      if (!check.isValid) {
        await tgApi('sendMessage', { chat_id: userId, text: '❌ የተሳሳተ ደረሰኝ! እባክዎ ትክክለኛ እና የሚነበብ የባንክ ወይም የቴሌብር ደረሰኝ ይላኩ።', parse_mode: 'Markdown' });
        return new Response('OK');
      }

      const isUsed = env.BOT_KV ? await env.BOT_KV.get(tx_${check.txId}) : null;
      if (isUsed) {
        await tgApi('sendMessage', { chat_id: userId, text: '🚫 ይህ ደረሰኝ ከዚህ በፊት ጥቅም ላይ ውሏል!', parse_mode: 'Markdown' });
        return new Response('OK');
      }

      if (env.BOT_KV) {
        await env.BOT_KV.put(tx_${check.txId}, 'used');
        await env.BOT_KV.delete(user_${userId});
      }

      const dept = DEPARTMENTS[deptKey];
      await tgApi('sendDocument', {
        chat_id: userId,
        document: dept.file_id,
        caption: 🎉 ክፍያዎ በሲስተም ተረጋግጧል! (ID: \${check.txId}\)\nይኸው የ **${dept.name}** Unlimited ፋይልዎ። መልካም ፈተና! 📚,
        parse_mode: 'Markdown'
      });

      await tgApi('sendPhoto', {
        chat_id: ADMIN_ID,
        photo: photoId,
        caption: ✅ **በሲስተም ተረጋግጦ ተልኳል!**\n👤 ተማሪ: \${userId}\\n📚 ዲፓርትመንት: ${dept.name}\n🧾 ቁጥር: \${check.txId}\``,
        parse_mode: 'Markdown'
      });
    }
    return new Response('OK');
  }
};

