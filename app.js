const UI_TEXT = {
  hi: {
    brandSub: "इंटरैक्टिव साइबर स्कैम सिम्युलेटर",
    topCreatorTag: "निर्माता / CREATOR",
    bottomCreatorTag: "प्रोजेक्ट निर्माता",
    badgePill: "लाइव ऑडियंस सिम्युलेटर • मोबाइल और स्टेज के लिए तैयार",
    heroTitle: "फंसने से पहले असली साइबर स्कैम को पहचानें",
    heroDesc:
      "नीचे दिए गए स्कैम सिमुलेशन को आज़माएं या SMS/WhatsApp पर आए किसी भी संदिग्ध लिंक को नीचे लिंक चेकर में पेस्ट करके जांचें।",
    scoreLabel: "सुरक्षा स्कोर",
    intelHeading: "मुख्य खतरे के संकेत और नियम",
    intelPlaceholder:
      "यह समझने के लिए कि ठगी कैसे होती है और कैसे बचें, सिम्युलेटर में कोई विकल्प चुनें।",
    helplineTitle: "भारत साइबर हेल्पलाइन",
    helplineText:
      "<strong>1930</strong> या <strong>cybercrime.gov.in</strong> — वित्तीय साइबर धोखाधड़ी की तुरंत शिकायत करें।",
    resetBtn: "फिर से शुरू करें",
    footerNote: "साइबर सुरक्षा जागरूकता प्रोजेक्ट • लाइव पब्लिक डेमो के लिए तैयार",
    scammerSender: "ठग / स्कैमर",
    userSender: "आप / दर्शक",
    systemSender: "सिमुलेशन पूरा हुआ",
    completeText: (score) =>
      `अंतिम सुरक्षा स्कोर: ${score}/100। दर्शक के साथ दोबारा आज़माने के लिए "फिर से शुरू करें" दबाएं।`,
    safeVerdict: "✓ सुरक्षित निर्णय (−0 अंक)",
    riskVerdict: (penalty) => `⚠ उच्च जोखिम वाला जाल (−${penalty} अंक)`,
    scannerKicker: "लाइव लिंक सुरक्षा टूल",
    scannerHeading: "संदिग्ध लिंक चेकर (नकली बनाम असली)",
    scannerSub:
      "SMS, WhatsApp या ईमेल पर आए किसी भी लिंक को यहां पेस्ट करें और जानें कि वह नकली या जोखिम भरा तो नहीं है।",
    urlPlaceholder: "यहां लिंक पेस्ट करें जैसे http://sbi-kyc-update.xyz/login",
    scanBtn: "लिंक जांचें",
    sampleLabel: "उदाहरण लिंक आज़माएं:",
    sampleFakeBank: "नकली बैंक लिंक",
    sampleRealBank: "असली SBI",
    sampleFakeParcel: "नकली पार्सल लिंक"
  },
  en: {
    brandSub: "Interactive Cyber Scam Simulator",
    topCreatorTag: "CREATOR / निर्माता",
    bottomCreatorTag: "PROJECT BY",
    badgePill: "Live Audience Simulator • Mobile & Stage Ready",
    heroTitle: "Spot Real Cyber Scams Before They Trap You",
    heroDesc:
      "Choose a realistic scam scenario below or paste any suspicious SMS/WhatsApp link in the Link Scanner to check if it looks fake or safe.",
    scoreLabel: "Safety Score",
    intelHeading: "Key Red Flags & Rule",
    intelPlaceholder:
      "Make a choice in the simulation to inspect how the scam works and how to stay safe.",
    helplineTitle: "India Cyber Helpline",
    helplineText:
      "<strong>1930</strong> or <strong>cybercrime.gov.in</strong> — Report financial cyber fraud immediately.",
    resetBtn: "Restart Scenario",
    footerNote: "Cybersecurity Awareness Project • Built for Live Public Demonstration",
    scammerSender: "SCAMMER",
    userSender: "YOU / AUDIENCE",
    systemSender: "SIMULATION COMPLETE",
    completeText: (score) =>
      `Final Safety Score: ${score}/100. Tap "Restart Scenario" to test again with the audience.`,
    safeVerdict: "✓ Safe Decision (−0 pts)",
    riskVerdict: (penalty) => `⚠ High-Risk Trap (−${penalty} pts)`,
    scannerKicker: "LIVE URL SAFETY TOOL",
    scannerHeading: "Suspicious Link Checker (Fake vs Real)",
    scannerSub:
      "Paste any link received via SMS, WhatsApp, or email to detect phishing domains, fake brand names, and scam patterns.",
    urlPlaceholder: "Paste link here e.g. http://sbi-kyc-update.xyz/login",
    scanBtn: "Check Link",
    sampleLabel: "Try sample links:",
    sampleFakeBank: "Fake Bank Link",
    sampleRealBank: "Official SBI",
    sampleFakeParcel: "Fake Courier Link"
  }
};

