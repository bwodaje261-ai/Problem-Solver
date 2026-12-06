// ================= 1. የክፍያ መረጃዎች =================
const PAYMENT_INFO = `
💳 *የወርሃዊ ክፍያ መረጃ (200 ብር ብቻ)*
👤 *ስም:* Berhan Wodaje

📱 *Telebirr:* \`0939772943\` ወይም \`0907075069\`
🏦 *CBE (ንግድ ባንክ):* \`1000220905784\`
🏦 *BOA (አቢሲኒያ ባንክ):* \`150033519\`

⚠️ *ማሳሰቢያ:* ክፍያውን ከፈጸሙ በኋላ የደረሰኙን ፎቶ (Screenshot) እዚህ ቦት ላይ ይላኩ። አንድ ደረሰኝ የሚያገለግለው ለአንድ ጊዜ (ለ30 ቀናት) ብቻ ነው!
`;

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
    const row = [{ text: `📚 ${DEPARTMENTS[i]}` }];
    if (DEPARTMENTS[i + 1]) {
      row.push({ text: `📚 ${DEPARTMENTS[i + 1]}` });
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
    prompt = `You are an expert Ethiopian University Exit Exam and COC tutor for "${department}".
Based on the official Ethiopian Exit Exam Blueprint and COC standards, generate 1 high-yield multiple-choice question (A, B, C, D) reflecting past exam patterns.
Format clearly:
1. Question
2. Options (A, B, C, D)
3. Correct Answer
4. Short Note & Explanation (Explain why the answer is correct and summarize the key concept briefly).
Do not use asterisks (*) or markdown symbols.`;
  } else {
    prompt = `You are an expert Ethiopian University Exit Exam and COC tutor for "${department}".
Provide a high-yield, concise Short Note on one of the most important core competencies from the Ethiopian Exit Exam / COC Blueprint for ${department}.
Use simple dashes (-) for bullet points and make it easy to memorize. Do not use asterisks (*) or markdown symbols.`;
  }
  const url = `https://googleapis.com{apiKey}`;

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

