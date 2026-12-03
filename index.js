
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const VALID_PIN = "2026";

    if (request.method === "POST" && url.pathname === "/api/generate") {
      try {
        const body = await request.json();
        const { course, pin } = body;

        if (pin !== VALID_PIN) {
          return new Response(JSON.stringify({ error: "ያስገቡት Access PIN ትክክል አይደለም! እባክዎ ትክክለኛውን ኮድ ያስገቡ።" }), {
            status: 401,
            headers: { "Content-Type": "application/json" }
          });
        }

        if (!env.GEMINI_API_KEY) {
          return new Response(JSON.stringify({ error: "Cloudflare Settings ላይ GEMINI_API_KEY አልተገኘም! እባክዎ ስሙን ያረጋግጡ።" }), {
            status: 500,
            headers: { "Content-Type": "application/json" }
          });
        }

        const prompt = `Generate 1 unique, challenging clinical/scenario-based multiple-choice question strictly aligned with the Ethiopian Ministry of Education Pharmacy Exit Exam and EHPLE COC Blueprint on the course/topic: "${course}".
        Return ONLY a valid JSON object with no markdown formatting, using this exact structure:
        {
          "question": "The clinical scenario or question text here",
          "options": {
            "A": "Option A text",
            "B": "Option B text",
            "C": "Option C text",
            "D": "Option D text"
          },
          "correctAnswer": "A",
          "explanation": "✅ Correct Answer (A): [Explain clearly why the correct option is right].\\n\\n❌ Why other options are incorrect:\\n• Option [X]: [Explain why it is wrong].\\n• Option [Y]: [Explain why it is wrong].\\n• Option [Z]: [Explain why it is wrong]."
        }`;
 const p1 = "https://generativelanguage.";
const p2a = "googleapis.com";
const p2b = "/v1beta/models/"

const p3 = "gemini-3.5-flash-lite:generateContent?key=";
        
const apiUrl = p1 + p2a + p2b + p3 + env.GEMINI_API_KEY;

        const apiResponse = await fetch(apiUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: {
              responseMimeType: "application/json",
              temperature: 0.9
            }
          })
        });

        <h1>PHARMACY<br>EHPLE Exit Exam and COC</h1>
      </div>
      <div class="score-box">Score<br><span id="score">0 / 0</span></div>
    </div>

    <input type="password" id="pinInput" placeholder="Enter Access PIN (የመግቢያ ኮድ ያስገቡ)" />

    <select id="courseSelect">
      <option value="All Ethiopian Pharmacy Exit Exam & EHPLE Blueprint Courses (Weighted Mix)">All Blueprint Courses (ሁሉም የፈተና ኮርሶች)</option>
      
      <optgroup label="1. Pharmaceutical Care (35%)">
        <option value="Integrated Pharmacotherapeutics I-IV">Integrated Pharmacotherapeutics I–IV</option>
        <option value="Internal Medicine Clerkship">Internal Medicine Clerkship</option>
        <option value="Pediatrics Clerkship">Pediatrics Clerkship</option>
        <option value="Ambulatory Care & Gynecology/Obstetrics Clerkship">Ambulatory Care & Gyn/Obs Clerkship</option>
        <option value="Clinical Pharmacokinetics & Biopharmaceutics">Clinical Pharmacokinetics & Biopharmaceutics</option>
      </optgroup>