const SCENARIOS = {
  hi: [
    {
      id: "digital-arrest",
      tabLabel: "1. डिजिटल अरेस्ट कॉल",
      kicker: "परिदृश्य 01 • वीडियो कॉल और डर का जाल",
      title: "'डिजिटल अरेस्ट' की धमकी देता नकली साइबर क्राइम अधिकारी",
      steps: [
        {
          scammer:
            "अज्ञात वीडियो कॉल: 'मैं साइबर क्राइम सेल से बोल रहा हूँ। आपका आधार अवैध मनी लॉन्ड्रिंग से जुड़ा है। वीडियो कॉल पर बने रहें—काटें नहीं और किसी को न बताएं!'",
          choices: [
            {
              text: "घबरा जाएं, कॉल पर बने रहें और आधार/बैंक जानकारी साझा करें",
              safe: false,
              penalty: 40,
              redFlag:
                "कानून में 'डिजिटल अरेस्ट' जैसा कुछ नहीं होता। पुलिस या कोर्ट कभी WhatsApp या वीडियो कॉल पर पूछताछ या पैसे की मांग नहीं करते।",
              nextStep: 1
            },
            {
              text: "तुरंत कॉल काटें, नंबर ब्लॉक करें और 1930 या आधिकारिक माध्यम से जांचें",
              safe: true,
              penalty: 0,
              redFlag:
                "ठग नकली डर और अकेलेपन ('किसी को मत बताओ') का दबाव बनाते हैं ताकि पीड़ित सच्चाई न जांच सके।",
              nextStep: 1
            }
          ]
        },
        {
          scammer:
            "कॉलर: 'यदि आपने अभी रिफंडेबल सिक्योरिटी डिपॉज़िट ट्रांसफर नहीं किया, तो 15 मिनट में गिरफ्तारी वारंट जारी हो जाएगा!'",
          choices: [
            {
              text: "मामला 'रफ़ा-दफ़ा' करने के लिए पैसे भेज दें",
              safe: false,
              penalty: 60,
              redFlag:
                "कोई भी जांच एजेंसी या पुलिस किसी मामले को निपटाने के लिए बैंक खाते या UPI पर पैसे ट्रांसफर करने को नहीं कहती।",
              nextStep: null
            },
            {
              text: "पैसे देने से मना करें, कॉल विवरण सुरक्षित रखें और 1930 / cybercrime.gov.in पर रिपोर्ट करें",
              safe: true,
              penalty: 0,
              redFlag:
                "पैसे की मांग काटते ही ठग की सबसे बड़ी चाल नाकाम हो जाती है।",
              nextStep: null
            }
          ]
        }
      ]
    },
    {
      id: "upi-pin-trap",
      tabLabel: "2. UPI कलेक्ट ट्रैप",
      kicker: "परिदृश्य 02 • पेमेंट रिक्वेस्ट की चाल",
      title: "खरीदार 'पैसे भेजने' के नाम पर UPI रिक्वेस्ट भेजता है",
      steps: [
        {
          scammer:
            "ऑनलाइन खरीदार: 'मैं आपके सामान के लिए ₹2,500 भेज रहा हूँ। पैसे पाने के लिए UPI रिक्वेस्ट स्वीकार करें और अपना UPI PIN डालें।'",
          choices: [
            {
              text: "UPI ऐप खोलें, रिक्वेस्ट स्वीकार करें और UPI PIN डालें",
              safe: false,
              penalty: 50,
              redFlag:
                "UPI PIN डालने से हमेशा खाते से पैसे कटते (डेबिट होते) हैं—पैसे पाने के लिए कभी PIN की ज़रूरत नहीं होती।",
              nextStep: null
            },
            {
              text: "रिक्वेस्ट अस्वीकार करें और बताएं कि पैसे लेने में PIN नहीं लगता",
              safe: true,
              penalty: 0,
              redFlag:
                "ठग 'कलेक्ट रिक्वेस्ट' और नकली QR कोड का गलत इस्तेमाल करके बेचने वाले से ही पैसे कटवा लेते हैं।",
              nextStep: null
            }
          ]
        }
      ]
    },
    {
      id: "fake-parcel",
      tabLabel: "3. नकली पार्सल लिंक",
      kicker: "परिदृश्य 03 • फ़िशिंग लिंक और शुल्क",
      title: "SMS में दावा कि कस्टम्स ने आपका पार्सल रोक लिया है",
      steps: [
        {
          scammer:
            "SMS: 'IndiaPost/कस्टम्स अलर्ट: अधूरे पते के कारण पार्सल रोका गया है। http://indiapost-track-verify.xyz/pay पर ₹49 शुल्क दें।'",
          choices: [
            {
              text: ".xyz लिंक खोलें और कार्ड नंबर + OTP दर्ज करें",
              safe: false,
              penalty: 50,
              redFlag:
                "असली सरकारी/कोरियर साइट जैसी दिखने वाली नकली वेबसाइट (.xyz आदि) और छोटी 'प्रोसेसिंग फ़ीस' कार्ड व OTP चुराने का तरीका हैं।",
              nextStep: null
            },
            {
              text: "लिंक को नज़रअंदाज़ करें और केवल आधिकारिक वेबसाइट या ऐप पर ट्रैकिंग देखें",
              safe: true,
              penalty: 0,
              redFlag:
                "SMS या WhatsApp पर आए संदिग्ध लिंक के ज़रिए कभी जल्दबाज़ी में भुगतान न करें।",
              nextStep: null
            }
          ]
        }
      ]
    }
  ],
  en: [
    {
      id: "digital-arrest",
      tabLabel: "1. Digital Arrest Call",
      kicker: "SCENARIO 01 • VIDEO CALL & FEAR TRAP",
      title: "Fake Cyber Crime Officer Threatening 'Digital Arrest'",
      steps: [
        {
          scammer:
            "Unknown Video Call: 'I am calling from Cyber Crime Cell. Your Aadhaar is linked to illegal money laundering. Stay on video call—do not disconnect or tell anyone!'",
          choices: [
            {
              text: "Panic and stay on video call while sharing Aadhaar/bank details",
              safe: false,
              penalty: 40,
              redFlag:
                "There is NO concept of 'Digital Arrest' in law. Police/courts never conduct official interrogation or demand money over WhatsApp/Skype video calls.",
              nextStep: 1
            },
            {
              text: "Disconnect the call immediately, block number, and verify via official channels / 1930",
              safe: true,
              penalty: 0,
              redFlag:
                "Scammers create artificial urgency and isolation ('don't tell family') so victims cannot verify the lie.",
              nextStep: 1
            }
          ]
        },
        {
          scammer:
            "Caller: 'If you don't transfer a refundable security deposit right now, an arrest warrant will be issued in 15 minutes!'",
          choices: [
            {
              text: "Transfer money to 'clear' the case",
              safe: false,
              penalty: 60,
              redFlag:
                "Law enforcement agencies NEVER ask citizens to transfer money to a bank account or UPI ID to settle a case.",
              nextStep: null
            },
            {
              text: "Refuse payment, save call details, and report on 1930 / cybercrime.gov.in",
              safe: true,
              penalty: 0,
              redFlag:
                "Cutting off financial demand immediately stops the scammer's main goal.",
              nextStep: null
            }
          ]
        }
      ]
    },
    {
      id: "upi-pin-trap",
      tabLabel: "2. UPI Collect Trap",
      kicker: "SCENARIO 02 • PAYMENT REQUEST TRICK",
      title: "Buyer Sending UPI Collect Request 'To Pay You'",
      steps: [
        {
          scammer:
            "Online Buyer: 'I am sending Rs 2,500 for your item. Accept the UPI request and enter your UPI PIN to receive money.'",
          choices: [
            {
              text: "Open UPI app, approve request, and enter UPI PIN",
              safe: false,
              penalty: 50,
              redFlag:
                "Entering your UPI PIN ALWAYS debits (deducts) money from your account—you NEVER need a PIN to receive money.",
              nextStep: null
            },
            {
              text: "Decline the request and explain that receiving money needs no PIN",
              safe: true,
              penalty: 0,
              redFlag:
                "Scammers misuse 'Collect Requests' and fake QR codes to trick sellers into paying instead of getting paid.",
              nextStep: null
            }
          ]
        }
      ]
    },
    {
      id: "fake-parcel",
      tabLabel: "3. Fake Courier Link",
      kicker: "SCENARIO 03 • PHISHING DOMAIN & FEE",
      title: "SMS Claiming Customs Held Your International Parcel",
      steps: [
        {
          scammer:
            "SMS: 'IndiaPost/Customs alert: Parcel held due to incomplete address. Pay Rs 49 on http://indiapost-track-verify.xyz/pay'",
          choices: [
            {
              text: "Click the .xyz link and enter card details + OTP",
              safe: false,
              penalty: 50,
              redFlag:
                "Lookalike domains (.xyz instead of official government/courier domains) and small 'processing fees' harvest card numbers and CVV/OTP.",
              nextStep: null
            },
            {
              text: "Ignore the link and check tracking directly on the official website/app",
              safe: true,
              penalty: 0,
              redFlag:
                "Never pay urgent small fees through unverified SMS/WhatsApp links.",
              nextStep: null
            }
          ]
        }
      ]
    }
  ]
};

