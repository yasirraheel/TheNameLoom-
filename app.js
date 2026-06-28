"use strict";

const TEMPLATES = [
  "꧁༺✨ {name} ✨༻꧂",
  "★彡[ {name} ]彡★",
  "♱ {name} ♱",
  "𓆩ꨄ︎ {name} ꨄ︎𓆪",
  "【 {name} 】",
  "❖ {name} ❖",
  "⫷ {name} ⫸",
  "💕⃝🕊️ {name} 💕⃝🕊️",
  "̶ͨ ̶ͧ ̶ͭ ̶ͤ➸⃝ {name} ",
  "༒͢🦋⃟ {name} 🦋⃟‌💙࿐",
  "ᴹᴿ᭄☠ {name} بادشاہ ✾☄",
  "ꨄ {name} ꨄ",
  "🦋𝄟⃝ ᴠͥɪͣᴘͫ {name} ",
  "꧁♛ {name} ♛꧂",
  "┈━═☆❣️ {name} ❣️☆═━┈",
  "꧁꧅ {name} ꧅꧂",
  "꧁༒☬ {name} ☬༒꧂",
  "༒︎☠︎︎ {name} ☠︎︎༒︎",
  "➳ᴹᴿメ {name} 亗",
  "✨ {name} ✨",
  "╰‿╯ {name} 모",
  "⟐𓆩☠ {name} ☠𓆪⟐",
  " {name} ✌︎㋡",
  "🚩 {name} | ظالم | 🚩",
  "▄︻デ {name} ══━一",
  "◥꧁ད {name} 𝙱𝙾𝚂𝚂 ཌ꧂◤",
  "👑 بادشاہ {name} 👑",
  "🦋⁂༄𝔣𝔣 {name} ༄⁂🦋",
  " {name} ❤🦋 ྀི",
  "๛ˣˣ_ {name} _ˣˣ๛",
  "Ⓥ {name} ",
  "一═デ︻ 🏆 {name} 👻 ︻デ═一",
  "༄S𝒊𝒍𝒆𝒏𝒕✰𝒌𝒊𝒍killer {name} ࿐",
  "꧁༺༒〖° {name} ⓅⓇⓄ°〗༒༻꧂",
  "💭♥ {name} ♥💭",
  "꧁༒❦ {name} ❦༒꧂",
  "亗 {name} ᏢᴀɢᴀᏞ☞☠ᏴᎾY࿐",
  "༄●⃝ {name} ࿐",
  "🔥=ε/̵͇̿̿/'̿̿ ̿ ̿ ̿ ̿ ̿ {name} ☜",
  "🦋⁂༄ {name} ༄⁂🦋",
  "—͟͞͞★ {name} ★",
  "╾━╤デ╦︻ {name} ࿐💀",
  "ᰔᩚ {name} ",
  "亗『 {name} 』亗",
  "🔥 {name} 🔥 صاحب",
  "〚-_-〛➜ {name} 🖤⃝🤍",
  "🅥 𓆩 {name} بادشاہ 𓆪",
  "🔥 {name} 🔥",
  "🌸 {name} 🌸",
  "╰‿╯ بادشاہ {name} ",
  "❀ {name} مــحترمــہ ❀",
  "𝐌ɪ𝐬𝐬᭄ {name} ",
  "🖤 {name} 🖤",
  "☠︎ {name} ✮⃝🇩 ᵉᵛⁱˡ",
  "🔥کـی مـرضـی، تـمـہـاری کـیـوں جـلـتـی؟ {name} 🔥",
  "ᥫ᭡፝֟፝ {name} ❤",
  "꧁𓊈𒆜: {name} :𒆜𓊉꧂",
  "꧁࿇ {name} ࿇꧂",
  "★ {name} ★",
  "🦋 {name} 🦋",
  "🍁 {name} 🍁",
  "👑 {name} 👑",
  "ツ {name} ᥫ᭡",
  "彡★ {name} ▄︻┻═┳一",
  " {name} 🍂༄.°",
  "🦋⃟ᴠͥɪͣᴘͫ𝐐𝐮𝐞𝐞𝐧♔ {name} ",
  "༄●⃝☯ {name} Silent°᭄Lover࿐",
  "❦ᴹⁱˢˢ᭄ {name} ★",
  "༺ {name} ༻",
  "『 {name} 』",
  "★彡 {name} 彡★",
  "×º°”˜`”°º× {name} ×º°”˜`”°º×",
  "•?((¯°·._.• {name} •._.·°¯))؟•",
  "♥ {name} ♥",
  "✿ {name} ✿",
  "♔ {name} ♔"
];

