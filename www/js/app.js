// GreyFalcon Design — Ana Uygulama Mantığı
const STORAGE_KEY = "greyfalcon_site_config_v1";

function loadConfig() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...window.GF_DEFAULT_CONFIG, ...JSON.parse(saved) };
  } catch (e) {}
  return { ...window.GF_DEFAULT_CONFIG };
}

let siteConfig = loadConfig();

function applyConfigToDOM() {
  document.title = `${siteConfig.brandName} — Logo, Grafik & Video Intro Stüdyosu`;
  document.getElementById("nav-brand-name").textContent = siteConfig.brandName;
  document.getElementById("footer-brand").textContent = siteConfig.brandName;
  document.getElementById("hero-badge").textContent = siteConfig.heroBadge;
  document.getElementById("hero-title").textContent = siteConfig.heroTitle;
  document.getElementById("hero-subtitle").textContent = siteConfig.heroSubtitle;
  document.getElementById("announcement-text").textContent = siteConfig.announcementText;

  const emailLink = document.getElementById("footer-email-link");
  emailLink.href = `mailto:${siteConfig.email}`;
  document.getElementById("footer-ig-link").href = siteConfig.instagram || "#";
  document.getElementById("footer-yt-link").href = siteConfig.youtube || "#";
  document.getElementById("footer-year").textContent = new Date().getFullYear();

  // CMS Form alanlarını doldur
  document.getElementById("cms-brand").value = siteConfig.brandName;
  document.getElementById("cms-badge").value = siteConfig.heroBadge;
  document.getElementById("cms-title").value = siteConfig.heroTitle;
  document.getElementById("cms-subtitle").value = siteConfig.heroSubtitle;
  document.getElementById("cms-announcement").value = siteConfig.announcementText;
  document.getElementById("cms-email").value = siteConfig.email;
  document.getElementById("cms-instagram").value = siteConfig.instagram;
  document.getElementById("cms-youtube").value = siteConfig.youtube;
  document.getElementById("cms-api-key").value = siteConfig.geminiApiKey || "";

  const aiInfo = document.getElementById("ai-mode-info");
  aiInfo.textContent = siteConfig.geminiApiKey
    ? "Durum: Gemini API bağlantısı aktif."
    : "Durum: Dahili yerel asistan aktif (Canlı AI için Kontrol Paneli'nden ücretsiz Gemini API anahtarı ekleyebilirsiniz).";
}

// Sekme Geçişleri
function switchTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
  const panel = document.getElementById(`tab-${tabId}`);
  if (panel) panel.classList.add("active");
  const navBtn = document.querySelector(`.nav-btn[data-tab="${tabId}"]`);
  if (navBtn) navBtn.classList.add("active");
  document.getElementById("nav-links").classList.remove("open");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-tab]").forEach(el => {
  el.addEventListener("click", (e) => {
    e.preventDefault();
    switchTab(el.dataset.tab);
  });
});

document.getElementById("mobile-toggle").addEventListener("click", () => {
  document.getElementById("nav-links").classList.toggle("open");
});

document.getElementById("close-announcement").addEventListener("click", () => {
  document.getElementById("announcement-bar").style.display = "none";
});

// ================= LOGO STÜDYOSU =================
const logoCanvas = document.getElementById("logo-canvas");
const lCtx = logoCanvas.getContext("2d");

