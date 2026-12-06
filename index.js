// ================= 1. የክፍያ መረጃዎች =================
const PAYMENT_INFO = 
💳 *የወርሃዊ ክፍያ መረጃ (200 ብር ብቻ)*
👤 *ስም:* Berhan Wodaje

📱 *Telebirr:* \0939772943\ ወይም \0907075069\
🏦 *CBE (ንግድ ባንክ):* \1000220905784\
🏦 *BOA (አቢሲኒያ ባንክ):* \150033519\

⚠️ *ማሳሰቢያ:* ክፍያውን ከፈጸሙ በኋላ የደረሰኙን ፎቶ (Screenshot) እዚህ ቦት ላይ ይላኩ። አንድ ደረሰኝ የሚያገለግለው ለአንድ ጊዜ (ለ30 ቀናት) ብቻ ነው!
;

// ================= 2. 15ቱ ዲፓርትመንቶች =================
const DEPARTMENTS = [
  "Medicine", "Environmental health", "Anesthesia",
  "Midwifery", "Pharmacy", "BSC Nursing",
  "Computer science", "Marketing", "Accounting",
  "Economics", "Management", "Law",
  "Public Health HO", "Medical Laboratory", "Information Technology (IT)"
];
// ================= 3. Telegram API Helper =================
async function sendTelegram(token, method, body) {
  const url = "https://telegram.org" + token + "/" + method;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return response.json();
}

function getDepartmentsKeyboard() {
  const keyboard = [];
  for (let i = 0; i < DEPARTMENTS.length; i += 2) {
    const row = [{ text: 📚 ${DEPARTMENTS[i]} }];
    if (DEPARTMENTS[i + 1]) {
      row.push({ text: 📚 ${DEPARTMENTS[i + 1]} });
    }
    keyboard.push(row);
  }
  keyboard.push([
    { text: "💳 ክፍያ ለመፈጸም (200 Birr)" },
    { text: "⏳ ቀሪ ቀኔን ለማየት" }
  ]);
  return { keyboard, resize_keyboard: true };
}

// ================= 4. Gemini AI ጥያቄ እና Short Note =================
async function generateExamContent(apiKey, department, mode) {
  let prompt = "";
  if (mode === "question") {
    prompt = You are an expert Ethiopian University Exit Exam and COC tutor for "${department}".
Based on the official Ethiopian Exit Exam Blueprint and COC standards, generate 1 high-yield multiple-choice question (A, B, C, D) reflecting past exam patterns.
Format clearly:
1. Question
2. Options (A, B, C, D)
3. Correct Answer
4. Short Note & Explanation (Explain why the answer is correct and summarize the key concept briefly).
Do not use asterisks (*) or markdown symbols.;
  } else {
    prompt = You are an expert Ethiopian University Exit Exam and COC tutor for "${department}".
Provide a high-yield, concise Short Note on one of the most important core competencies from the Ethiopian Exit Exam / COC Blueprint for ${department}.
Use simple dashes (-) for bullet points and make it easy to memorize. Do not use asterisks (*) or markdown symbols.;
  }

  const url = "https://googleapis.com" + apiKey;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }]
      })
    });
    const data = await res.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ AI ምላሽ መስጠት አልቻለም። እባክዎ በድጋሚ ይሞክሩ።";
  } catch (err) {
    return "⚠️ የኔትወርክ ወይም የAI ችግር ተፈጥሯል። እባክዎ ትንሽ ቆይተው ይሞክሩ።";
  }
}
