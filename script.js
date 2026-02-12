const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const msgBox = document.getElementById("msgBox");
const title = document.getElementById("title");
const pic = document.getElementById("pic");
const card = document.getElementById("card");
const kitty = document.getElementById("kittySticker");

const bgMusic = document.getElementById("bgMusic");
const yesMusic = document.getElementById("yesMusic");

const messages = [
  "segura??",
  "daleee no seas mala 😭😭",
  "porfaa",
  "buee anda que te haces",
  "listo me mato",
  "me estas jodiendo? pone que si",
];

let noCount = 0;
let bgStarted = false;

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

// Fade-in del audio de inicio
function fadeIn(audio, target = 0.5, ms = 1200) {
  if (!audio) return;
  audio.volume = 0;

  const steps = 30;
  const stepMs = ms / steps;
  let i = 0;

  const id = setInterval(() => {
    i++;
    audio.volume = (target * i) / steps;
    if (i >= steps) clearInterval(id);
  }, stepMs);
}

function startBgMusicOnce() {
  if (bgStarted || !bgMusic) return;
  bgStarted = true;

  bgMusic.loop = true;

  // arrancamos y hacemos fade-in
  bgMusic.play()
    .then(() => fadeIn(bgMusic, 0.5, 1200))
    .catch(() => {});
}

// Autoplay bloqueado: arrancamos en el primer click/tap en la página
document.addEventListener("click", startBgMusicOnce, { once: true });

function pushNoAside() {
  const t = clamp(noCount / 8, 0, 1);

  // YES: crece y se corre hacia el NO
  const yesScale = 1 + t * 1.6;
  const yesShift = 10 + t * 110;

  yesBtn.style.position = "relative";
  yesBtn.style.left = `${yesShift}px`;
  yesBtn.style.top = "0px";
  yesBtn.style.transform = `scale(${yesScale})`;
  yesBtn.style.zIndex = "5";

  // NO: se corre a la derecha y se achica
  const noScale = clamp(1 - t * 0.75, 0.2, 1);
  const noShift = t * 160;

  noBtn.style.position = "relative";
  noBtn.style.left = `${noShift}px`;
  noBtn.style.top = "0px";
  noBtn.style.transform = `scale(${noScale})`;
  noBtn.style.zIndex = "4";
  noBtn.style.opacity = `${clamp(1 - t * 0.55, 0.25, 1)}`;
}

noBtn.addEventListener("click", () => {
  startBgMusicOnce();

  noCount++;
  msgBox.textContent = messages[Math.min(noCount - 1, messages.length - 1)];

  pushNoAside();
});

yesBtn.addEventListener("click", () => {
  startBgMusicOnce();

  // cortamos inicio
  if (bgMusic) {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }

  // YES al 40% de volumen
  if (yesMusic) {
    yesMusic.currentTime = 0;
    yesMusic.volume = 0.4;
    yesMusic.play().catch(() => {});
  }

  // pantalla final
  title.textContent = "VAMOOOOO";
  msgBox.textContent = "entusiasmoo";

  pic.src = "yay.webp";
  pic.alt = "yay";

  noBtn.style.display = "none";
  yesBtn.textContent = "Te amo Luana";
  yesBtn.style.transform = "scale(1.2)";
  yesBtn.style.left = "0px";
  yesBtn.style.top = "0px";

  // sticker kitty random
  if (kitty && card) {
    const rect = card.getBoundingClientRect();
    const side = Math.random() < 0.5 ? "left" : "right";
    const topPx = Math.floor(20 + Math.random() * (rect.height * 0.55));

    kitty.style.top = `${topPx}px`;
    kitty.style.left = "";
    kitty.style.right = "";

    if (side === "left") kitty.style.left = "-14px";
    else kitty.style.right = "-14px";

    const rot = Math.floor(-20 + Math.random() * 40);
    kitty.style.transform = `rotate(${rot}deg)`;
    kitty.style.opacity = "1";
  }
});