// ================= 5. Cloudflare Worker Main Handler =================
export default {
  async fetch(request, env) {
    if (request.method !== "POST") {
      return new Response("Pharmaceutical Care & Exit Exam AI Bot is Active!", { status: 200 });
    }

    const token = env.TELEGRAM_TOKEN;
    const apiKey = env.GEMINI_API_KEY;
    const adminId = Number(env.ADMIN_ID);

    try {
      const update = await request.json();

      // 1. አድሚን ደረሰኝ ሲያጸድቅ ወይም ውድቅ ሲያደርግ
      if (update.callback_query) {
        const query = update.callback_query;
        const data = query.data;
        const adminChatId = query.message.chat.id;
        const messageId = query.message.message_id;

        if (data.startsWith("approve_")) {
          const parts = data.split("_");
          const targetUserId = parts[1];
          const receiptUniqueId = parts.slice(2).join("_");

            if (env.BOT_DB) {
            await env.BOT_DB.put(`receipt_${receiptUniqueId}`, "used");
            const userRaw = await env.BOT_DB.get(`user_${targetUserId}`);
            const userData = userRaw ? JSON.parse(userRaw) : {};
            const thirtyDaysMs = 30 * 24 * 60 * 60 * 1000;
            const baseTime = (userData.expiresAt && userData.expiresAt > Date.now()) ? userData.expiresAt : Date.now();
            userData.expiresAt = baseTime + thirtyDaysMs;
            await env.BOT_DB.put(`user_${targetUserId}`, JSON.stringify(userData));
          }

          await sendTelegram(token, "editMessageCaption", {
            chat_id: adminChatId,
            message_id: messageId,
            caption: "✅ ክፍያው ጸድቋል! ተማሪው ለ30 ቀናት ተመዝግቧል።"
          });

          await sendTelegram(token, "sendMessage", {
            chat_id: targetUserId,
            text: "🎉 *እንኳን ደስ አለዎት!*\n\nየ200 ብር ክፍያዎ ተረጋግጦ *ለ30 ቀናት (1 ወር)* ያለገደብ የExit Exam እና COC ጥያቄዎችን ከነ Short Note እንዲጠቀሙ ተፈቅዶልዎታል!\n\nአሁኑኑ ዲፓርትመንትዎን መርጠው መለማመድ ይጀምሩ።",
            parse_mode: "Markdown",
            reply_markup: getDepartmentsKeyboard()
          });
        } else if (data.startsWith("reject_")) {
          const targetUserId = data.split("_")[1];
          await sendTelegram(token, "editMessageCaption", {
            chat_id: adminChatId,
            message_id: messageId,
            caption: "❌ ደረሰኙ ውድቅ ተደርጓል።"
          });
          await sendTelegram(token, "sendMessage", {
            chat_id: targetUserId,
            text: "⚠️ *የላኩት ደረሰኝ ተቀባይነት አላገኘም!*\nእባክዎ ትክክለኛ የ200 ብር ክፍያ ደረሰኝ መሆኑን አረጋግጠው በድጋሚ ይላኩ።",
            parse_mode: "Markdown"
          });
        }
        return new Response("OK", { status: 200 });
      }

      // 2. መልዕክቶች እና ፎቶዎች ሲላኩ
      const msg = update.message;
      if (!msg) return new Response("OK", { status: 200 });

              const chatId = msg.chat.id;
      const firstName = msg.from?.first_name || "ተማሪ";

      async function checkSubscription(uid) {
        if (uid === adminId) return true;
        if (!env.BOT_DB) return false;
        const raw = await env.BOT_DB.get(`user_${uid}`);
        if (!raw) return false;
        const u = JSON.parse(raw);
        return u.expiresAt && Date.now() < u.expiresAt;
      }

      if (msg.photo) {
        const photo = msg.photo[msg.photo.length - 1];
        const fileUniqueId = photo.file_unique_id;
        const fileId = photo.file_id;

        if (env.BOT_DB) {
          const isUsed = await env.BOT_DB.get(`receipt_${fileUniqueId}`);
          if (isUsed) {
            await sendTelegram(token, "sendMessage", {
              chat_id: chatId,
              text: "❌ *ይህ ደረሰኝ ከዚህ በፊት ጥቅም ላይ ውሏል!*\nእባክዎ ትክክለኛ እና አዲስ የ200 ብር ክፍያ ደረሰኝ ይላኩ።",
              parse_mode: "Markdown"
            });
            return new Response("OK", { status: 200 });
          }
        }

            chat_id: chatId,
          text: "✅ *ደረሰኝዎ በትክክል ደርሶናል!*\n\nአድሚኑ ክፍያዎን አረጋግጦ በጥቂት ደቂቃዎች ውስጥ የ1 ወር አገልግሎትዎን ይከፍትልዎታል። እባክዎ በትዕግስት ይጠብቁ።",
          parse_mode: "Markdown"
        });

        const username = msg.from?.username ? `@${msg.from.username}` : "የለውም";
        await sendTelegram(token, "sendPhoto", {
          chat_id: adminId,
          photo: fileId,
          caption: `🔔 *አዲስ የክፍያ ደረሰኝ ተልኳል!*\n👤 *ተማሪ:* ${firstName} (${username})\n🆔 *User ID:* \`${chatId}\`\n💰 *መጠን:* 200 Birr`,
          parse_mode: "Markdown",
          reply_markup: {
            inline_keyboard: [[
              { text: "✅ ፍቀድ (Approve 30 Days)", callback_data: `approve_${chatId}_${fileUniqueId}` },
              { text: "❌ ውድቅ አድርግ (Reject)", callback_data: `reject_${chatId}` }
            ]]
          }
        });
        return new Response("OK", { status: 200 });
      }

      const text = msg.text;
      if (!text) return new Response("OK", { status: 200 });

      if (text === "/start") {
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: `👋 ሰላም *${firstName}*! ወደ *Pharmaceutical Care & Exit Exam/COC AI Bot* እንኳን በደህና መጡ!\n\n🎓 በዚህ ቦት በኢትዮጵያ የExit Exam እና COC Blueprint መሰረት የተዘጋጁ፦\n✅ *ያለገደብ (Unlimited) AI ጥያቄዎች*\n✅ *አጭር እና ግልጽ ማብራሪያ (Short Notes)*\n✅ *ያለፉ ፈተናዎች (Past Papers) ይዘት* ያገኛሉ።\n\n👇 ከታች ካሉት 15 ዲፓርትመንቶች ውስጥ የእርስዎን ይምረጡ፦`,
          parse_mode: "Markdown",
          reply_markup: getDepartmentsKeyboard()
        });
        return new Response("OK", { status: 200 });
      }

      

  
        

      if (text === "💳 ክፍያ ለመፈጸም (200 Birr)") {
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: PAYMENT_INFO,
          parse_mode: "Markdown"
        });
        return new Response("OK", { status: 200 });
      }

      if (text === "⏳ ቀሪ ቀኔን ለማየት") {
        const sub = await checkSubscription(chatId);
        if (sub) {
          let daysText = "Unlimited (Admin)";
          if (chatId !== adminId && env.BOT_DB) {
            const u = JSON.parse(await env.BOT_DB.get(user_${chatId}));
            daysText = Math.ceil((u.expiresAt - Date.now()) / (1000 * 60 * 60 * 24)) + " ቀናት";
          }
          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: ✅ አገልግሎትዎ ክፍት ነው!\n⏳ *ቀሪ ጊዜ:* ${daysText},
            parse_mode: "Markdown"
          });
        } else {
          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: "❌ የወርሃዊ ክፍያዎ ጊዜ አልቋል ወይም አልተመዘገቡም።\n" + PAYMENT_INFO,
            parse_mode: "Markdown"
          });
        }
        return new Response("OK", { status: 200 });
      }