let currentLang = "hi";
let currentScenarioIdx = 0;
let currentStepIdx = 0;
let safetyScore = 100;
let historyLog = [];
let lastScannedUrl = "";

const langHiBtn = document.getElementById("langHiBtn");
const langEnBtn = document.getElementById("langEnBtn");
const tabsEl = document.getElementById("scenarioTabs");
const kickerEl = document.getElementById("scenarioKicker");
const titleEl = document.getElementById("scenarioTitle");
const scoreEl = document.getElementById("safetyScore");
const chatFeedEl = document.getElementById("chatFeed");
const choicesAreaEl = document.getElementById("choicesArea");
const intelCardEl = document.getElementById("intelCard");
const resetBtnEl = document.getElementById("resetBtn");

const linkCheckForm = document.getElementById("linkCheckForm");
const urlInputEl = document.getElementById("urlInput");
const scanResultEl = document.getElementById("scanResult");

function applyStaticTranslations() {
  const t = UI_TEXT[currentLang];
  document.documentElement.lang = currentLang;
  document.getElementById("brandSub").textContent = t.brandSub;
  document.getElementById("topCreatorTag").textContent = t.topCreatorTag;
  document.getElementById("bottomCreatorTag").textContent = t.bottomCreatorTag;
  document.getElementById("badgePill").textContent = t.badgePill;
  document.getElementById("heroTitle").textContent = t.heroTitle;
  document.getElementById("heroDesc").textContent = t.heroDesc;
  document.getElementById("scoreLabel").textContent = t.scoreLabel;
  document.getElementById("intelHeading").textContent = t.intelHeading;
  document.getElementById("helplineTitle").textContent = t.helplineTitle;
  document.getElementById("helplineText").innerHTML = t.helplineText;
  document.getElementById("resetBtn").textContent = t.resetBtn;
  document.getElementById("footerNote").textContent = t.footerNote;

  document.getElementById("scannerKicker").textContent = t.scannerKicker;
  document.getElementById("scannerHeading").textContent = t.scannerHeading;
  document.getElementById("scannerSub").textContent = t.scannerSub;
  urlInputEl.placeholder = t.urlPlaceholder;
  document.getElementById("scanBtn").textContent = t.scanBtn;
  document.getElementById("sampleLabel").textContent = t.sampleLabel;
  document.getElementById("sampleFakeBank").textContent = t.sampleFakeBank;
  document.getElementById("sampleRealBank").textContent = t.sampleRealBank;
  document.getElementById("sampleFakeParcel").textContent = t.sampleFakeParcel;

  langHiBtn.classList.toggle("active", currentLang === "hi");
  langEnBtn.classList.toggle("active", currentLang === "en");
}