<optgroup label="2. Pharmaceutical Sciences & Technology (42.5%)">
        <option value="Pharmacology I & II">Pharmacology I & II</option>
        <option value="Medicinal Chemistry I & II">Medicinal Chemistry I & II</option>
        <option value="Pharmaceutical Analysis I & II">Pharmaceutical Analysis I & II</option>
        <option value="Physical Pharmacy & Pharmaceutics I & II">Physical Pharmacy & Pharmaceutics I & II</option>
        <option value="Pharmacognosy & Alternative Medicine">Pharmacognosy & Alternative Medicine</option>
        <option value="Industrial Pharmacy & Quality Assurance">Industrial Pharmacy & Quality Assurance</option>
      </optgroup>

      <optgroup label="3. Dispensing & Drug Information Services (13.75%)">
        <option value="Pharmaceutics, Compounding & Dispensing">Pharmaceutics, Compounding & Dispensing</option>
        <option value="Drug Information Services (DIS) & Evidence-Based Medicine">Drug Information Services (DIS) & EBM</option>
        <option value="Pharmaceutical Calculations">Pharmaceutical Calculations</option>
        <option value="Social Pharmacy & Patient Counseling">Social Pharmacy & Patient Counseling</option>
      </optgroup>

      <optgroup label="4. Pharmaceutical Supply Management (6.25%)">
        <option value="Drug Supply Chain Management (SCM) & Inventory Control">Drug Supply Chain Management (SCM)</option>
        <option value="Medical Supplies, Equipment & Reagents">Medical Supplies, Equipment & Reagents</option>
      </optgroup>

      <optgroup label="5. Pharmacy Law, Ethics & Management (2.5%)">
        <option value="Pharmacy Law, Ethics & Regulatory Affairs">Pharmacy Law, Ethics & Regulatory Affairs</option>
        <option value="Pharmacy Management & Health Economics">Pharmacy Management & Health Economics</option>
      </optgroup>
    </select>

    <div id="errorMsg" class="error-msg"></div>

    <button id="generateBtn" class="btn" onclick="generateQuestion()">Generate Question</button>

    <div id="questionBox" class="question-box">
      <div id="qText" class="q-text"></div>
      <div id="optionsContainer"></div>
      <div id="explanationBox" class="explanation"></div>
      <button id="nextBtn" class="next-btn" onclick="generateQuestion()">Next Question ➔</button>
    </div>
  </div>

  <script>
    let score = 0;
    let total = 0;
    let isAnswered = false;

    async function generateQuestion() {
      const pin = document.getElementById("pinInput").value.trim();
      const course = document.getElementById("courseSelect").value;
      const errorMsg = document.getElementById("errorMsg");
      const btn = document.getElementById("generateBtn");
      const nextBtn = document.getElementById("nextBtn");
      const qBox = document.getElementById("questionBox");
      const expBox = document.getElementById("explanationBox");

      errorMsg.textContent = "";
      if (!pin) {
        errorMsg.textContent = "እባክዎ መጀመሪያ Access PIN ያስገቡ!";
        return;
      }

btn.disabled = true;
      btn.textContent = "ጥያቄ በማዘጋጀት ላይ...";
      nextBtn.disabled = true;
      nextBtn.textContent = "በማዘጋጀት ላይ...";
      expBox.style.display = "none";
      isAnswered = false;

      try {
        const res = await fetch("/api/generate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ course, pin })
        });

        const data = await res.json();

        if (!res.ok || data.error) {
          throw new Error(data.error || "ጥያቄ ማምጣት አልተቻለም");
        }

        document.getElementById("qText").textContent = data.question;
        const container = document.getElementById("optionsContainer");
        container.innerHTML = "";

        ["A", "B", "C", "D"].forEach(letter => {
          const optBtn = document.createElement("button");
          optBtn.className = "option-btn";
          optBtn.textContent = letter + ". " + data.options[letter];
          optBtn.onclick = () => selectAnswer(optBtn, letter, data.correctAnswer, data.explanation);
          container.appendChild(optBtn);
        });

        qBox.style.display = "block";
        nextBtn.style.display = "none";
      } catch (err) {
        errorMsg.textContent = "ስህተት ተፈጥሯል: " + err.message;
      } finally {
        btn.disabled = false;
        btn.textContent = "Generate Question";
        nextBtn.disabled = false;
        nextBtn.textContent = "Next Question ➔";
      }
    }

    function selectAnswer(selectedBtn, chosenLetter, correctLetter, explanation) {
      if (isAnswered) return;
      isAnswered = true;
      total++;

      const allBtns = document.querySelectorAll(".option-btn");
      if (chosenLetter === correctLetter) {
        selectedBtn.classList.add("correct");
        score++;
      } else {
        selectedBtn.classList.add("wrong");
        allBtns.forEach((b, idx) => {
          const l = ["A", "B", "C", "D"][idx];
          if (l === correctLetter) b.classList.add("correct");
        });
      }

      document.getElementById("score").textContent = score + " / " + total;
      const expBox = document.getElementById("explanationBox");
      expBox.textContent = explanation;
      expBox.style.display = "block";
      
      const nextBtn = document.getElementById("nextBtn");
      nextBtn.style.display = "block";
      nextBtn.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  </script>
</body>
</html>`;

    return new Response(html, {
      headers: { "Content-Type": "text/html;charset=UTF-8" }
    });




