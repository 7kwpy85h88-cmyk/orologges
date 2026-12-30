const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");
const clockWrapper = document.querySelector(".clock-wrapper");
const confettiContainer = document.getElementById("confetti-container");
const audioBtn = document.getElementById("audio-btn");
const testBtn = document.getElementById("test-btn");
const statusEl = document.getElementById("status");

let lastMinute = new Date().getMinutes();
let audioEnabled = false;
let animTimer = null;
let audioCtx = null;

function setStatus(msg) {
  if (statusEl) statusEl.textContent = msg;
}

function playFallbackHorn() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === "suspended") audioCtx.resume();

    const now = audioCtx.currentTime;
    [330, 440, 660].forEach((freq, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(freq, now + i * 0.08);
      gain.gain.setValueAtTime(0.08, now + i * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.08 + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + i * 0.08);
      osc.stop(now + i * 0.08 + 0.36);
    });
  } catch (_) {}
}

function speakOrologges() {
  playFallbackHorn();

  if (!("speechSynthesis" in window)) {
    setStatus("Voce non supportata dal browser (usato effetto sonoro).");
    return;
  }

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance("Orologges!");
    const voices = window.speechSynthesis.getVoices();
    const itVoice = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("it"));
    if (itVoice) utterance.voice = itVoice;
    utterance.lang = "it-IT";
    utterance.rate = 0.95;
    utterance.pitch = 1.2;
    utterance.volume = 1;

    utterance.onerror = () => {
      setStatus("Sintesi vocale bloccata/non disponibile su questo dispositivo.");
    };

    window.speechSynthesis.speak(utterance);
  } catch (_) {
    setStatus("Errore sintesi vocale.");
  }
}

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
}

audioBtn?.addEventListener("click", () => {
  audioEnabled = !audioEnabled;
  audioBtn.classList.toggle("active", audioEnabled);
  audioBtn.textContent = audioEnabled ? "🔊 Audio Attivo" : "🔇 Audio Disattivo";
  if (audioEnabled) speakOrologges();
});

testBtn?.addEventListener("click", () => {
  triggerOrologges(true);
});

function spawnConfetti() {
  if (!confettiContainer) return;
  const colors = ["#facc15", "#ec4899", "#38bdf8", "#4ade80", "#ef4444", "#a855f7", "#ffffff"];

  for (let i = 0; i < 65; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti";

    const angle = Math.random() * Math.PI * 2;
    const distance = 160 + Math.random() * 380;
    const tx = Math.cos(angle) * distance;
    const ty = Math.sin(angle) * distance;

    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.setProperty("--tx", `${tx}px`);
    piece.style.setProperty("--ty", `${ty}px`);
    const size = 8 + Math.random() * 10;
    piece.style.width = `${size}px`;
    piece.style.height = `${size}px`;

    confettiContainer.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

function triggerOrologges(forceSpeak = false) {
  if (!clockWrapper) return;

  clearTimeout(animTimer);
  clockWrapper.classList.remove("epic-mode");
  document.body.classList.remove("party-bg");

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      clockWrapper.classList.add("epic-mode");
      document.body.classList.add("party-bg");
      spawnConfetti();
      if (audioEnabled || forceSpeak) speakOrologges();
    });
  });

  animTimer = setTimeout(() => {
    clockWrapper.classList.remove("epic-mode");
    document.body.classList.remove("party-bg");
  }, 2300);
}

function updateClock() {
  const now = new Date();
  const currentMinute = now.getMinutes();
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = currentMinute + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  if (hourHand) hourHand.style.transform = `translateX(-50%) rotate(${hours * 30}deg)`;
  if (minuteHand) minuteHand.style.transform = `translateX(-50%) rotate(${minutes * 6}deg)`;
  if (secondHand) secondHand.style.transform = `translateX(-50%) rotate(${seconds * 6}deg)`;

  if (currentMinute !== lastMinute) {
    lastMinute = currentMinute;
    triggerOrologges();
  }

  requestAnimationFrame(updateClock);
}

updateClock();