function getScenario(lang, idx) {
  return SCENARIOS[lang][idx];
}

function renderTabs() {
  tabsEl.innerHTML = "";
  SCENARIOS[currentLang].forEach((sc, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tab-btn ${idx === currentScenarioIdx ? "active" : ""}`;
    btn.textContent = sc.tabLabel;
    btn.addEventListener("click", () => {
      currentScenarioIdx = idx;
      resetSimulation();
    });
    tabsEl.appendChild(btn);
  });
}

function createBubbleElement(type, sender, text) {
  const div = document.createElement("div");
  div.className = `bubble ${type}`;
  div.innerHTML = `<span class="bubble-sender">${sender}</span>${text}`;
  return div;
}

function updateScoreDisplay() {
  scoreEl.textContent = safetyScore;
  scoreEl.style.color =
    safetyScore >= 75 ? "var(--accent)" : safetyScore >= 40 ? "var(--warn)" : "var(--danger)";
}

function renderIntelPanel() {
  const t = UI_TEXT[currentLang];
  const lastChoiceEntry = [...historyLog].reverse().find((item) => item.type === "choice");

  if (!lastChoiceEntry) {
    intelCardEl.innerHTML = `<p class="muted" id="intelPlaceholder">${t.intelPlaceholder}</p>`;
    return;
  }

  const stepObj = getScenario(currentLang, currentScenarioIdx).steps[lastChoiceEntry.stepIdx];
  const choiceObj = stepObj.choices[lastChoiceEntry.choiceIdx];

  intelCardEl.innerHTML = `
    <div class="${choiceObj.safe ? "verdict-safe" : "verdict-risk"}">
      ${choiceObj.safe ? t.safeVerdict : t.riskVerdict(choiceObj.penalty)}
    </div>
    <p>${choiceObj.redFlag}</p>
  `;
}

function renderSimulationView() {
  const t = UI_TEXT[currentLang];
  const scenario = getScenario(currentLang, currentScenarioIdx);

  kickerEl.textContent = scenario.kicker;
  titleEl.textContent = scenario.title;
  updateScoreDisplay();
  renderIntelPanel();

  chatFeedEl.innerHTML = "";
  choicesAreaEl.innerHTML = "";

  historyLog.forEach((entry) => {
    if (entry.type === "scammer") {
      const msg = getScenario(currentLang, currentScenarioIdx).steps[entry.stepIdx].scammer;
      chatFeedEl.appendChild(createBubbleElement("scammer", t.scammerSender, msg));
    } else if (entry.type === "choice") {
      const choiceText =
        getScenario(currentLang, currentScenarioIdx).steps[entry.stepIdx].choices[entry.choiceIdx]
          .text;
      chatFeedEl.appendChild(createBubbleElement("user", t.userSender, choiceText));
    }
  });

  const step = scenario.steps[currentStepIdx];

  if (!step) {
    chatFeedEl.appendChild(
      createBubbleElement("system", t.systemSender, t.completeText(safetyScore))
    );
    chatFeedEl.scrollTop = chatFeedEl.scrollHeight;
    return;
  }

  const alreadyShownScammer = historyLog.some(
    (entry) => entry.type === "scammer" && entry.stepIdx === currentStepIdx
  );
  if (!alreadyShownScammer) {
    historyLog.push({ type: "scammer", stepIdx: currentStepIdx });
  }
  chatFeedEl.appendChild(createBubbleElement("scammer", t.scammerSender, step.scammer));

  step.choices.forEach((choice, choiceIdx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "choice-btn";
    btn.textContent = choice.text;
    btn.addEventListener("click", () => handleChoice(step, choice, choiceIdx));
    choicesAreaEl.appendChild(btn);
  });

  chatFeedEl.scrollTop = chatFeedEl.scrollHeight;
}

function handleChoice(step, choice, choiceIdx) {
  const t = UI_TEXT[currentLang];
  const activeStepIdx = currentStepIdx;

  historyLog.push({ type: "choice", stepIdx: activeStepIdx, choiceIdx });
  chatFeedEl.appendChild(createBubbleElement("user", t.userSender, choice.text));

  if (!choice.safe) {
    safetyScore = Math.max(0, safetyScore - choice.penalty);
    updateScoreDisplay();
  }

  renderIntelPanel();
  choicesAreaEl.innerHTML = "";

  if (choice.nextStep !== null && choice.nextStep !== undefined) {
    currentStepIdx = choice.nextStep;
    setTimeout(renderSimulationView, 300);
  } else {
    currentStepIdx = getScenario(currentLang, currentScenarioIdx).steps.length;
    renderSimulationView();
  }
}

/* URL / Link Analysis Logic */
function analyzeUrl(rawInput) {
  const trimmed = rawInput.trim();
  if (!trimmed) return;
  lastScannedUrl = trimmed;

  const normalized = /^https?:\/\//i.test(trimmed) ? trimmed : `http://${trimmed}`;
  let parsed;
  try {
    parsed = new URL(normalized);
  } catch {
    scanResultEl.classList.remove("hidden");
    scanResultEl.innerHTML =
      currentLang === "hi"
        ? `<div class="risk-badge risk-high">⚠ अमान्य लिंक फ़ॉर्मेट</div><p>कृपया सही वेब लिंक पेस्ट करें (जैसे https://example.com)।</p>`
        : `<div class="risk-badge risk-high">⚠ Invalid Link Format</div><p>Please paste a valid web URL (for example, https://example.com).</p>`;
    return;
  }

  const host = parsed.hostname.toLowerCase();
  const fullLower = normalized.toLowerCase();
  let riskScore = 0;
  const flagsEn = [];
  const flagsHi = [];

  if (parsed.protocol === "http:") {
    riskScore += 25;
    flagsEn.push("Uses unencrypted HTTP (no padlock/HTTPS security).");
    flagsHi.push("बिना एन्क्रिप्शन वाला HTTP लिंक है (सुरक्षित HTTPS नहीं है)।");
  }

  const riskyTlds = [".xyz", ".top", ".tk", ".ml", ".ga", ".cf", ".click", ".buzz", ".loan", ".work"];
  if (riskyTlds.some((tld) => host.endsWith(tld))) {
    riskScore += 35;
    flagsEn.push(`Uses high-risk domain extension (${host.slice(host.lastIndexOf("."))}), commonly abused in SMS scams.`);
    flagsHi.push(`संदिग्ध डोमेन एक्सटेंशन (${host.slice(host.lastIndexOf("."))}) का उपयोग हुआ है, जो अक्सर नकली SMS लिंक में दिखता है।`);
  }

  const officialMap = {
    sbi: ["onlinesbi.sbi", "sbi.co.in"],
    hdfc: ["hdfcbank.com"],
    icici: ["icicibank.com"],
    paytm: ["paytm.com"],
    phonepe: ["phonepe.com"],
    indiapost: ["indiapost.gov.in"],
    epfo: ["epfindia.gov.in"],
    irctc: ["irctc.co.in"],
    amazon: ["amazon.in", "amazon.com"],
    flipkart: ["flipkart.com"]
  };

  for (const [brand, allowedDomains] of Object.entries(officialMap)) {
    if (host.includes(brand)) {
      const isOfficial = allowedDomains.some(
        (domain) => host === domain || host.endsWith(`.${domain}`)
      );
      if (!isOfficial) {
        riskScore += 45;
        flagsEn.push(
          `Brand lookalike warning: Mentions "${brand.toUpperCase()}" but actual domain is "${host}", not the official site.`
        );
        flagsHi.push(
          `नकली ब्रांड चेतावनी: लिंक में "${brand.toUpperCase()}" नाम है, लेकिन असली डोमेन "${host}" आधिकारिक वेबसाइट नहीं है।`
        );
      }
    }
  }

  const lureWords = ["kyc", "verify", "update", "reward", "lottery", "refund", "parcel", "customs", "bill-pay", "free-gift"];
  const matchedWords = lureWords.filter((w) => fullLower.includes(w));
  if (matchedWords.length > 0) {
    riskScore += 20;
    flagsEn.push(`Contains urgency/lure keywords in URL: ${matchedWords.join(", ")}.`);
    flagsHi.push(`लिंक में लालच या जल्दबाज़ी वाले शब्द मौजूद हैं: ${matchedWords.join(", ")}।`);
  }

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host) || trimmed.includes("@")) {
    riskScore += 45;
    flagsEn.push("Uses a raw IP address or '@' redirect trick instead of a genuine organization domain.");
    flagsHi.push("असली संस्था के डोमेन के बजाय सीधे IP एड्रेस या '@' रीडायरेक्ट ट्रिक का उपयोग किया गया है।");
  }

  const shorteners = ["bit.ly", "tinyurl.com", "t.co", "rb.gy", "cutt.ly", "is.gd"];
  if (shorteners.includes(host)) {
    riskScore += 25;
    flagsEn.push("Shortened URL hides the real destination website—verify before opening.");
    flagsHi.push("छोटा (Shortened) लिंक असली वेबसाइट को छुपाता है—खोलने से पहले जांचें।");
  }

  riskScore = Math.min(100, riskScore);
  const flags = currentLang === "hi" ? flagsHi : flagsEn;

  let badgeClass = "risk-low";
  let verdictLabel =
    currentLang === "hi"
      ? `✓ कम जोखिम / सुरक्षित दिखता है (Risk: ${riskScore}/100)`
      : `✓ Low Risk / Looks Standard (Risk: ${riskScore}/100)`;

  if (riskScore >= 50) {
    badgeClass = "risk-high";
    verdictLabel =
      currentLang === "hi"
        ? `🚨 उच्च जोखिम — संभावित नकली/फ़िशिंग लिंक (Risk: ${riskScore}/100)`
        : `🚨 High Risk — Likely Fake / Phishing Link (Risk: ${riskScore}/100)`;
  } else if (riskScore >= 20) {
    badgeClass = "risk-medium";
    verdictLabel =
      currentLang === "hi"
        ? `⚠ संदिग्ध लिंक — सावधानी बरतें (Risk: ${riskScore}/100)`
        : `⚠ Suspicious Link — Proceed With Caution (Risk: ${riskScore}/100)`;
  }

  const defaultNote =
    currentLang === "hi"
      ? "कोई स्पष्ट फ़िशिंग पैटर्न नहीं मिला, फिर भी संवेदनशील जानकारी (OTP/PIN) कभी साझा न करें।"
      : "No obvious phishing pattern detected, but still never share OTP, UPI PIN, or card CVV.";

  const domainLabel = currentLang === "hi" ? "जांचा गया मुख्य डोमेन:" : "Detected Root Host:";

  scanResultEl.classList.remove("hidden");
  scanResultEl.innerHTML = `
    <div class="result-top">
      <span class="risk-badge ${badgeClass}">${verdictLabel}</span>
    </div>
    <div class="domain-breakdown"><strong>${domainLabel}</strong> ${host}</div>
    ${
      flags.length > 0
        ? `<ul class="flag-list">${flags.map((f) => `<li>${f}</li>`).join("")}</ul>`
        : `<p class="muted">${defaultNote}</p>`
    }
  `;
}

linkCheckForm.addEventListener("submit", (e) => {
  e.preventDefault();
  analyzeUrl(urlInputEl.value);
});

document.querySelectorAll(".sample-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const sample = btn.getAttribute("data-url");
    urlInputEl.value = sample;
    analyzeUrl(sample);
  });
});

function setLanguage(lang) {
  if (lang === currentLang) return;
  currentLang = lang;
  applyStaticTranslations();
  renderTabs();
  renderSimulationView();
  if (lastScannedUrl) {
    analyzeUrl(lastScannedUrl);
  }
}

function resetSimulation() {
  currentStepIdx = 0;
  safetyScore = 100;
  historyLog = [];
  applyStaticTranslations();
  renderTabs();
  renderSimulationView();
}

langHiBtn.addEventListener("click", () => setLanguage("hi"));
langEnBtn.addEventListener("click", () => setLanguage("en"));
resetBtnEl.addEventListener("click", resetSimulation);

resetSimulation();