// Map standard letters to stylish unicode fonts
const FONTS = {
  script:      "𝒶𝒷𝒸𝒹𝑒𝒻𝑔𝒽𝒾𝒿𝓀𝓁𝓂𝓃𝑜𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏𝒜𝐵𝒞𝒟𝐸𝐹𝒢𝐻𝐼𝒥𝒦𝐿𝑀𝒩𝒪𝒫𝒬𝑅𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵",
  scriptBold:  "𝓪𝓫𝓬𝓭𝓮𝓯𝓰𝓱𝓲𝓳𝓴𝓵𝓶𝓷𝓸𝓹𝓺𝓻𝓼𝓽𝓾𝓿𝔀𝔁𝔂𝔃𝓐𝓑𝓒𝓓𝓔𝓕𝓖𝓗𝓘𝓙𝓚𝓛𝓜𝓝𝓞𝓟𝓠𝓡𝓢𝓣𝓤𝓥𝓦𝓧𝓨𝓩",
  fraktur:     "𝔞𝔟𝔠𝔡𝔢𝔣𝔤𝔥𝔦𝔧𝔨𝔩𝔪𝔫𝔬𝔭𝔮𝔯𝔰𝔱𝔲𝔳𝔴𝔵𝔶𝔷𝔄𝔅┋𝔇𝔈𝔉𝔊ℌℑ𝔍𝔎𝔏𝔐𝔑𝔒𝔓𝔔ℜ𝔖𝔗𝔘𝔙𝔚𝔛𝔜┋",
  frakturBold: "𝖆𝖇𝖈𝖉𝖊𝖋𝖌𝖍𝖎𝖏𝖐𝖑𝖒𝖓𝖔𝖕𝖖𝖗𝖘𝖙𝖚𝖛𝖜𝖝𝖞𝖟𝕬𝕭𝕮𝕯𝕰𝕱𝕲𝕳𝕴𝕵𝕶𝕷𝕸𝕹𝕺𝕻𝕼𝕽𝕾𝕿𝖀𝖁𝖂𝖃𝖄𝖅",
  doubleStruck:"𝕒𝕓𝕔𝕕𝕖𝕗𝕘𝕙𝕚𝕛𝕜𝕝𝕞𝕟𝕠𝕡𝕢𝕣𝕤𝕥𝕦𝕧𝕨𝕩𝕪𝕫𝔸𝔹ℂ𝔻𝔼𝔽𝔾ℍ𝕀𝕁𝕂𝕃𝕄ℕ𝕆ℙℚℝ𝕊𝕋𝕌𝕍𝕎𝕏𝕐ℤ",
  monospace:   "𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉",
  smallCaps:   "ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ",
  circles:     "ⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ",
  squares:     "🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉🄰🄱🄲🄳🄴🄵🄶🄷🄸🄹🄺🄻🄼🄽🄾🄿🅀🅁🅂🅃🅄🅅🅆🅇🅈🅉",
  wide:        "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ"
};

const STANDARD_CHARS = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

// Helper to convert plain text into a stylish font
function applyFont(text, fontName) {
  if (!FONTS[fontName]) return text;
  const targetChars = FONTS[fontName];
  let result = "";
  for (let char of text) {
    const idx = STANDARD_CHARS.indexOf(char);
    if (idx !== -1 && idx < targetChars.length / 2) { // Need surrogate pair handling ideally, but simple string index works for many SMPs in modern JS via spread
       // Actually, to handle emojis/unicode safely:
       const targetArr = Array.from(targetChars);
       result += targetArr[idx] || char;
    } else {
      result += char;
    }
  }
  return result;
}

// Generate an array of font names
const fontNames = Object.keys(FONTS);

