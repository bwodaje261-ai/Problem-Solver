
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "POST" && (url.pathname === "/telegram-webhook" || url.pathname === "/")) {
      return handleTelegramWebhook(request, env);
    }

    if (request.method === "POST" && url.pathname === "/api/generate") {
      try {
        const { department, domain, accessCode, deviceId } = await request.json();
        const check = await verifyStudentAccess(accessCode, deviceId, env);

        if (!check.valid) {
          return new Response(JSON.stringify({ error: check.message }), {
            status: 401,
            headers: { "Content-Type": "application/json" }
          });
        }

        const questionData = await generateHealthQuestion(department, domain, env);
        return new Response(JSON.stringify(questionData), {
          headers: { "Content-Type": "application/json" }
        });
      } catch (err) {
        return new Response(JSON.stringify({ error: "ስህተት ተፈጥሯል: " + err.message }), {
          status: 500,
          headers: { "Content-Type": "application/json" }
        });
      }
    }

    return new Response(renderHTML(), {
      headers: { "Content-Type": "text/html;charset=UTF-8" }
    });
  }
};

async function verifyStudentAccess(code, deviceId, env) {
  if (!code || !deviceId) {
    return { valid: false, message: "እባክዎ ትክክለኛ የመግቢያ ኮድ (Access Code) ያስገቡ!" };
  }
  const cleanCode = code.trim().toUpperCase();

  if (env.PHARM_KV) {
    const rawData = await env.PHARM_KV.get("CODE_" + cleanCode);
    if (!rawData) {
      return { valid: false, message: "ያስገቡት ኮድ ትክክል አይደለም!" };
    }
    const record = JSON.parse(rawData);
    const now = Date.now();
    const thirtyDays = 30 * 24 * 60 * 60 * 1000;

    if (!record.deviceId) {
      record.deviceId = deviceId;
      record.activatedAt = now;
      await env.PHARM_KV.put("CODE_" + cleanCode, JSON.stringify(record));
    } else if (record.deviceId !== deviceId) {
      return { valid: false, message: "ይህ ኮድ በሌላ ስልክ ተመዝግቧል!" };
    }

    if (now - record.activatedAt > thirtyDays) {
      return { valid: false, message: "የ30 ቀን የመጠቀሚያ ጊዜዎ አልቋል!" };
    }
    return { valid: true };
  }

  const fallback = (env.ACCESS_CODES || "PHARM2026").split(",").map(c => c.trim().toUpperCase());
  if (fallback.includes(cleanCode)) return { valid: true };
  return { valid: false, message: "ያስገቡት ኮድ አልተገኘም!" };
}

 async function handleTelegramWebhook(request, env) {
  try {
    const update = await request.json();
    const token = env.TELEGRAM_BOT_TOKEN;
    const adminId = String(env.ADMIN_CHAT_ID || "");
    if (!token) return new Response("OK");

    const tgApi = `https://telegram.org{token}`;
    const webAppUrl = new URL(request.url).origin;

    if (update.message) {
      const chatId = update.message.chat.id;
      const text = (update.message.text || "").trim();
      const name = update.message.from.first_name || "ተማሪ";

      if (text === "/start") {
        const welcomeMsg =
          `👋 እንኳን ደህና መጡ *${name}*!\n\n` +
          `📚 ይህ የጤና ባለሙያዎች (Exit Exam & COC) መለማመጃ ቦት ነው።\n\n` +
          `🎁 *5 ነፃ የመለማመጃ ጥያቄዎች (Sample Questions):*\n\n` +
          `*1.* A 45-year-old patient with hypertension and diabetes presents with microalbuminuria (45 mg/24h). Which medication class is most appropriate to slow progression of nephropathy?\n` +
          `A) Beta-blocker  B) ACE Inhibitor  C) Loop diuretic  D) Alpha-1 blocker\n` +
          `✅ *መልስ:* B (ACE Inhibitors reduce intraglomerular pressure).\n\n` +
          `*2.* A patient on Warfarin therapy presents with an INR of 6.5 without active bleeding. What is the most appropriate initial management?\n` +
          `A) Administer IV Vitamin K 10 mg  B) Hold Warfarin and monitor INR  C) Give Protamine sulfate  D) Transfuse Fresh Frozen Plasma\n` +
          `✅ *መልስ:* B (Hold Warfarin for asymptomatic INR 4.5–10).\n\n` +
          `*3.* Which antimicrobial agent is contraindicated in pregnancy due to risk of permanent tooth discoloration and bone growth inhibition in the fetus?\n` +
          `A) Amoxicillin  B) Azithromycin  C) Doxycycline  D) Cephalexin\n` +
          `✅ *መልስ:* C (Tetracyclines bind to calcium in developing teeth/bones).\n\n` +
          `*4.* A 28-year-old female presents with acute asthma exacerbation. Which medication provides the fastest bronchodilation?\n` +
          `A) Fluticasone inhaler  B) Montelukast  C) Salbutamol (Albuterol)  D) Salmeterol\n` +
          `✅ *መልስ:* C (Short-acting beta-2 agonist is first-line for acute relief).\n\n` +
          `*5.* Which laboratory parameter should be closely monitored in a patient taking Spironolactone and Lisinopril concurrently?\n` +
          `A) Serum Sodium  B) Serum Potassium  C) Serum Calcium  D) Blood Glucose\n` +
          `✅ *መልስ:* B (Both drugs increase risk of severe hyperkalemia).\n\n` +
          `━━━━━━━━━━━━━━━━━━━━\n` +
          `🔓 *ሙሉውን የፈተና መለማመጃ ለመክፈት (250 ብር):*\n` +
          `1️⃣ በ Telebirr (\`0939772943\` ወይም \`0907075056\`) ወይም በ CBE (\`1000220905784\`) 250 ብር ይላኩ።\n` +
          `2️⃣ የክፍያውን *Screenshot (ፎቶ)* ወይም *የTransaction መልዕክት (SMS)* እዚህ ቦት ላይ ይላኩ።\n` +
          `⚡ ደረሰኙን እንደላኩ ሲስተሙ *ወዲያውኑ (Auto)* የመግቢያ ኮድ ይሰጥዎታል!`;

        await fetch(`${tgApi}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: welcomeMsg,
            parse_mode: "Markdown",
            reply_markup: {
              inline_keyboard: [[{ text: "📝 ፈተና መለማመጃውን ክፈት", url: webAppUrl }]]
            }
          })
        });
        return new Response("OK");
      }

      if (update.message.photo || text.length > 8) {
        const newCode = "HC-" + Math.floor(100000 + Math.random() * 900000);

        if (env.PHARM_KV) {
          await env.PHARM_KV.put("CODE_" + newCode, JSON.stringify({
            createdAt: Date.now(),
            studentId: chatId,
            studentName: name
          }));
        }

        await fetch(`${tgApi}/sendMessage`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: chatId,
            text: `🎉 *ክፍያዎ ተረጋግጧል!*\n\n🔑 የመግቢያ ኮድዎ: \`${newCode}\`\n\nከታች ያለውን ቁልፍ ተጭነው ኮዱን በማስገባት ለ30 ቀናት ያልተገደበ ጥያቄዎችን መለማመድ ይችላሉ!`,
            parse_mode: "Markdown",
            reply_markup: {
              inline_keyboard: [[{ text: "🚀 አሁኑኑ ፈተና ጀምር", url: webAppUrl }]]
            }
          })
        });

        if (adminId) {
          await fetch(`${tgApi}/forwardMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: adminId,
              from_chat_id: chatId,
              message_id: update.message.message_id
            })
          });

          await fetch(`${tgApi}/sendMessage`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: adminId,
              text: `🤖 *Auto-Approved!*\n👤 ተማሪ: ${name} (${chatId})\n🔑 የተሰጠ ኮድ: \`${newCode}\``,
              parse_mode: "Markdown"
            })
          });
        }
      }
    }
  } catch (e) {}
  return new Response("OK");
}
              
    const API_BASE = "https://generativelanguage." + "://googleapis.com";

