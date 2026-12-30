const hourHand = document.querySelector(".hour-hand");
const minuteHand = document.querySelector(".minute-hand");
const secondHand = document.querySelector(".second-hand");
const clockWrapper = document.querySelector(".clock-wrapper");
const confettiContainer = document.getElementById("confetti-container");
const audioBtn = document.getElementById("audio-btn");
const testBtn = document.getElementById("test-btn");

let lastMinute = new Date().getMinutes();
let audioEnabled = false;
let isAnimating = false;

// Abilita la voce (i browser richiedono un clic dell'utente per l'audio)
audioBtn.addEventListener("click", () => {
  audioEnabled = !audioEnabled;
  audioBtn.classList.toggle("active", audioEnabled);
  audioBtn.textContent = audioEnabled ? "🔊 Audio Attivo" : "🔇 Audio Disattivo";

  if (audioEnabled) {
    speakOrologges();
  }
});

// Pulsante per provare subito l'animazione
testBtn.addEventListener("click", () => {
  triggerOrologges(true);
});

function speakOrologges() {
  if (!("speechSynthesis" in window)) return;

  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance("Orologges!");
  utterance.lang = "it-IT";
  utterance.rate = 0.95;
  utterance.pitch = 1.25;
  utterance.volume = 1;
  window.speechSynthesis.speak(utterance);
}

function spawnConfetti() {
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
    piece.style.width = `${8 + Math.random() * 10}px`;
    piece.style.height = `${8 + Math.random() * 10}px`;

    confettiContainer.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

function triggerOrologges(forceSpeak = false) {
  if (isAnimating) return;
  isAnimating = true;

  clockWrapper.classList.remove("epic-mode");
  void clockWrapper.offsetWidth; // reset animazione CSS
  clockWrapper.classList.add("epic-mode");
  document.body.classList.add("party-bg");

  spawnConfetti();

  if (audioEnabled || forceSpeak) {
    speakOrologges();
  }

  setTimeout(() => {
    clockWrapper.classList.remove("epic-mode");
    document.body.classList.remove("party-bg");
    isAnimating = false;
  }, 2300);
}

function updateClock() {
  const now = new Date();

  const currentMinute = now.getMinutes();
  const seconds = now.getSeconds() + now.getMilliseconds() / 1000;
  const minutes = currentMinute + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;

  const secondDeg = seconds * 6;
  const minuteDeg = minutes * 6;
  const hourDeg = hours * 30;

  if (hourHand) {
    hourHand.style.transform = `translateX(-50%) rotate(${hourDeg}deg)`;
  }
  if (minuteHand) {
    minuteHand.style.transform = `translateX(-50%) rotate(${minuteDeg}deg)`;
  }
  if (secondHand) {
    secondHand.style.transform = `translateX(-50%) rotate(${secondDeg}deg)`;
  }

  // Scatta ogni volta che cambia il minuto
  if (currentMinute !== lastMinute) {
    lastMinute = currentMinute;
    triggerOrologges();
  }

  requestAnimationFrame(updateClock);
}

updateClock();