document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("nameInput");
  const grid = document.getElementById("grid-main");
  const toastEl = document.getElementById("copyToast");
  const toast = new bootstrap.Toast(toastEl, { delay: 2000 });

  function generateNames(val) {
    if (TEMPLATES.length === 0) return;
    
    // If input is empty, use 'name' as a placeholder
    const nameStr = val.trim() || "name";
    
    grid.innerHTML = "";
    
    TEMPLATES.forEach((template, index) => {
      // Create random likes count just for display aesthetics like the original
      const likes = Math.floor(Math.random() * 4000) + 100;
      
      // Select a font consistently based on the template index
      const fontName = fontNames[index % fontNames.length];
      const styledName = applyFont(nameStr, fontName);
      
      const resultStr = template.replace("{name}", styledName);
      
      const col = document.createElement("div");
      col.className = "col-12 col-md-6 position-relative";
      
      col.innerHTML = `
        <span class="likes"><span>${likes}</span></span>
        <div class="card-custom">
          <span class="output-text">${resultStr}</span>
          <button class="copy-btn" title="Copy to clipboard"><i class="bi bi-copy"></i></button>
        </div>
      `;
      
      const card = col.querySelector(".card-custom");
      const copyBtn = col.querySelector(".copy-btn");
      
      copyBtn.addEventListener("click", (e) => {
        // Copy to clipboard
        navigator.clipboard.writeText(resultStr).then(() => {
          // Visual feedback
          card.classList.add("copied");
          setTimeout(() => card.classList.remove("copied"), 800);
          
          // Show toast notification
          toast.show();
        }).catch(err => {
          console.error("Failed to copy: ", err);
        });
      });
      
      grid.appendChild(col);
    });
  }

  // Initial render with 'name' placeholder
  generateNames("");

  // Update on typing
  if (input) {
    input.addEventListener("input", (e) => {
      generateNames(e.target.value);
    });
  }

  // OTP Verification flow for Signup Modal
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    const step1 = document.getElementById('step1');
    const step2 = document.getElementById('step2');
    const btnStep2 = document.getElementById('btnStep2');
    const otpInput = document.getElementById('otpInput');
    const signupEmail = document.getElementById('signupEmail');
    const signupPassword = signupForm.querySelector('input[type="password"]');
    let generatedOTP = null;

    // Force OTP input to only accept digits
    otpInput.setAttribute('inputmode', 'numeric');
    otpInput.setAttribute('pattern', '[0-9]*');
    otpInput.addEventListener('input', function () {
      this.value = this.value.replace(/[^0-9]/g, '');
    });

    // Step 1 submit button handler
    signupForm.addEventListener('submit', (e) => {
      e.preventDefault();

      if (!step1.classList.contains('d-none')) {
        // === STEP 1: Validate Email & Password ===
        const emailVal = signupEmail.value.trim();
        const passwordVal = signupPassword.value;

        // Email validation — must be proper format
        const emailRegex = /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;
        if (!emailRegex.test(emailVal)) {
          alert("❌ Please enter a valid email address.\nExample: name@gmail.com");
          signupEmail.focus();
          return;
        }

        // Password validation — minimum 6 characters
        if (passwordVal.length < 6) {
          alert("❌ Password must be at least 6 characters long.");
          signupPassword.focus();
          return;
        }

        // Generate a fresh random 6-digit OTP every time
        generatedOTP = Math.floor(100000 + Math.random() * 900000).toString();
        alert("✅ OTP has been sent to: " + emailVal + "\n\n🔑 Your OTP is: " + generatedOTP);

        // Move to step 2
        step1.classList.add('d-none');
        step2.classList.remove('d-none');
        otpInput.value = '';
        otpInput.focus();
      } else {
        // === STEP 2: Validate OTP ===
        const enteredOTP = otpInput.value.trim();

        if (enteredOTP.length !== 6 || !/^\d{6}$/.test(enteredOTP)) {
          alert("❌ Please enter a valid 6-digit OTP (numbers only).");
          otpInput.focus();
          return;
        }

        if (enteredOTP !== generatedOTP) {
          alert("❌ Wrong OTP! Please enter the correct OTP shown in the alert.");
          otpInput.value = '';
          otpInput.focus();
          return;
        }

        // OTP matched — submit the form
        HTMLFormElement.prototype.submit.call(signupForm);
      }
    });

    btnStep2.addEventListener('click', () => {
      signupForm.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
    });

    // Reset modal state when it is closed
    const signupModal = document.getElementById('signupModal');
    if (signupModal) {
      signupModal.addEventListener('hidden.bs.modal', () => {
        step1.classList.remove('d-none');
        step2.classList.add('d-none');
        signupEmail.value = '';
        signupPassword.value = '';
        otpInput.value = '';
        generatedOTP = null;
      });
    }
  }
});
