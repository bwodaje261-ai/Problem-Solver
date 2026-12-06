
// ================= 1. የክፍያ መረጃዎች =================
const PAYMENT_INFO = "💳 *የወርሃዊ ክፍያ መረጃ (200 ብር ብቻ)*\n" +
  "👤 *ስም:* Berhan Wodaje\n\n" +
  "📱 *Telebirr:* 0939772943 ወይም 0907075069\n" +
  "🏦 *CBE (ንግድ ባንክ):* 1000220905784\n" +
  "🏦 *BOA (አቢሲኒያ ባንክ):* 150033519\n\n" +
  "⚠️ *ማሳሰቢያ:* ክፍያውን ከፈጸሙ በኋላ የደረሰኙን ፎቶ (Screenshot) እዚህ ቦት ላይ ይላኩ። አንድ ደረሰኝ የሚያገለግለው ለአንድ ጊዜ (ለ30 ቀናት) ብቻ ነው!";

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
    const row = [{ text: "📚 " + DEPARTMENTS[i] }];
    if (DEPARTMENTS[i + 1]) {
      row.push({ text: "📚 " + DEPARTMENTS[i + 1] });
    }
    keyboard.push(row);
  }
  keyboard.push([
    { text: "💳 ክፍያ ለመፈጸም (200 Birr)" },
    { text: "⏳ ቀሪ ቀኔን ለማየት" }
  ]);
  return { keyboard, resize_keyboard: true };
}

function getStudyKeyboard() {
  return {
    keyboard: [
      [{ text: "📝 አዲስ ጥያቄ (Exit/COC Question)" }],
      [{ text: "📖 አጭር ማስታወሻ (Blueprint Short Note)" }],
      [{ text: "🔄 ዲፓርትመንት ለመቀየር" }],
      [{ text: "💳 ክፍያ ለመፈጸም (200 Birr)" }, { text: "⏳ ቀሪ ቀኔን ለማየት" }]
    ],
    resize_keyboard: true
  };
}

// ============ 4. Gemini AI ጥያቄ እና Short Note ============
async function askGemini(apiKey, department, topic, mode) {
  let prompt = "";
  if (mode === "question") {
    prompt = You are an expert Ethiopian University Exit Exam and COC tutor for ${department}.  +
      Based on the official Ethiopian Exit Exam Blueprint and COC standards, create ONE high-quality multiple-choice question about "${topic}".  +
      Format clearly:\n +
      1. Question\n +
      2. Options (A, B, C, D)\n +
      3. Correct Answer\n +
      4. Short Note & Explanation (Explain why the answer is correct and summarize the key concept).\n +
      Do not use asterisks (*) or markdown symbols.;
  } else {
    prompt = You are an expert Ethiopian University Exit Exam and COC tutor for ${department}.  +
      Provide a high-yield, concise Short Note on one of the most important concepts in "${topic}".  +
      Use simple dashes (-) for bullet points and make it easy to memorize. Do not use asterisks (*).;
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
    return data.candidates?.[0]?.content?.parts?.[0]?.text || "⚠️ AI ምላሽ መስጠት አልቻለም። እባክዎ ቆይተው ይሞክሩ።";
  } catch (err) {
    return "⚠️ የቴክኒክ ችግር ተፈጥሯል። እባክዎ ቆይተው ይሞክሩ።";
  }
}