function drawLogo() {
  const text = document.getElementById("logo-text").value.trim() || "GREYFALCON";
  const subtext = document.getElementById("logo-subtext").value.trim();
  const shape = document.getElementById("logo-shape").value;
  const c1 = document.getElementById("logo-color1").value;
  const c2 = document.getElementById("logo-color2").value;
  const fontSize = parseInt(document.getElementById("logo-font-size").value, 10);
  const transparent = document.getElementById("logo-transparent").checked;

  document.getElementById("logo-font-size-val").textContent = fontSize;
  lCtx.clearRect(0, 0, logoCanvas.width, logoCanvas.height);

  if (!transparent) {
    const bgGrad = lCtx.createRadialGradient(350, 210, 40, 350, 210, 420);
    bgGrad.addColorStop(0, "#1c212b");
    bgGrad.addColorStop(1, "#0d0f14");
    lCtx.fillStyle = bgGrad;
    lCtx.fillRect(0, 0, logoCanvas.width, logoCanvas.height);
  }

  const grad = lCtx.createLinearGradient(0, 60, 0, 340);
  grad.addColorStop(0, c1);
  grad.addColorStop(0.5, "#ffffff");
  grad.addColorStop(1, c2);

  lCtx.strokeStyle = grad;
  lCtx.fillStyle = grad;
  lCtx.lineWidth = 5;
  lCtx.lineJoin = "miter";

  const cx = logoCanvas.width / 2;
  let textY = 270;

  if (shape === "falcon") {
    lCtx.beginPath();
    lCtx.moveTo(cx, 55);
    lCtx.lineTo(cx + 68, 95);
    lCtx.lineTo(cx + 50, 175);
    lCtx.lineTo(cx, 205);
    lCtx.lineTo(cx - 50, 175);
    lCtx.lineTo(cx - 68, 95);
    lCtx.closePath();
    lCtx.stroke();

    lCtx.beginPath();
    lCtx.moveTo(cx - 42, 120);
    lCtx.lineTo(cx, 90);
    lCtx.lineTo(cx + 42, 120);
    lCtx.lineTo(cx, 155);
    lCtx.closePath();
    lCtx.stroke();
  } else if (shape === "eye") {
    lCtx.beginPath();
    lCtx.moveTo(cx - 85, 130);
    lCtx.lineTo(cx, 75);
    lCtx.lineTo(cx + 85, 130);
    lCtx.lineTo(cx, 185);
    lCtx.closePath();
    lCtx.stroke();

    lCtx.beginPath();
    lCtx.arc(cx, 130, 18, 0, Math.PI * 2);
    lCtx.fill();
  } else if (shape === "hex") {
    lCtx.beginPath();
    for (let i = 0; i < 6; i++) {
      const angle = (Math.PI / 3) * i - Math.PI / 6;
      const x = cx + 65 * Math.cos(angle);
      const y = 130 + 65 * Math.sin(angle);
      if (i === 0) lCtx.moveTo(x, y);
      else lCtx.lineTo(x, y);
    }
    lCtx.closePath();
    lCtx.stroke();
  } else {
    textY = 215;
  }

  lCtx.textAlign = "center";
  lCtx.font = `800 ${fontSize}px "Segoe UI", Arial, sans-serif`;
  lCtx.fillText(text, cx, textY);

  if (subtext) {
    lCtx.font = `600 ${Math.max(14, Math.floor(fontSize * 0.34))}px "Segoe UI", Arial, sans-serif`;
    lCtx.fillStyle = c2;
    lCtx.fillText(subtext, cx, textY + 38);
  }
}

["logo-text", "logo-subtext", "logo-shape", "logo-color1", "logo-color2", "logo-font-size", "logo-transparent"]
  .forEach(id => document.getElementById(id).addEventListener("input", drawLogo));

document.getElementById("btn-download-logo").addEventListener("click", () => {
  const link = document.createElement("a");
  link.download = "greyfalcon-logo.png";
  link.href = logoCanvas.toDataURL("image/png");
  link.click();
});

// ================= VIDEO INTRO STÜDYOSU =================
const introCanvas = document.getElementById("intro-canvas");
const iCtx = introCanvas.getContext("2d");
let introRaf = null;