async function generateHealthQuestion(department, domain, env) {
  const apiKey = (env.GEMINI_API_KEY || env.GoogleGeminiApiKey || env.API_KEY || "").trim();
  if (!apiKey) throw new Error("API Key በCloudflare Settings ውስጥ አልተጨመረም።");

  const prompt = `Generate 1 challenging multiple-choice Ethiopian Health Professionals Licensing Exam (EHPLE / Exit Exam / COC) question strictly for:
- Department / Profession: "${department}"
- Blueprint Course / Domain: "${domain}"

Rules:
1. Tailor the clinical scenario, depth, and decision-making strictly to the scope of practice of a "${department}" graduate in Ethiopia.
2. Include standard laboratory reference ranges whenever lab values are mentioned.
3. For "optionReasons", clearly explain in order [A, B, C, D] why the correct option is right AND why each of the other 3 options is wrong.
4. For "shortNotes", provide 3 concise, high-yield exam revision bullet points (key takeaways, drug of choice, or red flags) related to the topic.
5. Return ONLY a valid JSON object without markdown.
{
  "question": "Detailed clinical or professional question here",
  "options": ["Option A", "Option B", "Option C", "Option D"],
  "correctIndex": 0,
  "optionReasons": [
    "Why A is correct or incorrect",
    "Why B is correct or incorrect",
    "Why C is correct or incorrect",
    "Why D is correct or incorrect"
  ],
  "shortNotes": [
    "High-yield note 1",
    "High-yield note 2",
    "High-yield note 3"
  ]
}`;

  const models = ["gemini-2.5-flash", "gemini-2.0-flash"];
  let lastError = null;

  for (const currentModel of models) {
    try {
      const response = await fetch(`${API_BASE}/${currentModel}:generateContent`, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: { responseMimeType: "application/json", temperature: 0.7 },
        }),
      });

      if (!response.ok) throw new Error(`API Error: ${response.status}`);
      const data = await response.json();
      let rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!rawText) throw new Error("AI ባዶ መልስ ልኳል።");

      const firstBrace = rawText.indexOf("{");
      const lastBrace = rawText.lastIndexOf("}");
      const parsed = JSON.parse(rawText.substring(firstBrace, lastBrace + 1));

      if (parsed.question && Array.isArray(parsed.options)) return parsed;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError;
}