if (text.startsWith("📚 ")) {
        const selectedDept = text.replace("📚 ", "").trim();
        if (DEPARTMENTS.includes(selectedDept)) {
          if (env.BOT_DB) {
            const raw = await env.BOT_DB.get(user_${chatId});
            const u = raw ? JSON.parse(raw) : {};
            u.department = selectedDept;
            await env.BOT_DB.put(user_${chatId}, JSON.stringify(u));
          }

          const sub = await checkSubscription(chatId);
          if (!sub) {
            await sendTelegram(token, "sendMessage", {
              chat_id: chatId,
              text: 🔒 *${selectedDept}* ጥያቄዎችን እና Short Note ለማግኘት የወርሃዊ ክፍያ (200 ብር) መፈጸም ይኖርብዎታል።\n + PAYMENT_INFO,
              parse_mode: "Markdown"
            });
            return new Response("OK", { status: 200 });
          }

          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: ✅ *${selectedDept}* ተመርጧል!\nከታች ካሉት አማራጮች አንዱን ይምረጡ፦,
            parse_mode: "Markdown",
            reply_markup: {
              keyboard: [
                [{ text: "📝 አዲስ ጥያቄ (Exit/COC Question)" }],
                [{ text: "📖 አጭር ማስታወሻ (Blueprint Short Note)" }],
                [{ text: "🔙 ዲፓርትመንት ለመቀየር" }]
              ],
              resize_keyboard: true
            }
          });
          return new Response("OK", { status: 200 });
        }
      }

      if (text === "🔙 ዲፓርትመንት ለመቀየር") {
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: "👇 ዲፓርትመንትዎን ይምረጡ፦",
          reply_markup: getDepartmentsKeyboard()
        });
        return new Response("OK", { status: 200 });
      }

      if (text === "📝 አዲስ ጥያቄ (Exit/COC Question)" || text === "📖 አጭር ማስታወሻ (Blueprint Short Note)") {
        const sub = await checkSubscription(chatId);
        if (!sub) {
          await sendTelegram(token, "sendMessage", {
            chat_id: chatId,
            text: "🔒 አገልግሎቱን ለመጠቀም እባክዎ የ200 ብር ክፍያ ይፈጽሙ።\n" + PAYMENT_INFO,
            parse_mode: "Markdown"
          });
          return new Response("OK", { status: 200 });
        }

        let dept = "Pharmacy";
        if (env.BOT_DB) {
          const raw = await env.BOT_DB.get(user_${chatId});
          if (raw) {
            const u = JSON.parse(raw);
            if (u.department) dept = u.department;
          }
        }

        const mode = text.includes("ጥያቄ") ? "question" : "shortnote";
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: ⏳ ለ *${dept}* በBlueprint መሰረት በመዘጋጀት ላይ ነው... እባክዎ ይጠብቁ...,
          parse_mode: "Markdown"
        });

        const aiResponse = await generateExamContent(apiKey, dept, mode);
        await sendTelegram(token, "sendMessage", {
          chat_id: chatId,
          text: aiResponse
        });
        return new Response("OK", { status: 200 });
      }

      return new Response("OK", { status: 200 });
    } catch (e) {
      return new Response("OK", { status: 200 });
    }
  }
};