function renderIntroFrame(progress, title, subtitle, style) {
  const w = introCanvas.width;
  const h = introCanvas.height;
  iCtx.fillStyle = "#0b0d12";
  iCtx.fillRect(0, 0, w, h);

  if (style === "grid-rise") {
    iCtx.strokeStyle = "rgba(148, 163, 184, 0.12)";
    iCtx.lineWidth = 1;
    const offset = (progress * 80) % 40;
    for (let x = 0; x < w; x += 40) {
      iCtx.beginPath(); iCtx.moveTo(x, 0); iCtx.lineTo(x, h); iCtx.stroke();
    }
    for (let y = offset; y < h; y += 40) {
      iCtx.beginPath(); iCtx.moveTo(0, y); iCtx.lineTo(w, y); iCtx.stroke();
    }
  }

  const alpha = Math.min(1, progress * 1.8);
  const scale = style === "sharp-zoom" ? 0.7 + 0.3 * Math.min(1, progress * 1.4) : 1;

  iCtx.save();
  iCtx.translate(w / 2, h / 2);
  iCtx.scale(scale, scale);
  iCtx.globalAlpha = alpha;

  const grad = iCtx.createLinearGradient(-220, -40, 220, 40);
  grad.addColorStop(0, "#64748b");
  grad.addColorStop(Math.min(1, Math.max(0, progress)), "#ffffff");
  grad.addColorStop(1, "#94a3b8");

  iCtx.strokeStyle = grad;
  iCtx.lineWidth = 3;
  iCtx.strokeRect(-260, -70, 520, 140);

  iCtx.textAlign = "center";
  iCtx.fillStyle = grad;
  iCtx.font = '800 58px "Segoe UI", Arial, sans-serif';
  iCtx.fillText(title, 0, 10);

  if (subtitle) {
    iCtx.fillStyle = "#94a3b8";
    iCtx.font = '600 20px "Segoe UI", Arial, sans-serif';
    iCtx.fillText(subtitle, 0, 46);
  }
  iCtx.restore();
}

function playIntro(recordVideo = false) {
  if (introRaf) cancelAnimationFrame(introRaf);
  const title = document.getElementById("intro-title").value.trim() || "GREYFALCON";
  const subtitle = document.getElementById("intro-subtitle").value.trim();
  const style = document.getElementById("intro-style").value;
  const durationSec = parseInt(document.getElementById("intro-duration").value, 10);
  document.getElementById("intro-duration-val").textContent = durationSec;

  const status = document.getElementById("intro-status");
  let recorder = null;
  let chunks = [];

  if (recordVideo) {
    if (typeof MediaRecorder === "undefined" || !introCanvas.captureStream) {
      status.textContent = "Tarayıcınız doğrudan WebM video kaydını desteklemiyor.";
      return;
    }
    const stream = introCanvas.captureStream(30);
    recorder = new MediaRecorder(stream, { mimeType: "video/webm" });
    recorder.ondataavailable = (e) => { if (e.data.size > 0) chunks.push(e.data); };
    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: "video/webm" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "greyfalcon-intro.webm";
      a.click();
      status.textContent = "Video başarıyla indirildi (greyfalcon-intro.webm).";
    };
    recorder.start();
    status.textContent = "Video kaydediliyor, lütfen bekleyin...";
  } else {
    status.textContent = "Önizleme oynatılıyor...";
  }

  const start = performance.now();
  function step(now) {
    const progress = Math.min(1, (now - start) / (durationSec * 1000));
    renderIntroFrame(progress, title, subtitle, style);
    if (progress < 1) {
      introRaf = requestAnimationFrame(step);
    } else {
      if (recorder && recorder.state !== "inactive") recorder.stop();
      else status.textContent = "Önizleme tamamlandı.";
    }
  }
  introRaf = requestAnimationFrame(step);
}

document.getElementById("btn-play-intro").addEventListener("click", () => playIntro(false));
document.getElementById("btn-export-intro").addEventListener("click", () => playIntro(true));
document.getElementById("intro-duration").addEventListener("input", (e) => {
  document.getElementById("intro-duration-val").textContent = e.target.value;
});

// ================= AI TASARIM ASİSTANI =================
let lastAiSuggestion = "GREYFALCON";