function renderHTML() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>HEALTH EHPLE Exit Exam & COC</title>
  <style>
    body { font-family: sans-serif; background: #f3f4f6; display: flex; justify-content: center; padding: 12px; margin: 0; }
    .card { background: white; border-radius: 16px; padding: 18px; max-width: 460px; width: 100%; box-shadow: 0 4px 15px rgba(0,0,0,0.08); }
    .header { display: flex; justify-content: space-between; align-items: center; gap: 10px; margin-bottom: 14px; }
    h1 { font-size: 16px; margin: 0; font-weight: 800; color: #0d9488; }
    .score-box { background: #e6f4f1; color: #0f766e; padding: 6px 10px; border-radius: 10px; font-weight: 700; text-align: center; font-size: 12px; }
    label { display: block; font-size: 12px; font-weight: 700; color: #374151; margin-bottom: 4px; }
    input, select, button { width: 100%; padding: 12px; border-radius: 10px; font-size: 14px; margin-bottom: 10px; box-sizing: border-box; }
    input, select { border: 1px solid #cbd5e1; background: #fff; color: #111827; font-weight: 500; }
    select#deptSelect { border: 2px solid #0d9488; font-weight: 700; background: #f0fdfa; }
    button.primary { background: linear-gradient(135deg, #0d9488, #026aa7); color: white; border: none; font-weight: 600; cursor: pointer; }
    button.primary:disabled { background: #93c5fd; }
    .pay-btn { background: #f0fdf4; color: #15803d; border: 1px dashed #22c55e; font-weight: 600; cursor: pointer; }
    .payment-box { display: none; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px; margin-bottom: 12px; font-size: 13px; }
    .acc-item { background: #fff; border: 1px solid #cbd5e1; padding: 8px; border-radius: 8px; margin-bottom: 6px; display: flex; justify-content: space-between; align-items: center; }
    .copy-btn { width: auto; padding: 4px 8px; margin: 0; font-size: 12px; background: #e2e8f0; border: none; border-radius: 5px; }
    .tg-link { display: block; text-align: center; background: #0088cc; color: white; text-decoration: none; padding: 10px; border-radius: 8px; font-weight: 600; margin-top: 8px; }
    .question-text { font-size: 15px; line-height: 1.55; margin: 14px 0; font-weight: 600; color: #111827; }
    .option-btn { text-align: left; background: #f9fafb; border: 1px solid #e5e7eb; margin-bottom: 8px; cursor: pointer; line-height: 1.4; }
    .option-btn.correct { background: #dcfce7; border-color: #22c55e; color: #166534; font-weight: 600; }
    .option-btn.wrong { background: #fee2e2; border-color: #ef4444; color: #991b1b; }
    .explanation { background: #f8fafc; border: 1px solid #cbd5e1; padding: 12px; margin-top: 12px; font-size: 13px; border-radius: 10px; line-height: 1.5; }
    .reason-item { padding: 6px 8px; border-radius: 6px; margin-bottom: 6px; }
    .reason-right { background: #dcfce7; color: #14532d; border-left: 3px solid #16a34a; }
    .reason-wrong { background: #fef2f2; color: #7f1d1d; border-left: 3px solid #dc2626; }
    .notes-box { background: #eff6ff; border-left: 4px solid #2563eb; padding: 10px 12px; margin-top: 10px; border-radius: 6px; color: #1e3a8a; }
    .notes-box ul { margin: 6px 0 0 0; padding-left: 18px; }
    .notes-box li { margin-bottom: 4px; }
    .error-msg { color: #b91c1c; background: #fef2f2; padding: 10px; border-radius: 8px; font-size: 13px; }
  </style>
</head>
<body>
  <div class="card">
    <div class="header">
      <h1>HEALTH EHPLE Exit Exam & COC</h1>
      <div class="score-box" id="scoreBox">Score<br/>0 / 0</div>
    </div>

    <button type="button" class="pay-btn" onclick="togglePay()">💳 የይለፍ ቃል የለኝም / በ250 ብር ለመመዝገብ ይጫኑ</button>

    <div id="paymentBox" class="payment-box">
      <strong>የወርሃዊ ክፍያ መመሪያ (250 ብር ብቻ)</strong><br/><br/>
      <div class="acc-item">
        <div><strong>Telebirr 1:</strong> <span id="tb1">0939772943</span> (Berhan Wodaje)</div>
        <button type="button" class="copy-btn" onclick="copyTxt('tb1')">Copy</button>
      </div>
      <div class="acc-item">
        <div><strong>Telebirr 2:</strong> <span id="tb2">0907075069</span> (Berhan Wodaje)</div>
        <button type="button" class="copy-btn" onclick="copyTxt('tb2')">Copy</button>
      </div>
      <div class="acc-item">
        <div><strong>CBE:</strong> <span id="cbe">1000220905784</span> (Berhan Wodaje)</div>
        <button type="button" class="copy-btn" onclick="copyTxt('cbe')">Copy</button>
      </div>
      <div>✅ ክፍያ እንደፈጸሙ ደረሰኙን (Screenshot) ከታች ባለው ቦት ይላኩ፤ ወዲያውኑ ኮድ ይላክልዎታል።</div>
      <a href="https://t.me" target="_blank" class="tg-link">📩 ደረሰኝ በቴሌግራም ቦት ለመላክ ይጫኑ</a>
    </div>

    <label for="accessCodeInput">🔑 የይለፍ ቃል (Access Code)</label>
    <input type="text" id="accessCodeInput" placeholder="የይለፍ ቃል እዚህ ያስገቡ..." />

    <label for="deptSelect">1. የትምህርት ክፍል ይምረጡ (Department)</label>
    <select id="deptSelect" onchange="updateDomains()">
      <option value="Pharmacy">💊 Pharmacy (ፋርማሲ)</option>
      <option value="Medicine">🩺 Medicine (ህክምና)</option>
      <option value="Nursing">💉 Nursing (ነርሲንግ)</option>
      <option value="Midwifery">🤰 Midwifery (ሚድዋይፈሪ)</option>
      <option value="Anesthesia">😷 Anesthesia (አንስቴዢያ)</option>
    </select>

    <label for="domainSelect">2. የፈተና ዘርፍ ይምረጡ (Blueprint Domain)</label>
    <select id="domainSelect"></select>

    <button id="generateBtn" class="primary" onclick="generateQuestion()">Generate Question</button>
    <div id="quizContainer"></div>
  </div>


  <script>
    const BLUEPRINTS = {
      Pharmacy: [
        "Patient Care (Pharmacotherapy, Clinical Pharmacy & Internal Medicine) - 53%",
        "Hospital Pharmacy & Dispensing Practice",
        "Drug Information Service (DIS) & Literature Evaluation",
        "Pharmacy Ethics, Jurisprudence & Regulatory Law (EFDA)",
        "Drug Supply Management, Logistics & Social/Administrative Pharmacy - 19%",
        "Drug Manufacturing, Compounding & Pharmaceutics - 13%",
        "Pharmacology, Toxicology & Pathophysiology - 8%",
        "Pharmaceutical Chemistry, Quality Control & Analysis - 4%",
        "Pharmacognosy & Complementary/Alternative Medicine - 3%"
      ],
      Medicine: [
        "Internal Medicine & Dermatology - 30%",
        "Surgery, Orthopedics, Ophthalmology & ENT - 25%",
        "Pediatrics & Child Health - 20%",
        "Gynecology & Obstetrics - 15%",
        "Psychiatry & Behavioral Science - 5%",
        "Public Health, Epidemiology & Medical Ethics - 5%"
      ],
      Nursing: [
        "Medical-Surgical Nursing (Adult Health) - 35%",
        "Maternal & Reproductive Health Nursing - 20%",
        "Pediatric & Child Health Nursing - 15%",
        "Fundamentals of Nursing, Ethics & Leadership - 12%",
        "Psychiatric & Mental Health Nursing - 10%",
        "Community Health Nursing & Epidemiology - 8%"
      ],
      Midwifery: [
        "Intrapartum Care, Normal & Abnormal Labor/Delivery - 30%",
        "Antenatal Care (ANC) & Normal/High-Risk Pregnancy - 25%",
        "Postnatal Care (PNC) & Essential Newborn Care - 15%",
        "Obstetric & Gynecological Emergencies - 15%",
        "Gynecology, Family Planning & STIs - 10%",
        "Reproductive Health, Ethics & Community Midwifery - 5%"
      ],
      Anesthesia: [
        "General Anesthesia, Airway Management & Pharmacology - 30%",
        "Preoperative Assessment, Optimization & Physiology - 20%",
        "Regional Anesthesia & Acute/Chronic Pain Management - 15%",
        "Obstetric & Pediatric Anesthesia - 15%",
        "Critical Care, Trauma, Resuscitation & Emergencies - 15%",
        "Anesthesia Equipment, Safety & Professional Ethics - 5%"
      ]
    };

    let score = 0, total = 0, answered = false;

    function updateDomains() {
      const dept = document.getElementById("deptSelect").value;
      const domainSelect = document.getElementById("domainSelect");
      const list = BLUEPRINTS[dept] || [];
      domainSelect.innerHTML = list.map(d => '<option value="' + d + '">' + d + '</option>').join("");
      localStorage.setItem("health_dept", dept);
    }

    function getDeviceId() {
      let id = localStorage.getItem("pharm_device_id");
      if (!id) {
        id = "DEV-" + Math.random().toString(36).substring(2, 12) + Date.now();
        localStorage.setItem("pharm_device_id", id);
      }
      return id;
    }

    window.onload = () => {
      const savedCode = localStorage.getItem("pharm_access_code");
      if (savedCode) document.getElementById("accessCodeInput").value = savedCode;
      const savedDept = localStorage.getItem("health_dept");
      if (savedDept && BLUEPRINTS[savedDept]) {
        document.getElementById("deptSelect").value = savedDept;
      }
      updateDomains();
    };

    function togglePay() {
      const b = document.getElementById("paymentBox");
      b.style.display = b.style.display === "block" ? "none" : "block";
    }

    function copyTxt(id) {
      navigator.clipboard.writeText(document.getElementById(id).innerText);
      alert("ተቀድቷል!");
    }

    async function generateQuestion() {
      const btn = document.getElementById("generateBtn");
      const container = document.getElementById("quizContainer");
      const department = document.getElementById("deptSelect").value;
      const domain = document.getElementById("domainSelect").value;
      const accessCode = document.getElementById("accessCodeInput").value.trim();

      if (!accessCode) {
        container.innerHTML = '<div class="error-msg">እባክዎ መጀመሪያ የይለፍ ቃል (Access Code) ያስገቡ።</div>';
        return;
      }

      localStorage.setItem("pharm_access_code", accessCode);
      btn.disabled = true;
      btn.textContent = "ጥያቄ በማመንጨት ላይ...";
      container.innerHTML = "";
      answered = false;

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ department, domain, accessCode, deviceId: getDeviceId() })
        });
        const data = await res.json();
        if (!res.ok || data.error) throw new Error(data.error);
        renderQuestion(data);
      } catch (err) {
        container.innerHTML = '<div class="error-msg">' + err.message + '</div>';
      } finally {
        btn.disabled = false;
        btn.textContent = "Generate Question";
      }
    }

    function renderQuestion(data) {
      const letters = ["A", "B", "C", "D"];
      const opts = data.options.map((o, i) =>
        '<button class="option-btn" onclick="checkAns(this,' + i + ',' + data.correctIndex + ')"><strong>' + letters[i] + '.</strong> ' + o + '</button>'
      ).join("");

      const reasons = (data.optionReasons || []).map((r, i) => {
        const isRight = i === data.correctIndex;
        const cls = isRight ? "reason-item reason-right" : "reason-item reason-wrong";
        const icon = isRight ? "✅" : "❌";
        return '<div class="' + cls + '">' + icon + ' <strong>' + letters[i] + ':</strong> ' + r + '</div>';
      }).join("");

      const notes = (data.shortNotes || []).map(n => '<li>' + n + '</li>').join("");

      document.getElementById("quizContainer").innerHTML =
        '<div class="question-text">' + data.question + '</div><div id="opts">' + opts + '</div>' +
        '<div id="exp" class="explanation" style="display:none;">' +
        '<strong>📊 የምርጫዎች ትንታኔ (Option Analysis):</strong><br/><br/>' + reasons +
        (notes ? '<div class="notes-box"><strong>📝 አጫጭር ማስታወሻዎች (Short Notes):</strong><ul>' + notes + '</ul></div>' : '') +
        '</div>';
    }

    function checkAns(btn, idx, correct) {
      if (answered) return;
      answered = true;
      total++;
      document.querySelectorAll("#opts .option-btn").forEach((b, i) => {
        b.disabled = true;
        if (i === correct) b.classList.add("correct");
      });
      if (idx === correct) score++; else btn.classList.add("wrong");
      document.getElementById("scoreBox").innerHTML = "Score<br/>" + score + " / " + total;
      document.getElementById("exp").style.display = "block";
    }
  </script>
</body>
</html>`;
}
