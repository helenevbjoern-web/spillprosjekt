// Hent lyd-elementet
const lyd = document.getElementById("bakgrunnMusikk");
const bombelyd = document.getElementById("bombelyd");


// Start musikk når spillsiden lastes
if (lyd) {
  lyd.currentTime = 0;
  lyd.play().catch(() => {
    console.log("Klikk for å starte musikk");
  });
}

//stopper musikk når man forlater spillsiden
window.addEventListener("beforeunload", () => {
  if (lyd) {
    lyd.pause();
    lyd.currentTime = 0;
  }
});

const board = document.getElementById("board");
const levelEl = document.getElementById("level");
const livesEl = document.getElementById("lives");
const startBtn = document.getElementById("startBtn");
const club = document.getElementById("club");

let lives = 3;
let level = 1;
let running = false;
let timer;
let lastMouse = { x: 0, y: 0, time: Date.now() };
let waveStart = Date.now();

// Lag 9 celler
for (let i = 0; i < 9; i++) {
  const div = document.createElement("div");
  div.className = "cell";
  div.dataset.index = i;
  div.dataset.occupied = "0";
  board.appendChild(div);
}

// Start/slutt-knapp
startBtn.onclick = () => {
  if (running) {
    // Slutt spill
    running = false;
    clearInterval(timer);
    document.querySelectorAll(".cell").forEach(c => clearCell(c));
    lives = 3;
    level = 1;
    updateHUD();
    startBtn.textContent = "▶ Start Spill";
    startBtn.classList.remove("stop-mode");
  } else {
    // Start spill
    running = true;
    lives = 3;
    level = 1;
    updateHUD();
    nextLevel();
    startBtn.textContent = "■ Slutt Spill";
    startBtn.classList.add("stop-mode");
  }
};

// Neste level hvert 15 sek
function nextLevel() {
  if (!running) return;
  clearInterval(timer);
  spawn();
  timer = setInterval(spawn, Math.max(400, 1000 - level * 100));
  setTimeout(() => {
    level++;
    updateHUD();
    nextLevel();
  }, 15000);
}

// Spawn funksjon
function spawn() {
  if (!running) return;
  const cells = Array.from(document.querySelectorAll(".cell"));
  const idx = Math.floor(Math.random() * cells.length);
  const cell = cells[idx];
  if (cell.dataset.occupied === "1") return;

  cell.dataset.occupied = "1";

  let bad = Math.random() < 0.2;
  let special = false;

  if (level % 3 === 0 && Math.random() < 0.15) {
    special = true;
  }

  if (special) {
    cell.dataset.type = "sirkusmann";
    cell.innerHTML = '<img src="sirkusmann.png" alt="Sirkusmann" class="sirkusmann">';
  } else if (bad) {
    cell.dataset.type = "bomb";
    cell.innerHTML = '<img src="bombe.png" alt="Bombe" class="bombe">';
  } else {
    cell.dataset.type = "clown";
    cell.innerHTML = '<img src="klovnefjes.jpg" alt="Klovn" class="clown">';
  }

  const time = Math.max(600, 1600 - level * 100);
  const t = setTimeout(() => {
    if (cell.dataset.type === "clown") loseLife();
    clearCell(cell);
  }, time);
  cell._timeout = t;
}

// Rydde celle
function clearCell(cell) {
  if (!cell) return;
  cell.dataset.occupied = "0";
  cell.dataset.type = "";
  cell.innerHTML = "";
  if (cell._timeout) {
    clearTimeout(cell._timeout);
    cell._timeout = null;
  }
}

// Miste liv
function loseLife() {
  lives--;
  updateHUD();
  if (lives <= 0) gameOver();
}

// Oppdater HUD
function updateHUD() {
  livesEl.textContent = lives;
  levelEl.textContent = level;
}

// Game over
function gameOver() {
  running = false;
  clearInterval(timer);
  alert(`Game Over! Du nådde level ${level}.`);
  document.querySelectorAll(".cell").forEach(c => clearCell(c));
  lives = 3;
  level = 1;
  updateHUD();
  startBtn.textContent = "▶ Start Spill";
  startBtn.classList.remove("stop-mode");
}

// Klubbe følger musa
window.addEventListener("mousemove", e => {
  club.style.left = e.clientX + "px";
  club.style.top = e.clientY + "px";

  const now = Date.now();
  const dt = Math.max(1, now - lastMouse.time);
  const dx = e.clientX - lastMouse.x;
  const dy = e.clientY - lastMouse.y;
  const baseAngle = Math.atan2(dy, dx) * (180 / Math.PI);
  lastMouse = { x: e.clientX, y: e.clientY, time: now };
  const wave = Math.sin((Date.now() - waveStart) / 200) * 12;
  const angle = baseAngle / 4 + wave;
  club.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
});

// Klikk – slå!
window.addEventListener("click", e => {
  if (!running) return;
  const orig = club.style.transform;
  const swingAngle = 55;
  const start = performance.now();

  function animateSwing(now) {
    const elapsed = now - start;
    const progress = Math.min(1, elapsed / 160);
    const ease = Math.sin(progress * Math.PI);
    club.style.transform = `translate(-50%, -50%) rotate(${swingAngle * ease}deg)`;
    if (progress < 1) requestAnimationFrame(animateSwing);
    else club.style.transform = orig;
  }
  requestAnimationFrame(animateSwing);

  const el = document.elementFromPoint(e.clientX, e.clientY);
  if (!el) return;
  const maybeCell = el.closest(".cell");
  if (!maybeCell || maybeCell.dataset.occupied !== "1") return;

  if (maybeCell.dataset.type === "clown") {
    clearCell(maybeCell);
  } else if (maybeCell.dataset.type === "bomb") {
          if (bombelyd) { //sjekker at bombelyd finnes
      bombelyd.currentTime = 0; //starter lyden fra sekund 0
      bombelyd.play().catch(() => console.log("Klikk for bombelyd")); //spiller lyd når man klikker på bombe
    }
    loseLife();
    clearCell(maybeCell);
  } else if (maybeCell.dataset.type === "sirkusmann") {
    clearCell(maybeCell);
    lives++;
    updateHUD();
  }
});