function addChatMsg(text, sender) {
  const box = document.getElementById("ai-chat-box");
  const div = document.createElement("div");
  div.className = `ai-msg ${sender}`;
  div.innerHTML = sender === "bot" ? `<strong>GreyFalcon AI:</strong> ${text}` : text;
  box.appendChild(div);
  box.scrollTop = box.scrollHeight;
}

function getLocalFallbackResponse(prompt) {
  const p = prompt.toLowerCase();
  if (p.includes("renk")) {
    lastAiSuggestion = "KROM #E2E8F0";
    return "Keskin bir antrasit-krom paleti önerisi: Arka Plan #0E1015, Panel #161921, Krom Açık #E2E8F0, Metalik Gri #64748B.";
  }
  lastAiSuggestion = "SHARP PRECISION";
  return "İşte markanız için 3 keskin slogan önerisi:<br>1. <strong>Krom Gibi Keskin, Sınırların Ötesinde</strong><br>2. <strong>Geleceğin Hatları Burada Çizilir</strong><br>3. <strong>Minimal Güç, Maksimum Etki</strong>";
}

async function handleAiSend(customPrompt) {
  const input = document.getElementById("ai-user-input");
  const text = (customPrompt || input.value).trim();
  if (!text) return;
  addChatMsg(text, "user");
  if (!customPrompt) input.value = "";

  if (siteConfig.geminiApiKey) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${encodeURIComponent(siteConfig.geminiApiKey)}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `Sen GreyFalcon Design için Türkçe tasarım asistanısın. Kısa ve net cevap ver: ${text}` }] }]
        })
      });
      const data = await res.json();
      const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (reply) {
        addChatMsg(reply.replace(/\n/g, "<br>"), "bot");
        return;
      }
    } catch (err) {
      addChatMsg("API bağlantısında sorun oluştu, yerel öneri sunuluyor.", "bot");
    }
  }
  addChatMsg(getLocalFallbackResponse(text), "bot");
}

document.getElementById("btn-ai-send").addEventListener("click", () => handleAiSend());
document.getElementById("ai-user-input").addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleAiSend();
});
document.querySelectorAll("[data-prompt]").forEach(btn => {
  btn.addEventListener("click", () => handleAiSend(btn.dataset.prompt));
});
document.getElementById("btn-apply-to-logo").addEventListener("click", () => {
  document.getElementById("logo-subtext").value = lastAiSuggestion;
  drawLogo();
  switchTab("logo");
});

// ================= KONTROL PANELİ (CMS) =================
document.getElementById("btn-cms-save").addEventListener("click", () => {
  siteConfig = {
    brandName: document.getElementById("cms-brand").value.trim() || window.GF_DEFAULT_CONFIG.brandName,
    heroBadge: document.getElementById("cms-badge").value.trim(),
    heroTitle: document.getElementById("cms-title").value.trim(),
    heroSubtitle: document.getElementById("cms-subtitle").value.trim(),
    announcementText: document.getElementById("cms-announcement").value.trim(),
    email: document.getElementById("cms-email").value.trim(),
    instagram: document.getElementById("cms-instagram").value.trim(),
    youtube: document.getElementById("cms-youtube").value.trim(),
    geminiApiKey: document.getElementById("cms-api-key").value.trim()
  };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(siteConfig));
  applyConfigToDOM();
  document.getElementById("cms-status").textContent = "Ayarlar kaydedildi ve siteye uygulandı!";
});

document.getElementById("btn-cms-export").addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(siteConfig, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "greyfalcon-ayarlar.json";
  a.click();
});

document.getElementById("btn-cms-reset").addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  siteConfig = { ...window.GF_DEFAULT_CONFIG };
  applyConfigToDOM();
  document.getElementById("cms-status").textContent = "Varsayılan ayarlara sıfırlandı.";
});

// Başlat
applyConfigToDOM();
drawLogo();
renderIntroFrame(1, "GREYFALCON", "DESIGN STUDIO", "chrome-reveal");
